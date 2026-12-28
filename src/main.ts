import './style.css';
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { World, HALF_MAP, type Pickup, type Landmark } from './world/World';
import { Effects } from './effects/Effects';
import { Player, type PlayerAttackInfo, type PlayerEnv, type PlayerCallbacks } from './entities/Player';
import { Boss, type BossCallbacks, type BossHitResult } from './entities/Boss';
import { AudioEngine } from './core/Audio';
import { Input } from './core/Input';
import { UI, type UiSettings, type UiSave } from './ui/UI';
import { clamp, clamp01, damp, dampAngle, lerp, smoother, smoothstep, formatTime, TAU } from './core/Utils';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const canvas = $<HTMLCanvasElement>('game-canvas');

type Mode = 'loading' | 'title' | 'cinematic' | 'playing' | 'paused' | 'transition' | 'victory' | 'defeat';
type IntroVariant = 'start' | 'retry';

interface Settings extends UiSettings {}
interface SaveData extends UiSave {}

const SETTINGS_KEY = 'voxel-hunt-settings-v1';
const SAVE_KEY = 'voxel-hunt-save-v1';
const DEFAULT_SETTINGS: Settings = { music: 0.7, sfx: 0.8, muted: false, sensitivity: 1, quality: 'auto' };
const DEFAULT_SAVE: SaveData = { bestTime: null, hunts: 0, kills: 0 };

function loadJSON<T>(key: string, fallback: T, validate: (v: unknown) => v is T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return { ...fallback };
    const parsed: unknown = JSON.parse(raw);
    if (validate(parsed)) return { ...fallback, ...parsed };
  } catch { /* storage can be unavailable in private windows */ }
  return { ...fallback };
}
function isSettings(v: unknown): v is Settings {
  if (!v || typeof v !== 'object') return false;
  const o = v as Record<string, unknown>;
  return typeof o.music === 'number' && typeof o.sfx === 'number' && typeof o.sensitivity === 'number'
    && typeof o.muted === 'boolean' && ['auto', 'high', 'performance'].includes(String(o.quality));
}
function isSave(v: unknown): v is SaveData {
  if (!v || typeof v !== 'object') return false;
  const o = v as Record<string, unknown>;
  return (o.bestTime === null || typeof o.bestTime === 'number') && typeof o.hunts === 'number' && typeof o.kills === 'number';
}
let settings: Settings = loadJSON(SETTINGS_KEY, DEFAULT_SETTINGS, isSettings);
let save: SaveData = loadJSON(SAVE_KEY, DEFAULT_SAVE, isSave);
function persistSettings() { try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch { /* ignore */ } }
function persistSave() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch { /* ignore */ } }

// ---- module state ---------------------------------------------------------
let mode: Mode = 'loading';
let modeTime = 0;
let globalTime = 0;
let lastRaw = performance.now();
let debugFrozen = false;
let frames = 0;
let fpsTimer = 0;
let fpsNow = 60;
let fpsSmoothed = 60;
let lowFpsTimer = 0;
let playClock = 0;
let autoDowngraded = false;
let guideContext: 'title' | 'paused' | null = null;
let hitstop = 0;
let defeatTimer = 0;
let lockOn = false;
let allowInputNow = false;
let currentArea = '';
let godMode = false;
let transitionToken = 0;
let pauseGuardUntil = 0;
let introVariant: IntroVariant = 'start';
let introDuration = 3.0;
let introBannerShown = false;
let transitioningToRetry = false;
let worldReady = false;
let currentQuality: 'high' | 'performance' = 'high';
const isCoarse = (() => {
  try {
    return window.matchMedia('(pointer: coarse)').matches || (('ontouchstart' in window) && Math.min(window.innerWidth, window.innerHeight) < 900);
  } catch { return false; }
})();

interface Stats { time: number; totalDamage: number; maxHit: number; hornBreaks: number; damageTaken: number; hits: number; }
const freshStats = (): Stats => ({ time: 0, totalDamage: 0, maxHit: 0, hornBreaks: 0, damageTaken: 0, hits: 0 });
let stats: Stats = freshStats();

interface WaveProjectile { x: number; z: number; y: number; dirX: number; dirZ: number; traveled: number; range: number; speed: number; power: number; hit: boolean; }
let waves: WaveProjectile[] = [];

// ---- three / game handles --------------------------------------------------
let renderer!: THREE.WebGLRenderer;
let scene!: THREE.Scene;
let camera!: THREE.PerspectiveCamera;
let composer!: EffectComposer;
let bloomPass!: UnrealBloomPass;
let world!: World;
let effects!: Effects;
let audio!: AudioEngine;
let input!: Input;
let player!: Player;
let boss!: Boss;
let ui!: UI;

const cam = {
  yaw: 0.92, pitch: 0.2, dist: 9.5, fov: 55, pos: new THREE.Vector3(), look: new THREE.Vector3(),
  shake: 0, lockManual: 0, fovKick: 0, rollKick: 0,
};
const introFromPos = new THREE.Vector3();
const introFromLook = new THREE.Vector3();
let introFromFov = 46;

const _v = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _v3 = new THREE.Vector3();
const _size = new THREE.Vector2();
const _camDesired = new THREE.Vector3();
const _camCenter = new THREE.Vector3();
const _camLook = new THREE.Vector3();
const _camTmp = new THREE.Vector3();
const _camCenterLook = new THREE.Vector3();
const _mid = new THREE.Vector3();
const _nextFrame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
const _sleep = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

function setLoad(p: number, label?: string) {
  const pct = Math.round(Math.max(0, Math.min(1, p)) * 100);
  const fill = $<HTMLDivElement>('loading-fill');
  if (fill) fill.style.width = `${pct}%`;
  const el = $<HTMLSpanElement>('loading-percent');
  if (el) el.textContent = `${pct}%`;
  if (label) { const l = $<HTMLSpanElement>('loading-label'); if (l) l.textContent = label; }
}

// ============================================================================
// Renderer & post-processing
// ============================================================================
function initThree() {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false });
  renderer.setClearColor(0x0a1114, 1);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.16;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(55, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 1300);
  camera.position.set(62, 30, 78);
  camera.lookAt(24, 15, 34);
  scene.add(camera);

  const rt = new THREE.WebGLRenderTarget(window.innerWidth, window.innerHeight, { type: THREE.HalfFloatType, samples: 2 });
  composer = new EffectComposer(renderer, rt);
  composer.addPass(new RenderPass(scene, camera));
  bloomPass = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.42, 0.55, 0.78);
  composer.addPass(bloomPass);
  composer.addPass(new OutputPass());
}

function currentPixelRatio() {
  const base = Math.min(window.devicePixelRatio || 1, currentQuality === 'high' ? 1.5 : 1.0);
  return Math.max(0.75, base);
}

function applyQuality() {
  if (!worldReady) return;
  if (settings.quality === 'auto') {
    const deviceWeak = isCoarse || (navigator.hardwareConcurrency || 8) <= 4 || window.innerWidth < 760;
    currentQuality = (autoDowngraded || deviceWeak) ? 'performance' : 'high';
  } else {
    currentQuality = settings.quality === 'performance' ? 'performance' : 'high';
  }
  const high = currentQuality === 'high';
  const pr = currentPixelRatio();
  renderer.setPixelRatio(pr);
  composer.setPixelRatio(pr);
  bloomPass.enabled = high;
  bloomPass.strength = high ? 0.42 : 0;
  if (world?.sun) {
    const ms = high ? 2048 : 1024;
    if (world.sun.shadow.mapSize.x !== ms) {
      world.sun.shadow.mapSize.set(ms, ms);
      if (world.sun.shadow.map) { world.sun.shadow.map.dispose(); (world.sun.shadow as unknown as { map: THREE.WebGLRenderTarget | null }).map = null; }
    }
  }
  ui?.setQualityButtons(settings.quality);
  onResize();
}

function onResize() {
  if (!renderer || !camera) return;
  const w = Math.max(320, window.innerWidth), h = Math.max(240, window.innerHeight);
  renderer.setPixelRatio(currentPixelRatio());
  renderer.setSize(w, h, false);
  composer.setPixelRatio(currentPixelRatio());
  composer.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  if (effects && worldReady) {
    renderer.getDrawingBufferSize(_size);
    effects.resize(_size.y, camera.fov);
  }
}

// ============================================================================
// Camera helpers
// ============================================================================
function sampleTitleCamera(t: number, outPos: THREE.Vector3, outLook: THREE.Vector3) {
  outPos.set(62 + Math.sin(t * 0.055) * 3.2, 30.5 + Math.sin(t * 0.037) * 1.25, 78 + Math.cos(t * 0.047) * 2.0);
  outLook.set(24 + Math.sin(t * 0.031) * 1.7, 14.6 + Math.sin(t * 0.042) * 0.6, 34 + Math.cos(t * 0.034) * 1.7);
}

function updateTitleCamera(dt: number) {
  camera.fov = 46;
  sampleTitleCamera(globalTime, _camDesired, _camLook);
  cam.pos.copy(_camDesired); cam.look.copy(_camLook); cam.fov = 46;
  camera.position.copy(_camDesired); camera.lookAt(_camLook); camera.updateProjectionMatrix();
  if (effects) { renderer.getDrawingBufferSize(_size); effects.resize(_size.y, camera.fov); }
}

function idealGameplayPose(outPos: THREE.Vector3, outLook: THREE.Vector3, extraDist = 0) {
  cam.pitch = clamp(cam.pitch, -0.12, 0.92);
  cam.dist = clamp(cam.dist, 5.5, 14.5);
  _camCenter.set(player.pos.x, player.pos.y + 1.9, player.pos.z);
  const totalDist = cam.dist + extraDist;
  const hr = Math.cos(cam.pitch) * totalDist;
  outPos.set(_camCenter.x + Math.sin(cam.yaw) * hr, _camCenter.y + Math.sin(cam.pitch) * totalDist + 0.35, _camCenter.z + Math.cos(cam.yaw) * hr);
  for (let s = 0.25; s <= 1.001; s += 0.25) {
    const sx = lerp(_camCenter.x, outPos.x, s), sz = lerp(_camCenter.z, outPos.z, s);
    const gy = world.getHeight(sx, sz) + 0.82;
    if (outPos.y < gy + (1 - s) * 0.4) outPos.y = gy + (1 - s) * 0.4;
  }
  clipCameraObstacles(_camCenter, outPos);
  outLook.set(player.pos.x, player.pos.y + 2.04, player.pos.z);
}

/** Keeps the camera out of gate pillars, monoliths, thick trunks and the colossus itself. */
function clipCameraObstacles(center: THREE.Vector3, pos: THREE.Vector3) {
  const dx = pos.x - center.x, dz = pos.z - center.z;
  let limit = 1;
  const bossSolid = boss && boss.root.visible && boss.state !== 'dead' && boss.state !== 'dormant' && boss.state !== 'return';
  for (let s = 0.12; s <= 1.0001; s += 0.05) {
    const sx = center.x + dx * s, sz = center.z + dz * s;
    let blocked = false;
    for (const c of world.colliders) {
      if (c.r < 0.6) continue;
      const cdx = sx - c.x, cdz = sz - c.z, rr = c.r + 0.42;
      if (cdx * cdx + cdz * cdz < rr * rr) { blocked = true; break; }
    }
    if (!blocked && bossSolid) {
      const bx = sx - boss.pos.x, bz = sz - boss.pos.z;
      if (bx * bx + bz * bz < 3.2 * 3.2) blocked = true;
    }
    if (blocked) { limit = Math.max(0.16, s - 0.05); break; }
  }
  if (limit < 1) {
    pos.x = center.x + dx * limit;
    pos.z = center.z + dz * limit;
    pos.y = Math.max(center.y + 1.0, center.y + (pos.y - center.y) * limit + 0.25);
    pos.y = Math.max(pos.y, world.getHeight(pos.x, pos.z) + 0.7);
  }
}

function snapGameplayCamera() {
  idealGameplayPose(cam.pos, cam.look);
  camera.position.copy(cam.pos); camera.lookAt(cam.look);
  camera.fov = 55; cam.fov = 55; camera.updateProjectionMatrix();
  renderer.getDrawingBufferSize(_size);
  effects.resize(_size.y, camera.fov);
}

function updateCameraPlaying(dt: number, time: number, lookInputActive: boolean) {
  const canLock = lockOn && boss.engaged && boss.state !== 'dead' && player.state !== 'dead';
  if (lookInputActive) {
    cam.lockManual = Math.max(0, cam.lockManual - dt);
    if (canLock) {
      if (cam.lockManual <= 0) {
        const dx = boss.pos.x - player.pos.x, dz = boss.pos.z - player.pos.z;
        cam.yaw = dampAngle(cam.yaw, Math.atan2(-dx, -dz), 2.7, dt);
        cam.pitch = damp(cam.pitch, 0.29, 1.4, dt);
      }
    } else {
      cam.lockManual = Math.max(0, cam.lockManual - dt);
    }
  }
  const lockExtra = clamp(1.45 + (1.35 - Math.min(camera.aspect, 1.35)) * 4.2, 1.45, 3.9);
  idealGameplayPose(_camDesired, _camLook, canLock ? lockExtra : 0);
  if (canLock) {
    // pull the framing slightly toward the beast so the hunter stays in the lower third
    _camDesired.y += 0.55;
    _camLook.lerp(_v.set(boss.pos.x, boss.pos.y + 3.7, boss.pos.z), 0.27);
    _camLook.y += 0.3;
  }
  cam.pos.lerp(_camDesired, 1 - Math.exp(-12 * dt));
  cam.look.lerp(_camLook, 1 - Math.exp(-14 * dt));
  _camCenterLook.set(player.pos.x, player.pos.y + 1.9, player.pos.z);
  clipCameraObstacles(_camCenterLook, cam.pos);

  _camTmp.copy(cam.pos);
  _v2.copy(cam.look);
  cam.fovKick = damp(cam.fovKick, 0, 7.5, dt);
  cam.rollKick = damp(cam.rollKick, 0, 10, dt);
  let targetFov = 55 + (player.state === 'sprint' ? 3.5 : 0) + ((player.state === 'attack' || player.state === 'heavy') ? -0.8 : 0) + cam.fovKick;
  // dramatic, low-angle shot during the Emberhorn's awakening
  if (mode === 'playing' && boss.state === 'intro' && boss.introTime < 2.15) {
    const p = boss.introTime;
    const b = smoothstep(0, 0.3, p) * (1 - smoothstep(1.7, 2.15, p));
    const dx = player.pos.x - boss.pos.x, dz = player.pos.z - boss.pos.z;
    const dl = Math.hypot(dx, dz) || 1;
    const ux = dx / dl, uz = dz / dl;
    const rx = uz, rz = -ux;
    const fit = clamp(1.55 / camera.aspect, 1, 1.45);
    const cx = boss.pos.x + (ux * 10.4 + rx * 5.6) * fit;
    const cz = boss.pos.z + (uz * 10.4 + rz * 5.6) * fit;
    let cy = boss.pos.y + 3.25 + (fit - 1) * 4.2;
    cy = Math.max(cy, world.getHeight(cx, cz) + 2.0);
    _v3.set(cx, cy, cz);
    _camTmp.lerp(_v3, b);
    _v3.set(boss.pos.x, boss.pos.y + 4.7, boss.pos.z);
    _v3.lerp(_v.set(player.pos.x, player.pos.y + 1.4, player.pos.z), 0.12);
    _v2.lerp(_v3, b);
    targetFov = lerp(targetFov, 52, b);
  }
  // decaying camera shake
  const sh = cam.shake;
  cam.shake = Math.max(0, cam.shake - dt * 2.8);
  if (sh > 0.001) {
    const t = time * 71;
    _camTmp.x += Math.sin(t * 1.3) * 0.24 * sh; _camTmp.y += Math.sin(t * 1.7 + 1.3) * 0.2 * sh; _camTmp.z += Math.cos(t * 1.1) * 0.24 * sh;
    _v2.x += Math.sin(t * 1.9) * 0.34 * sh; _v2.y += Math.cos(t * 1.6) * 0.26 * sh;
  }
  camera.position.copy(_camTmp);
  camera.lookAt(_v2);
  if (Math.abs(cam.rollKick) > 0.0002) camera.rotateZ(cam.rollKick);
  camera.fov = damp(camera.fov, targetFov, 5, dt);
  cam.fov = camera.fov;
  camera.updateProjectionMatrix();
  renderer.getDrawingBufferSize(_size);
  effects.resize(_size.y, camera.fov);
}

function updateOutcomeCamera(dt: number, center: THREE.Vector3, radius: number, height: number, yawRate: number, fovTarget = 52) {
  cam.yaw += yawRate * dt;
  _camDesired.set(center.x + Math.sin(cam.yaw) * radius, center.y + height, center.z + Math.cos(cam.yaw) * radius);
  const gy = world.getHeight(_camDesired.x, _camDesired.z) + 1.4;
  if (_camDesired.y < gy) _camDesired.y = gy;
  cam.pos.lerp(_camDesired, 1 - Math.exp(-3.4 * dt));
  cam.look.lerp(center, 1 - Math.exp(-4 * dt));
  camera.position.copy(cam.pos);
  camera.lookAt(cam.look);
  camera.fov = damp(camera.fov, fovTarget, 2.6, dt);
  cam.fov = camera.fov;
  camera.updateProjectionMatrix();
  renderer.getDrawingBufferSize(_size);
  effects.resize(_size.y, camera.fov);
}

// ============================================================================
// State helpers
// ============================================================================
function resetPickups() {
  for (const p of world.pickups) {
    p.collected = false; p.group.visible = true;
    const baseY = (p.group.userData.baseY as number | undefined) ?? p.group.position.y;
    p.group.userData.baseY = baseY; p.group.position.y = baseY;
  }
}
function computeArea(x: number, z: number): Landmark | null {
  let best: Landmark | null = null, bestRatio = Infinity;
  for (const l of world.landmarks) {
    const d = Math.hypot(x - l.x, z - l.z);
    if (d < l.r) { const ratio = d / l.r; if (ratio < bestRatio) { bestRatio = ratio; best = l; } }
  }
  return best;
}
function resetHuntState(spawnAtGate: boolean) {
  waves = []; stats = freshStats(); hitstop = 0; defeatTimer = 0; lockOn = false; allowInputNow = false; playClock = 0; lowFpsTimer = 0;
  cam.shake = 0; cam.lockManual = 0; cam.pitch = 0.2; cam.dist = 9.5; cam.fovKick = 0; cam.rollKick = 0;
  let spawn: THREE.Vector3, facing: number;
  if (spawnAtGate && world.gate) {
    const g = world.gate;
    cam.yaw = Math.atan2(-g.dirX, -g.dirZ);
    spawn = new THREE.Vector3(g.x - g.dirX * 13.5, 0, g.z - g.dirZ * 13.5);
    spawn.y = world.getHeight(spawn.x, spawn.z);
    facing = Math.atan2(g.dirX, g.dirZ);
  } else {
    cam.yaw = 0.92;
    spawn = world.startPos.clone();
    spawn.y = world.getHeight(spawn.x, spawn.z);
    facing = cam.yaw + Math.PI;
  }
  player.reset(spawn, facing);
  boss.resetHunt();
  resetPickups();
  ui.clearTransient();
  ui.setHudVisible(false);
  ui.updatePlayerHud(player); ui.updateQuest('跟随引路萤，穿过赤枫谷', '距离王庭 146 m'); ui.setHuntTimer(0);
  ui.setBossPos(boss.pos); ui.updateBossHud(boss);
  snapGameplayCamera();
  const area = computeArea(spawn.x, spawn.z) || world.landmarks[0];
  currentArea = area.name; ui.updateArea(area.name, area.sub);
  input.active = false; input.reset();
}

function startCinematic(spawnAtGate: boolean) {
  if (spawnAtGate) {
    introVariant = 'retry'; introDuration = 2.05;
    resetHuntState(true);
    const g = world.gate!;
    introFromPos.set(cam.pos.x - g.dirX * 5.5, cam.pos.y + 3.0, cam.pos.z - g.dirZ * 5.5);
    introFromPos.y = Math.max(introFromPos.y, world.getHeight(introFromPos.x, introFromPos.z) + 1.5);
    introFromLook.set(g.x + g.dirX * 11, world.arenaY + 3.0, g.z + g.dirZ * 11);
    introFromFov = 49;
  } else {
    introVariant = 'start'; introDuration = 3.0;
    resetHuntState(false);
  }
  mode = 'cinematic'; modeTime = 0; introBannerShown = false;
  document.body.dataset.mode = 'cinematic';
  document.body.classList.add('cinema');
  document.body.classList.remove('pointer-locked');
  input.active = false; input.reset();
  ui.hideAllScreens(); ui.setHudVisible(false); ui.clearTransient();
  audio.setScene('explore'); audio.uiLarge();
  updateTouchVisibility();
}

function beginPlaying() {
  mode = 'playing'; modeTime = 0;
  document.body.dataset.mode = 'playing';
  document.body.classList.remove('cinema');
  input.active = true; input.reset(); input.clearMouse();
  ui.setHudVisible(true);
  audio.setScene(boss.engaged && boss.state !== 'dead' ? 'battle' : 'explore');
  playClock = 0; lowFpsTimer = 0; defeatTimer = 0;
  const area = computeArea(player.pos.x, player.pos.z) || world.landmarks[0];
  currentArea = area.name; ui.updateArea(area.name, area.sub);
  ui.setCursorHint(false);
  updateTouchVisibility();
  if (introVariant === 'retry') {
    ui.toast('狩猎再启', '穿过王庭石门，接近烬角兽', 'gold', 3000);
  } else {
    ui.toast('狩猎开始', '跟随引路萤，深入赤枫谷', 'gold', 3200);
  }
}

function enterTitle() {
  mode = 'title'; modeTime = 0; guideContext = null;
  document.body.dataset.mode = 'title';
  document.body.classList.remove('cinema', 'pointer-locked', 'boss-intro', 'boss-active');
  input.active = false;
  // cancel pending transitions
  transitionToken++;
  waves = []; stats = freshStats(); lockOn = false; hitstop = 0;
  boss.resetHunt(); player.reset(world.startPos, 0.92 + Math.PI); resetPickups();
  ui.hideAllScreens(); ui.showTitle(true); ui.setHudVisible(false); ui.clearTransient(); ui.setFade(false);
  ui.setTitleRecord(save);
  ui.updateArea('雾隐营地', 'HUNTERS’ REST');
  audio.setScene('title');
  updateTitleCamera(0);
  updateTouchVisibility();
}

function goTitle() {
  mode = 'title'; modeTime = 0; guideContext = null;
  document.body.dataset.mode = 'title';
  document.body.classList.remove('cinema', 'pointer-locked', 'boss-intro', 'boss-active');
  input.active = false; input.reset(); input.exitLock();
  enterTitle();
  audio.uiBack();
}

function startFromTitle() {
  if (mode !== 'title' || guideContext) return;
  audio.init();
  if (!isCoarse) input.requestLock();
  introFromPos.copy(cam.pos); introFromLook.copy(cam.look); introFromFov = camera.fov;
  ui.showTitle(false); ui.showGuide(false);
  startCinematic(false);
}

function pauseGame() {
  if (mode !== 'playing') return;
  mode = 'paused'; modeTime = 0;
  pauseGuardUntil = performance.now() + 380;
  document.body.dataset.mode = 'paused';
  input.active = false; input.reset(); input.exitLock();
  document.body.classList.remove('pointer-locked');
  ui.setCursorHint(false); ui.setCharge(false, 0);
  ui.showPause(true); ui.showGuide(false);
  audio.setScene('paused'); audio.uiBack();
  updateTouchVisibility();
}

function resumeGame() {
  if (mode !== 'paused') return;
  mode = 'playing'; modeTime = 0;
  document.body.dataset.mode = 'playing';
  input.active = true; input.reset(); input.clearMouse();
  ui.showPause(false); ui.showGuide(false);
  ui.setHudVisible(true);
  if (!isCoarse) input.requestLock();
  audio.setScene(boss.engaged && boss.state !== 'dead' ? 'battle' : 'explore'); audio.ui();
  updateTouchVisibility();
}

function transitionToRetry() {
  if (!['paused', 'victory', 'defeat'].includes(mode)) return;
  const token = ++transitionToken;
  audio.init(); audio.uiLarge();
  if (!isCoarse) input.requestLock();
  mode = 'transition'; modeTime = 0;
  document.body.dataset.mode = 'transition';
  document.body.classList.remove('pointer-locked');
  input.active = false; input.reset();
  ui.hideAllScreens(); ui.setFade(true); ui.setHudVisible(false); ui.setCharge(false, 0);
  audio.setScene('explore'); updateTouchVisibility();
  window.setTimeout(() => {
    if (token !== transitionToken) return;
    transitionToken++;
    startCinematic(true);
    ui.setFade(false);
  }, 440);
}

function openGuide(context: 'title' | 'paused') {
  if (context === 'title' && mode !== 'title') return;
  if (context === 'paused' && mode !== 'paused') return;
  guideContext = context;
  void audio.init();
  if (context === 'title') ui.showTitle(false);
  if (context === 'paused') { ui.showPause(false); ui.setHudVisible(false); }
  ui.showGuide(true); audio.guideOpen();
}
function closeGuide() {
  if (!guideContext) return;
  ui.showGuide(false);
  if (guideContext === 'title') ui.showTitle(true);
  else if (guideContext === 'paused') { ui.showPause(true); if (mode === 'paused') ui.setHudVisible(false); }
  guideContext = null; audio.guideClose();
}

async function toggleSound() {
  settings.muted = !settings.muted;
  await audio.init();
  audio.setVolumes(settings.music, settings.sfx); audio.setMuted(settings.muted);
  ui.syncSettings(settings); ui.setSoundState(settings.muted);
  persistSettings(); audio.uiToggle();
}

function finishVictory() {
  if (mode !== 'playing') return;
  mode = 'victory'; modeTime = 0;
  document.body.dataset.mode = 'victory';
  lockOn = false; allowInputNow = false;
  input.active = false; input.reset(); input.exitLock();
  document.body.classList.remove('pointer-locked');
  player.setVictory();
  const potionsUsed = 3 - player.potions;
  const isNewRecord = save.bestTime === null || stats.time < save.bestTime;
  if (isNewRecord) save.bestTime = stats.time;
  save.hunts += 1; save.kills += 1;
  persistSave(); ui.setTitleRecord(save);
  let rank = '乙';
  if (stats.time <= 260 && potionsUsed <= 1) rank = '甲';
  else if (stats.time > 410 || potionsUsed >= 3) rank = '丙';
  ui.setHudVisible(false); ui.clearTransient();
  ui.showVictory({ time: stats.time, damage: stats.totalDamage, maxHit: stats.maxHit, hornBreaks: stats.hornBreaks, potionsUsed, rank, bestTime: save.bestTime ?? stats.time, isNewRecord });
  audio.setScene('victory'); audio.victory();
  updateTouchVisibility();
}

function finishDefeat() {
  if (mode !== 'playing') return;
  mode = 'defeat'; modeTime = 0;
  document.body.dataset.mode = 'defeat';
  lockOn = false; allowInputNow = false;
  input.active = false; input.reset(); input.exitLock();
  document.body.classList.remove('pointer-locked');
  ui.setHudVisible(false); ui.clearTransient();
  ui.showDefeat({ phase: boss.phase, progress: 1 - boss.hp / boss.maxHp, time: stats.time });
  audio.setScene('defeat'); audio.defeat();
  updateTouchVisibility();
}

function toggleLockOn() {
  if (lockOn) { lockOn = false; ui.setLockVisible(false); ui.setHuntMarker(false); audio.lockOff(); return; }
  if (boss.engaged && boss.state !== 'dead' && player.state !== 'dead') {
    lockOn = true; cam.lockManual = 0; audio.lockOn();
    ui.toast('已锁定 · 烬角兽', '镜头将自动跟随，按 Tab 解除', 'gold', 2000);
  } else {
    audio.lockDenied();
    if (!boss.engaged && boss.state === 'dormant') ui.toast('附近没有可锁定的目标', '接近盘踞王庭的魔物后再试', 'gold', 2000);
  }
}

// ============================================================================
// Combat feedback
// ============================================================================
function bossPartPoint(zone: BossHitResult['zone']) {
  const p = new THREE.Vector3();
  if (zone === 'head') p.set(0.55, 6.0, 4.4);
  else if (zone === 'tail') p.set(0.4, 3.7, -4.7);
  else p.set(-0.4, 4.2, 2.7);
  p.x += Math.random() * 1.3 - 0.65; p.y += Math.random() * 0.5 - 0.25;
  boss.root.localToWorld(p);
  return p;
}

function onBossHitFeedback(r: BossHitResult) {
  stats.totalDamage += r.damage; stats.maxHit = Math.max(stats.maxHit, r.damage);
  stats.hits += 1;
  const pos = bossPartPoint(r.zone);
  const tag = r.zone === 'head' ? (r.crit ? '弱点 · 会心' : '弱点') : r.crit ? '会心' : r.zone === 'tail' ? '尾部' : '';
  const kind = r.crit ? 'crit' : r.zone === 'head' ? 'weak' : 'normal';
  ui.spawnNumber(pos, r.damage, kind, tag);
  audio.hit(r.heavy, r.zone === 'head', r.crit);
  hitstop = Math.max(hitstop, r.killed ? 0.34 : r.heavy ? (r.crit ? 0.105 : 0.085) : r.crit ? 0.065 : 0.045);
  cam.shake = Math.max(cam.shake, r.heavy ? 0.44 : r.crit ? 0.33 : 0.2);
  cam.fovKick = Math.min(cam.fovKick, r.killed ? -8 : r.heavy ? -5.4 : r.crit ? -3.0 : -1.4);
  cam.rollKick = (Math.random() < 0.5 ? -1 : 1) * (r.heavy ? 0.03 : r.crit ? 0.019 : 0.011);
  const fxDir = new THREE.Vector3(Math.sin(player.facingYaw), 0.28, Math.cos(player.facingYaw)).normalize();
  effects.impactFlash(pos, r.zone === 'head' ? '#ffe0a4' : '#ffc17a', r.heavy ? 1.45 : r.crit ? 1.1 : 0.8);
  effects.streaks(pos, fxDir, r.heavy ? 24 : r.crit ? 14 : 8, {
    colors: ['#ffd48e', '#fff1d0', '#ff8c3a', '#9ffff0'], speed: r.heavy ? [6, 16] : [4, 10],
    life: r.heavy ? [0.22, 0.55] : [0.16, 0.38], spread: r.heavy ? 0.72 : 0.85,
    stretch: r.heavy ? 0.038 : 0.028, gravity: 8, drag: 0.7, spreadRadius: 0.3,
  });
  effects.burst(pos, {
    count: r.heavy ? 20 : r.crit ? 13 : 8,
    colors: ['#ffb55c', '#ff7b2f', '#fff0c9', '#ffd891'],
    speed: r.heavy ? [4, 11] : [2.5, 7.5], up: 3.2, size: [0.1, r.heavy ? 0.38 : 0.27], life: [0.25, 0.65], gravity: 6, spread: 0.55,
  });
  if (r.heavy || r.crit) {
    effects.spawnShockwave(new THREE.Vector3(boss.pos.x, boss.pos.y + 0.06, boss.pos.z), r.heavy ? 3.6 : 2.5,
      r.crit ? '#ffe0a1' : '#8ffff0', r.heavy ? 0.3 : 0.24, 0.68, r.heavy ? 0.17 : 0.12);
  }
  if (r.heavy) {
    effects.dustRing(new THREE.Vector3(boss.pos.x, boss.pos.y, boss.pos.z), 2.6, 20, '#bca282');
    effects.dust(new THREE.Vector3(boss.pos.x, boss.pos.y, boss.pos.z), 4, 2.2, '#b69f85');
  }
  if (r.killed) {
    effects.impactFlash(pos, '#fff0c6', 2.3);
    effects.spawnShockwave(new THREE.Vector3(boss.pos.x, boss.pos.y + 0.08, boss.pos.z), 7.2, '#ffe2a1', 0.65, 1.1, 0.2);
    effects.streaks(pos, new THREE.Vector3(0, 1, 0), 30, { colors: ['#ffe2a4', '#fff5da', '#ffb358'], speed: [5, 15], life: [0.4, 0.9], spread: 0.9, stretch: 0.045, gravity: 6 });
  }
  player.addStamina(r.heavy ? 6 : 3);
}

function dealDamageToBoss(base: number, opts: { heavy: boolean; charged: boolean }, hitPoint: THREE.Vector3) {
  if (!boss.canBeHit()) return null;
  return boss.takeDamage(base, hitPoint, opts);
}

function handlePlayerAttack(info: PlayerAttackInfo) {
  const facing = player.facingYaw;
  const dirX = Math.sin(facing), dirZ = Math.cos(facing);
  const heavy = info.kind === 'heavy';
  const charged = heavy && info.charged;
  const range = heavy ? (charged ? 4.9 : 4.4) : [3.6, 3.6, 4.0][info.step] ?? 3.6;
  const slashRange = heavy ? (charged ? 5.3 : 4.6) : range + 0.45;
  const ground = new THREE.Vector3(player.pos.x, player.pos.y + 0.05, player.pos.z);
  if (heavy) {
    effects.spawnShockwave(ground, charged ? 4.4 : 3.1, charged ? '#ffe1a5' : '#8ffff0', 0.42, 0.5, 0.16);
    effects.streaks(new THREE.Vector3(player.pos.x, player.pos.y + 1.2, player.pos.z), new THREE.Vector3(dirX, 0.22, dirZ), charged ? 18 : 8, {
      colors: charged ? ['#ffe2a4', '#fff4d1', '#ffc16c'] : ['#9ffff0', '#dcfffa', '#ffe2a0'],
      speed: charged ? [4, 11] : [3, 7], life: [0.2, 0.45], spread: 0.42, stretch: 0.034, gravity: 4.5, drag: 0.7,
    });
    effects.dustRing(ground, charged ? 1.9 : 1.3, charged ? 16 : 9, '#c9b593');
    cam.fovKick = Math.min(cam.fovKick, charged ? -7 : -3);
    cam.rollKick += (Math.random() < 0.5 ? -1 : 1) * (charged ? 0.024 : 0.012);
  }
  effects.spawnSlash(new THREE.Vector3(player.pos.x, player.pos.y + 1.22, player.pos.z), facing, {
    range: slashRange, heavy, dir: info.step === 1 ? -1 : 1,
    color: charged ? '#ffe0a6' : heavy ? '#8ffff0' : '#c9fff5', tilt: info.step === 2 ? -0.43 : -0.14,
  });
  if (boss.canBeHit()) {
    const dx = boss.pos.x - player.pos.x, dz = boss.pos.z - player.pos.z;
    const dist = Math.hypot(dx, dz);
    const delta = Math.abs(Math.atan2(Math.sin(Math.atan2(dx, dz) - facing), Math.cos(Math.atan2(dx, dz) - facing)));
    const reach = heavy ? range + 2.85 : range + 2.7;
    if (dist <= reach && (delta <= (heavy ? 1.25 : 1.08) || dist < 3.5)) {
      const base = heavy ? Math.round(42 + 68 * info.power) : ([26, 29, 39][info.step] ?? 26);
      const hp = new THREE.Vector3(player.pos.x + dirX * range * 0.82, player.pos.y + 1.9, player.pos.z + dirZ * range * 0.82);
      dealDamageToBoss(base, { heavy, charged }, hp);
    }
  }
  if (charged) {
    effects.spawnTravelingSlash(new THREE.Vector3(player.pos.x, player.pos.y, player.pos.z), facing, 13.5, 30, '#8ffff0');
    waves.push({ x: player.pos.x, z: player.pos.z, y: player.pos.y, dirX, dirZ, traveled: 0, range: 13.5, speed: 30, power: info.power, hit: false });
  }
}

function updateWaves(dt: number) {
  for (let i = waves.length - 1; i >= 0; i--) {
    const w = waves[i];
    w.traveled += w.speed * dt;
    const cx = w.x + w.dirX * w.traveled, cz = w.z + w.dirZ * w.traveled;
    if (!w.hit && boss.canBeHit()) {
      const d = Math.hypot(boss.pos.x - cx, boss.pos.z - cz);
      if (d < 5.0) {
        w.hit = true;
        const base = Math.round(44 + 48 * w.power);
        dealDamageToBoss(base, { heavy: true, charged: true }, new THREE.Vector3(cx, w.y + 1.9, cz));
        effects.spawnShockwave(new THREE.Vector3(cx, w.y + 0.06, cz), 2.8, '#8ffff0', 0.32, 0.4);
      }
    }
    if (w.traveled >= w.range) waves.splice(i, 1);
  }
}

function handlePickups() {
  if (player.state === 'dead' || player.state === 'victory') return;
  for (const p of world.pickups) {
    if (p.collected) continue;
    const d = Math.hypot(player.pos.x - p.pos.x, player.pos.z - p.pos.z);
    if (d < 2.35 && player.hp < player.maxHp - 1) {
      p.collected = true; p.group.visible = false;
      const healed = player.heal(28);
      effects.burst(p.pos, { count: 22, colors: ['#ffd886', '#ffa24d', '#b8ffcf'], speed: [1.4, 4.6], up: 3.2, size: [0.1, 0.28], life: [0.4, 0.95], gravity: -1.2, spread: 0.5 });
      audio.pickup();
      ui.floatText(new THREE.Vector3(player.pos.x, player.pos.y + 2.5, player.pos.z), `+${Math.round(healed)}`, 'heal', { drift: 8 });
      ui.toast('采集 · 炎晶花', `生命恢复 +${Math.round(healed)}`, 'jade', 2300);
    }
  }
}

// ============================================================================
// Gameplay input / loops
// ============================================================================
const touchJoy = { x: 0, z: 0, active: false, pointerId: -1 };

function canLockTarget() {
  return lockOn && boss.engaged && boss.state !== 'dead' && player.state !== 'dead' && player.state !== 'victory';
}

function handleLookAndZoom(dt: number) {
  const s = settings.sensitivity;
  const dx = input.mouseDX, dy = input.mouseDY;
  if (Math.abs(dx) + Math.abs(dy) > 0.001) {
    cam.yaw -= dx * 0.0022 * s;
    cam.pitch += dy * 0.0018 * s;
    cam.pitch = clamp(cam.pitch, -0.12, 92 / 100);
    cam.lockManual = 1.15;
  }
  const rot = 1.55 * dt;
  if (input.down('ArrowLeft')) { cam.yaw += rot; cam.lockManual = 1.15; }
  if (input.down('ArrowRight')) { cam.yaw -= rot; cam.lockManual = 1.15; }
  if (input.down('ArrowUp')) { cam.pitch -= rot * 0.65; cam.pitch = clamp(cam.pitch, -0.12, 0.92); cam.lockManual = 1.15; }
  if (input.down('ArrowDown')) { cam.pitch += rot * 0.65; cam.pitch = clamp(cam.pitch, -0.12, 0.92); cam.lockManual = 1.15; }
  if (input.wheel) cam.dist = clamp(cam.dist + input.wheel * 0.8, 5.5, 14.5);
}

/** Dungeons-style melee magnetism: with the beast in front, swings snap toward it even when not locked on. */
function bossAimAssist(): number | null {
  if (!boss.canBeHit()) return null;
  const dx = boss.pos.x - player.pos.x, dz = boss.pos.z - player.pos.z;
  const dist = Math.hypot(dx, dz);
  if (dist > 9.2) return null;
  const to = Math.atan2(dx, dz);
  const camAim = cam.yaw + Math.PI;
  const diffCam = Math.abs(Math.atan2(Math.sin(to - camAim), Math.cos(to - camAim)));
  const diffFace = Math.abs(Math.atan2(Math.sin(to - player.facingYaw), Math.cos(to - player.facingYaw)));
  return Math.min(diffCam, diffFace) < 1.25 ? to : null;
}

function buildPlayerEnv(allow: boolean): PlayerEnv {
  let ix = 0, iz = 0;
  if (allow) {
    if (input.down('KeyW')) iz += 1;
    if (input.down('KeyS')) iz -= 1;
    if (input.down('KeyD')) ix += 1;
    if (input.down('KeyA')) ix -= 1;
    ix += touchJoy.x; iz += touchJoy.z;
  }
  const len = Math.hypot(ix, iz);
  if (len > 1) { ix /= len; iz /= len; }
  const fx = -Math.sin(cam.yaw), fz = -Math.cos(cam.yaw);
  const rx = Math.cos(cam.yaw), rz = -Math.sin(cam.yaw);
  const moveX = fx * iz + rx * ix, moveZ = fz * iz + rz * ix;
  const lightPressed = allow && (input.consume('KeyJ') || input.consumeLight());
  const dodgePressed = allow && input.consume('Space');
  const potionPressed = allow && input.consume('KeyE');
  const heavyHeld = allow && (input.down('KeyK') || input.heavyDown);
  const locked = canLockTarget();
  const aimYaw = locked ? Math.atan2(boss.pos.x - player.pos.x, boss.pos.z - player.pos.z) : cam.yaw + Math.PI;
  return {
    moveX, moveZ, runHeld: allow && (input.down('ShiftLeft') || input.down('ShiftRight')),
    lightPressed, heavyHeld, dodgePressed, potionPressed, aimYaw, lockOn: locked,
    assistYaw: locked ? null : bossAimAssist(), allowInput: allow,
  };
}

function idleEnv(): PlayerEnv {
  return { moveX: 0, moveZ: 0, runHeld: false, lightPressed: false, heavyHeld: false, dodgePressed: false, potionPressed: false, aimYaw: player.facingYaw, lockOn: false, allowInput: false };
}

function updateAreaState(showBanner: boolean) {
  const best = computeArea(player.pos.x, player.pos.z) || world.landmarks[0];
  ui.updateArea(best.name, best.sub);
  if (best.name !== currentArea) {
    currentArea = best.name;
    if (showBanner && mode === 'playing' && allowInputNow && boss.state !== 'intro' && boss.state !== 'dead') {
      ui.areaBanner(best.name, best.sub, 'NOW ENTERING');
    }
  }
}

function updatePlayingUI() {
  ui.updatePlayerHud(player);
  ui.updateBossHud(boss);
  ui.setHuntTimer(stats.time);
  ui.setBossPos(boss.pos);
  const alive = boss.state !== 'dead';
  ui.updateCompass(cam.yaw, alive ? [{ x: boss.pos.x, z: boss.pos.z, color: boss.engaged ? '#ff9550' : '#e7c78f' }] : [], player.pos);
  ui.updateMinimap(player, cam.yaw, alive, lockOn);
  updateAreaState(true);
  const distBoss = Math.hypot(boss.pos.x - player.pos.x, boss.pos.z - player.pos.z);
  // lock-on reticle
  if (canLockTarget()) {
    _v.copy(boss.aimPoint).project(camera);
    if (_v.z > -1 && _v.z < 1) {
      const sx = (_v.x * 0.5 + 0.5) * window.innerWidth, sy = (-_v.y * 0.5 + 0.5) * window.innerHeight;
      const inView = sx > -30 && sx < window.innerWidth + 30 && sy > -30 && sy < window.innerHeight + 30;
      ui.setLockVisible(inView);
      if (inView) ui.setReticle(sx, sy, distBoss);
    } else ui.setLockVisible(false);
  } else ui.setLockVisible(false);
  // target marker when not locked
  if (alive && allowInputNow && !canLockTarget()) {
    _v.copy(boss.aimPoint).project(camera);
    let sx = (_v.x * 0.5 + 0.5) * window.innerWidth, sy = (-_v.y * 0.5 + 0.5) * window.innerHeight;
    if (_v.z > 1) { sx = window.innerWidth - sx; sy = window.innerHeight * 0.56; }
    sx = clamp(sx, 58, window.innerWidth - 58); sy = clamp(sy, 96, window.innerHeight - 178);
    ui.setMarkerLabel(boss.engaged ? '烬角兽' : '王庭');
    ui.setHuntMarker(true); ui.setMarker(sx, sy, distBoss);
  } else ui.setHuntMarker(false);
  // charge meter
  const charging = player.state === 'charge' && allowInputNow;
  ui.setCharge(charging, player.heavyPower);
  // quest copy
  let step: string, distance: string;
  if (boss.state === 'dead') { step = '烬角兽已倒下 · 苍岭重归寂静'; distance = '狩猎完成'; }
  else if (boss.engaged) {
    step = boss.hornBroken ? '击碎烬角，终结王庭的灾厄' : '讨伐烬角兽 · 攻击头部与烬角';
    distance = `烬角兽 ${Math.round(distBoss)} m`;
  } else {
    const da = Math.hypot(player.pos.x - world.arena.x, player.pos.z - world.arena.z);
    step = da < 48 ? '穿过王庭石门，直面烬角兽' : '跟随引路萤，穿过赤枫谷';
    distance = `距离王庭 ${Math.round(da)} m`;
  }
  ui.updateQuest(step, distance);
}

function updatePointerUi(showHintAllowed: boolean) {
  const locked = mode === 'playing' && input.pointerLocked;
  document.body.classList.toggle('pointer-locked', locked);
  const hint = mode === 'playing' && showHintAllowed && !locked && !isCoarse && !document.hidden;
  ui.setCursorHint(hint);
}

function updateTouchVisibility() {
  const el = $<HTMLDivElement>('touch-ui');
  const visible = isCoarse && mode === 'playing';
  el.classList.toggle('is-visible', visible);
  el.setAttribute('aria-hidden', visible ? 'false' : 'true');
  document.body.classList.toggle('touch-device', isCoarse);
}

// callbacks -----------------------------------------------------------------
const playerCallbacks: PlayerCallbacks = {
  onAttack: (info) => handlePlayerAttack(info),
  onFootstep: (surface, sprint) => {
    audio.step(surface, sprint);
    if (surface === 'water') {
      effects.burst(new THREE.Vector3(player.pos.x, player.pos.y + 0.15, player.pos.z), { count: 4, colors: ['#8ad8d8', '#c3f4ea'], speed: [0.7, 2.2], up: 1.6, size: [0.05, 0.14], life: [0.25, 0.5], gravity: 7, spread: 0.4 });
    } else if (sprint) {
      effects.dust(new THREE.Vector3(player.pos.x, player.pos.y, player.pos.z), 2, 0.75, '#c1ad8b');
    }
  },
  onDamaged: (amount, fatal) => {
    stats.damageTaken += amount;
    ui.hitVignette();
    ui.spawnNumber(new THREE.Vector3(player.pos.x, player.pos.y + 2.45, player.pos.z), `-${Math.round(amount)}`, 'player', '', { drift: -6, life: 1.05 });
    audio.damagePlayer();
    cam.shake = Math.max(cam.shake, 0.62);
    hitstop = Math.max(hitstop, fatal ? 0.16 : 0.04);
    effects.burst(new THREE.Vector3(player.pos.x, player.pos.y + 1.4, player.pos.z), { count: 10, colors: ['#ff6c4c', '#ffb27a', '#f4dfbf'], speed: [2, 5.5], up: 2.5, size: [0.08, 0.22], life: [0.25, 0.5], gravity: 7, spread: 0.4 });
    if (fatal) {
      defeatTimer = 0; lockOn = false; ui.setLockVisible(false); ui.setCharge(false, 0);
      ui.toast('猎人倒下了', '王庭的试炼尚未结束', 'ember', 3000);
    }
  },
  onHeal: (amount) => {
    ui.floatText(new THREE.Vector3(player.pos.x, player.pos.y + 2.5, player.pos.z), `+${Math.round(amount)}`, 'heal', { drift: 8 });
    audio.heal();
    effects.spawnShockwave(new THREE.Vector3(player.pos.x, player.pos.y + 0.05, player.pos.z), 1.8, '#a8edc3', 0.55, 0.35, 0.13);
    effects.streaks(new THREE.Vector3(player.pos.x, player.pos.y + 1.1, player.pos.z), new THREE.Vector3(0, 1, 0), 10, {
      colors: ['#a9ffd0', '#ffe3a0', '#ffffff'], speed: [1.8, 4.2], life: [0.42, 0.8], spread: 0.5, stretch: 0.025, gravity: -2.5, drag: 0.8,
    });
    effects.burst(new THREE.Vector3(player.pos.x, player.pos.y + 1.3, player.pos.z), { count: 22, colors: ['#b8ffd2', '#ffd785', '#88efd6'], speed: [0.8, 2.8], up: 3.4, size: [0.07, 0.2], life: [0.45, 0.95], gravity: -0.8, spread: 0.55 });
  },
  onNotice: (text) => { ui.toast(text, '', 'ember', 1700); },
};

const bossCallbacks: BossCallbacks = {
  onEngage: () => {
    lockOn = false; ui.setLockVisible(false);
    ui.bossBanner('王庭之主 · 苍岭的灾厄', '烬角兽', 'THE EMBERHORN AWAKENS', 'default');
    ui.toast('大型魔物出现', '烬角兽 · 苍岭霸主', 'ember', 3400);
    audio.setScene('battle');
    cam.shake = Math.max(cam.shake, 0.8);
  },
  onDisengage: () => {
    lockOn = false; ui.setLockVisible(false); ui.setHuntMarker(false);
    audio.setScene('explore');
    ui.toast('烬角兽退回了王庭深处', '它会在你再次靠近时苏醒', 'gold', 2800);
  },
  onPhase: (phase) => {
    if (phase === 2) {
      ui.bossBanner('熔核觉醒 · 第二阶段', '狂怒苏醒', '它的熔核开始过载，攻击将更加凶猛', 'ember');
      ui.toast('烬角兽进入狂怒', '注意地面的余烬爆裂', 'ember', 3200);
    } else {
      ui.bossBanner('熔核过载 · 最终阶段', '毁灭降临', '在它失衡的间隙，倾尽一切', 'ember');
      ui.toast('最终阶段 · 熔核过载', '冲撞更快，吐息更久', 'ember', 3200);
    }
    ui.flashScreen(); hitstop = Math.max(hitstop, 0.12); cam.shake = Math.max(cam.shake, 0.9);
  },
  onHornBreak: () => {
    stats.hornBreaks = Math.min(2, stats.hornBreaks + 2);
    ui.bossBanner('部位破坏', '烬角崩裂', '失衡 · 抓住机会倾泻伤害', 'ember');
    ui.toast('部位破坏 · 烬角崩裂', '烬角兽失衡，攻击头部将不再削减烬角', 'ember', 3200);
    audio.hornBreak(); ui.flashScreen(); hitstop = Math.max(hitstop, 0.16); cam.shake = Math.max(cam.shake, 0.65);
  },
  onStagger: () => {
    ui.toast('烬角兽失衡了', '输出窗口 · 约 1.5 秒', 'gold', 2200);
  },
  onDeathStart: () => {
    lockOn = false; ui.setLockVisible(false);
    hitstop = Math.max(hitstop, 0.4); cam.shake = Math.max(cam.shake, 1.0);
    ui.bossBanner('HUNT COMPLETE', '王庭的灾厄', '烬角兽倒下了', 'ember');
  },
  onDeath: () => finishVictory(),
  onHitPlayer: (damage, sourceX, sourceZ, knock) => {
    if (godMode) return;
    player.applyDamage(damage, sourceX, sourceZ, knock);
  },
  onShake: (strength) => { cam.shake = Math.max(cam.shake, strength); },
  onBossHit: (result) => onBossHitFeedback(result),
};

// ============================================================================
// Per-frame handlers
// ============================================================================
/** Feeds the audio engine proximity to the campfire, the creek and the molten arena. */
function updateAudioEnvironment() {
  const px = player.pos.x, pz = player.pos.z;
  let fire = 0;
  const cf = world.campfire?.pos;
  if (cf) fire = clamp01(1 - Math.max(0, Math.hypot(px - cf.x, pz - cf.z) - 2.5) / 14);
  let water = world.isWaterAt(px, pz) ? 1 : 0;
  if (water < 0.99) {
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4 + 0.3;
      for (const r of [3, 6, 9, 12]) {
        if (world.isWaterAt(px + Math.cos(a) * r, pz + Math.sin(a) * r)) water = Math.max(water, clamp01(1.15 - r / 14));
      }
    }
  }
  const arenaDist = Math.hypot(px - world.arena.x, pz - world.arena.z);
  const heat = clamp01(world.arenaHeat) * clamp01(1.25 - arenaDist / 36);
  audio.setEnvironment(fire, water, heat);
}

function stepTitle(dt: number) {
  modeTime += dt;
  updateTitleCamera(dt);
  player.update(dt, globalTime, idleEnv());
  boss.update(dt, globalTime, player);
  effects.update(dt, globalTime, camera, player.pos);
  effects.updateAmbient(dt, globalTime, world, player.pos, true);
  world.update(dt, globalTime, player.pos, camera.position);
  updateAudioEnvironment();
  audio.update(globalTime);
  if (input.wasPressed('Enter') || input.wasPressed('NumpadEnter')) { if (!guideContext) startFromTitle(); }
}

function stepCinematic(dt: number) {
  modeTime += dt;
  player.update(dt, globalTime, idleEnv());
  boss.update(dt, globalTime, player);
  effects.update(dt, globalTime, camera, player.pos);
  effects.updateAmbient(dt, globalTime, world, player.pos, true);
  updateCameraPlaying(dt, globalTime, false);
  const b = smoother(clamp01(modeTime / Math.max(0.2, introDuration - 0.22)));
  camera.position.lerpVectors(introFromPos, cam.pos, b);
  _v.lerpVectors(introFromLook, cam.look, b);
  camera.lookAt(_v);
  camera.fov = lerp(introFromFov, cam.fov, b);
  camera.updateProjectionMatrix();
  renderer.getDrawingBufferSize(_size);
  effects.resize(_size.y, camera.fov);
  world.update(dt, globalTime, player.pos, camera.position);
  updateAudioEnvironment();
  audio.update(globalTime);
  if (!introBannerShown && modeTime > 0.42) {
    introBannerShown = true;
    if (introVariant === 'start') ui.areaBanner('雾隐营地', 'HUNTERS’ REST', '第一章 · 烬角王庭');
    else ui.areaBanner('王庭石门', 'THE EMBERHORN GATE', '狩猎 · 再启');
  }
  if (modeTime >= introDuration) beginPlaying();
}

function stepActive(dt: number, realDt: number) {
  const inPlay = mode === 'playing';
  const alivePlayer = player.state !== 'dead' && player.state !== 'victory';
  const bossAlive = boss.state !== 'dead';
  const introLock = inPlay && boss.state === 'intro' && boss.introTime < 1.45;
  allowInputNow = inPlay && alivePlayer && bossAlive && !introLock;
  if (inPlay && alivePlayer && bossAlive) stats.time += realDt;

  if (allowInputNow) {
    handleLookAndZoom(dt);
    if (input.consume('Tab')) toggleLockOn();
  }
  const env = buildPlayerEnv(allowInputNow);
  player.update(dt, globalTime, env);
  if (inPlay) handlePickups();
  boss.update(dt, globalTime, player);
  boss.pushPlayer(player);
  document.body.classList.toggle('boss-intro', boss.state === 'intro');
  if (player.state !== 'dead') {
    player.root.position.set(player.pos.x, player.pos.y, player.pos.z);
  }
  if (inPlay) updateWaves(dt);

  if (mode === 'playing' && boss.state === 'dead') {
    _mid.copy(player.pos).lerp(boss.pos, 0.55); _mid.y = player.pos.y + 2.6;
    updateOutcomeCamera(dt, _mid, 12.6, 5.2, 0.07);
  } else if (mode === 'playing' && player.state === 'dead') {
    _mid.copy(player.pos); _mid.y = player.pos.y + 1.4;
    updateOutcomeCamera(dt, _mid, 10.5, 4.6, 0.025);
  } else if (mode === 'victory') {
    _mid.copy(player.pos).lerp(boss.pos, 0.5); _mid.y = player.pos.y + 2.7;
    updateOutcomeCamera(dt, _mid, 12.8, 5.3, 0.062, 52);
  } else if (mode === 'defeat') {
    _mid.copy(player.pos); _mid.y = player.pos.y + 1.5;
    updateOutcomeCamera(dt, _mid, 10.5, 4.8, 0.022, 52);
  } else {
    updateCameraPlaying(dt, globalTime, allowInputNow);
  }

  effects.update(dt, globalTime, camera, player.pos);
  effects.updateAmbient(dt, globalTime, world, player.pos, inPlay && bossAlive);
  world.update(dt, globalTime, player.pos, camera.position);
  updateAudioEnvironment();
  audio.update(globalTime);

  if (inPlay) {
    updatePlayingUI();
    updatePointerUi(allowInputNow);
    if (player.state === 'dead') {
      defeatTimer += realDt;
      if (defeatTimer >= 1.25) finishDefeat();
    } else if (bossAlive) {
      if (settings.quality === 'auto' && currentQuality === 'high') {
        playClock += realDt;
        if (playClock > 4.5) {
          if (fpsSmoothed < 38) lowFpsTimer += realDt; else lowFpsTimer = Math.max(0, lowFpsTimer - realDt * 0.5);
          if (lowFpsTimer > 3) {
            autoDowngraded = true; lowFpsTimer = 0;
            applyQuality();
            ui.toast('已切换至流畅画质', '自动优先保证狩猎操作流畅', 'gold', 2600);
          }
        }
      }
      audio.setScene(boss.state === 'intro' || boss.engaged ? 'battle' : 'explore');
    }
  }
  ui.updateNumbers(realDt, camera, window.innerWidth, window.innerHeight);
}

function renderFrame() {
  if (!worldReady) return;
  composer.render();
}

function frame(now: number) {
  requestAnimationFrame(frame);
  const rawDt = Math.min(0.05, Math.max(0.001, (now - lastRaw) / 1000));
  lastRaw = now;
  frames++; fpsTimer += rawDt;
  if (fpsTimer >= 0.5) { fpsNow = frames / fpsTimer; fpsSmoothed = fpsSmoothed * 0.55 + fpsNow * 0.45; frames = 0; fpsTimer = 0; }
  if (!worldReady) return;
  if (debugFrozen) { input.endFrame(); renderFrame(); return; }
  if (mode === 'paused') { input.endFrame(); return; }
  if (mode === 'transition') { input.endFrame(); renderFrame(); return; }
  globalTime += rawDt;
  if (mode === 'title') { stepTitle(rawDt); input.endFrame(); renderFrame(); return; }
  if (mode === 'cinematic') { stepCinematic(rawDt); input.endFrame(); renderFrame(); return; }
  let dt = rawDt;
  if (hitstop > 0) { hitstop = Math.max(0, hitstop - rawDt); dt *= 0.12; }
  stepActive(dt, rawDt);
  input.endFrame();
  renderFrame();
}

// ============================================================================
// UI bindings
// ============================================================================
function bindUi() {
  $('btn-start').addEventListener('click', () => startFromTitle());
  $('btn-guide').addEventListener('click', () => openGuide('title'));
  $('btn-sound').addEventListener('click', () => { void toggleSound(); });
  $('btn-resume').addEventListener('click', () => resumeGame());
  $('btn-guide-pause').addEventListener('click', () => openGuide('paused'));
  $('btn-restart').addEventListener('click', () => transitionToRetry());
  $('btn-title').addEventListener('click', () => goTitle());
  $('btn-guide-close').addEventListener('click', () => closeGuide());
  $('btn-again').addEventListener('click', () => transitionToRetry());
  $('btn-retry').addEventListener('click', () => transitionToRetry());
  $('btn-victory-title').addEventListener('click', () => goTitle());
  $('btn-defeat-title').addEventListener('click', () => goTitle());

  const onRange = () => {
    settings.sensitivity = Number($<HTMLInputElement>('sens-range').value);
    settings.music = Number($<HTMLInputElement>('music-range').value);
    settings.sfx = Number($<HTMLInputElement>('sfx-range').value);
    audio.setVolumes(settings.music, settings.sfx); audio.setMuted(settings.muted);
    ui.syncSettings(settings); persistSettings();
  };
  for (const id of ['sens-range', 'music-range', 'sfx-range']) $(id).addEventListener('input', onRange);

  for (const btn of ui.qualityEls) {
    btn.addEventListener('click', () => {
      const q = btn.dataset.quality;
      if (q !== 'auto' && q !== 'high' && q !== 'performance') return;
      settings.quality = q; autoDowngraded = false;
      applyQuality(); persistSettings(); ui.syncSettings(settings); audio.uiToggle();
      ui.toast('画质已更新', q === 'high' ? '电影画质 · 泛光与高分辨率阴影' : q === 'performance' ? '流畅优先 · 降低渲染分辨率' : '自动 · 帧率不足时自动优化', 'gold', 2200);
    });
  }

  window.addEventListener('keydown', (e) => {
    const t = e.target as HTMLElement | null;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT')) return;
    if (e.repeat) return;
    const code = e.code;
    const guideOpen = guideContext !== null;
    if (guideOpen) {
      if (code === 'Escape' || code === 'KeyP' || code === 'Enter') { e.preventDefault(); closeGuide(); }
      return;
    }
    if (mode === 'playing') {
      if (code === 'Escape' || code === 'KeyP') { e.preventDefault(); pauseGame(); }
      return;
    }
    if (mode === 'paused') {
      if (code === 'Escape' && performance.now() < pauseGuardUntil) return;
      if (code === 'Escape' || code === 'KeyP' || code === 'Enter') { e.preventDefault(); resumeGame(); }
      return;
    }
    if (mode === 'title') {
      if (code === 'Enter' || code === 'NumpadEnter') { e.preventDefault(); startFromTitle(); }
      return;
    }
    if (mode === 'victory' || mode === 'defeat') {
      if (code === 'Enter' || code === 'KeyR') { e.preventDefault(); transitionToRetry(); }
    }
  });

  canvas.addEventListener('click', () => {
    if (mode === 'playing' && !isCoarse && !input.pointerLocked) { audio.init(); input.requestLock(); }
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && mode === 'playing') pauseGame();
  });
  window.addEventListener('blur', () => {
    if (mode === 'playing' && input.pointerLocked) input.exitLock();
  });
}

function setupTouchControls() {
  if (!isCoarse) return;
  document.body.classList.add('touch-device');
  const zone = $<HTMLDivElement>('joystick-zone');
  const knob = $<HTMLDivElement>('joystick-knob');
  const updateJoy = (e: PointerEvent) => {
    const r = zone.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    let dx = e.clientX - cx, dy = e.clientY - cy;
    const max = r.width * 0.34, len = Math.hypot(dx, dy);
    if (len > max) { dx = dx / len * max; dy = dy / len * max; }
    knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
    touchJoy.x = dx / max; touchJoy.z = -dy / max; touchJoy.active = true;
  };
  const endJoy = (e: PointerEvent) => {
    if (touchJoy.pointerId !== -1 && e.pointerId !== touchJoy.pointerId) return;
    touchJoy.x = 0; touchJoy.z = 0; touchJoy.active = false; touchJoy.pointerId = -1;
    knob.style.transform = 'translate(-50%, -50%)';
  };
  zone.addEventListener('pointerdown', (e) => {
    e.preventDefault(); touchJoy.pointerId = e.pointerId;
    try { zone.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    updateJoy(e);
  });
  zone.addEventListener('pointermove', (e) => { if (touchJoy.active && e.pointerId === touchJoy.pointerId) updateJoy(e); });
  zone.addEventListener('pointerup', endJoy); zone.addEventListener('pointercancel', endJoy); zone.addEventListener('lostpointercapture', endJoy);

  const press = (id: string, code: string) => {
    const el = $(id);
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault(); e.stopPropagation();
      try { el.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      input.triggerVirtual(code);
    });
  };
  press('tbtn-light', 'KeyJ'); press('tbtn-dodge', 'Space'); press('tbtn-potion', 'KeyE'); press('tbtn-lock', 'Tab');
  const heavy = $('tbtn-heavy');
  const heavyDown = (e: PointerEvent) => {
    e.preventDefault(); e.stopPropagation();
    try { heavy.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    input.setVirtual('KeyK', true);
  };
  const heavyUp = (e: PointerEvent) => { e.preventDefault(); input.setVirtual('KeyK', false); };
  heavy.addEventListener('pointerdown', heavyDown);
  heavy.addEventListener('pointerup', heavyUp);
  heavy.addEventListener('pointercancel', heavyUp);
  heavy.addEventListener('lostpointercapture', heavyUp);
}

// ============================================================================
// Boot
// ============================================================================
async function boot() {
  try {
    setLoad(0.01, '点燃引擎');
    initThree();
    await _nextFrame();
    audio = new AudioEngine();
    audio.setVolumes(settings.music, settings.sfx);
    audio.setMuted(settings.muted);
    await Promise.race([document.fonts.ready, _sleep(1200)]);
    world = new World(scene);
    await world.build(async (p, label) => { setLoad(p, label); await _nextFrame(); });
    effects = new Effects(scene);
    player = new Player(scene, world, effects, audio, playerCallbacks);
    boss = new Boss(scene, world, effects, audio, bossCallbacks);
    ui = new UI(world);
    input = new Input(canvas);
    ui.syncSettings(settings);
    ui.setTitleRecord(save);
    worldReady = true;
    applyQuality();
    await _nextFrame();
    resetHuntState(false);
    bindUi();
    setupTouchControls();
    input.onPointerLockLost = () => { if (mode === 'playing') pauseGame(); };
    updateTitleCamera(0);
    setLoad(1, '准备就绪');
    await _sleep(260);
    ui.showLoading(false);
    enterTitle();
    lastRaw = performance.now();
    exposeDebug();
    requestAnimationFrame(frame);
  } catch (err) {
    console.error('[VoxelHunt] boot failed', err);
    const label = document.getElementById('loading-label');
    if (label) label.textContent = '载入失败 · 请刷新页面，并确认浏览器已启用 WebGL 2';
    setLoad(0.14, '载入失败 · 请刷新页面，并确认浏览器已启用 WebGL 2');
  }
}

// Debug / QA surface. It is deliberately read-mostly and never exposes secrets.
function exposeDebug() {
  const api = {
    version: '1.0.0',
    get mode() { return mode; },
    state() {
      const atk = (boss as unknown as { attack: null | { kind: string; t: number; windup: number; active: number; recovery: number; hitDone: boolean } }).attack;
      return {
        mode, modeTime, quality: currentQuality, fps: Math.round(fpsSmoothed),
        area: currentArea, lockOn, pointerLocked: input.pointerLocked, hitstop,
        player: { hp: player.hp, maxHp: player.maxHp, stamina: player.stamina, state: player.state, potions: player.potions, x: player.pos.x, y: player.pos.y, z: player.pos.z, yaw: player.facingYaw },
        boss: { state: boss.state, hp: boss.hp, maxHp: boss.maxHp, hornHp: boss.hornHp, phase: boss.phase, engaged: boss.engaged, introTime: boss.introTime, deadTime: boss.deadTime, attack: boss.attackKind, x: boss.pos.x, z: boss.pos.z },
        attackDetail: atk ? { kind: atk.kind, t: Math.round(atk.t * 100) / 100, windup: atk.windup, active: atk.active, recovery: atk.recovery, hitDone: atk.hitDone } : null,
        cam: { yaw: cam.yaw, pitch: cam.pitch, dist: cam.dist }, stats: { ...stats },
        camPos: [Math.round(camera.position.x * 10) / 10, Math.round(camera.position.y * 10) / 10, Math.round(camera.position.z * 10) / 10],
        camClear: (() => {
          let nearest = { name: '', dist: 999 };
          for (const c of world.colliders) {
            const dd = Math.hypot(camera.position.x - c.x, camera.position.z - c.z) - c.r;
            if (dd < nearest.dist) nearest = { name: 'collider', dist: Math.round(dd * 10) / 10 };
          }
          const bd = Math.hypot(camera.position.x - boss.pos.x, camera.position.z - boss.pos.z);
          return { nearestCollider: nearest, bossDist: Math.round(bd * 10) / 10, playerDist: Math.round(camera.position.distanceTo(player.pos) * 10) / 10 };
        })(),
        instances: world.instanceCount, trees: world.treeCount, grass: world.grassCount,
        save: { ...save },
      };
    },
    start() { if (mode === 'title') { audio.init(); startFromTitle(); } },
    skipCinematic() {
      if (mode === 'cinematic') { beginPlaying(); return true; }
      if (mode === 'playing' && boss.state === 'intro') { boss.introTime = 2.2; return true; }
      return false;
    },
    gotoBoss() {
      if (mode !== 'playing') return false;
      lockOn = false; waves = [];
      boss.resetHunt(); resetPickups();
      const g = world.gate!;
      const x = g.x - g.dirX * 6.0, z = g.z - g.dirZ * 6.0;
      player.pos.set(x, world.getHeight(x, z), z);
      player.facingYaw = Math.atan2(g.dirX, g.dirZ);
      cam.yaw = Math.atan2(-g.dirX, -g.dirZ); cam.pitch = 0.2; cam.dist = 9.5;
      snapGameplayCamera();
      return true;
    },
    moveTo(x: number, z: number) {
      if (!['playing', 'title'].includes(mode)) return false;
      const y = world.getHeight(x, z); player.pos.set(x, y, z); player.root.position.copy(player.pos);
      snapGameplayCamera(); return true;
    },
    damageBoss(n: number) {
      if (!boss.canBeHit()) return null;
      const p = new THREE.Vector3(boss.pos.x + Math.sin(boss.facingYaw) * 3.0, boss.pos.y + 2, boss.pos.z + Math.cos(boss.facingYaw) * 3.0);
      return boss.takeDamage(n, p, { heavy: false, charged: false });
    },
    defeatBoss() {
      if (mode !== 'playing' || !boss.canBeHit()) return false;
      const p = new THREE.Vector3(boss.pos.x + Math.sin(boss.facingYaw) * 3, boss.pos.y + 2, boss.pos.z + Math.cos(boss.facingYaw) * 3);
      boss.takeDamage(boss.hp + 80, p, { heavy: true, charged: true });
      return true;
    },
    hurtPlayer(n: number) {
      if (mode !== 'playing') return false;
      return player.applyDamage(n, player.pos.x + 1, player.pos.z, 0);
    },
    setGod(on: boolean) { godMode = on; },
    freeze(on = true) { debugFrozen = on; return debugFrozen; },
    toggleLock() { if (mode === 'playing') toggleLockOn(); },
    hidePickups(hide = true) { for (const p of world.pickups) p.group.visible = !hide; },
    _dbg() { return { scene, camera, renderer, composer, bloomPass, boss, player, effects, world, audio }; },
    audioState() { return { ready: audio.ready, scene: audio.getScene(), muted: settings.muted, music: settings.music, sfx: settings.sfx }; },
    inspect(yaw = cam.yaw, dist = 4.4, pitch = 0.1, facingOffset = 0) {
      if (mode !== 'playing') return false;
      lockOn = false; cam.yaw = yaw; cam.pitch = pitch; cam.dist = dist; cam.lockManual = 0;
      player.facingYaw = yaw + Math.PI + facingOffset;
      player.root.rotation.y = player.facingYaw;
      snapGameplayCamera();
      return true;
    },
    setBloom(on: boolean) { bloomPass.enabled = on; },
    setQuality(q: 'auto' | 'high' | 'performance') { settings.quality = q; autoDowngraded = false; applyQuality(); persistSettings(); ui.syncSettings(settings); },
    setHud(show: boolean) { ui.setHudVisible(show); },
    setBossPhase(phase: 1 | 2 | 3) { if (mode === 'playing' && boss.state !== 'dead') { boss.hp = phase === 3 ? Math.max(1, boss.maxHp * 0.2) : Math.max(1, boss.maxHp * 0.5); boss.phase = phase; } },
    pick(sx: number, sy: number) {
      const ray = new THREE.Raycaster();
      ray.setFromCamera(new THREE.Vector2((sx / window.innerWidth) * 2 - 1, -(sy / window.innerHeight) * 2 + 1), camera);
      const hits = ray.intersectObjects(scene.children, true).slice(0, 6);
      return hits.map((h) => {
        const mesh = h.object as THREE.Mesh;
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        return {
          name: h.object.name, parent: h.object.parent?.name, type: h.object.type, dist: Math.round(h.distance * 10) / 10,
          mat: mats.map((m) => `${m?.name || m?.type}`).join(','), instance: h.instanceId ?? null,
          point: [Math.round(h.point.x * 10) / 10, Math.round(h.point.y * 10) / 10, Math.round(h.point.z * 10) / 10],
        };
      });
    },
    skipToGate() {
      if (mode !== 'playing') return false;
      const g = world.gate!;
      const x = g.x - g.dirX * 9, z = g.z - g.dirZ * 9;
      player.pos.set(x, world.getHeight(x, z), z); player.facingYaw = Math.atan2(g.dirX, g.dirZ);
      cam.yaw = Math.atan2(-g.dirX, -g.dirZ); cam.pitch = 0.2; cam.dist = 9.5;
      snapGameplayCamera(); return true;
    },
    startAtBossForTest() {
      if (mode !== 'playing') return false;
      (this as unknown as { gotoBoss(): boolean }).gotoBoss();
      return true;
    },
  };
  (window as unknown as { __voxelHunt: typeof api }).__voxelHunt = api;
}

void boot();
