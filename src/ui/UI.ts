import * as THREE from 'three';
import { formatTime, TAU } from '../core/Utils';
import { HALF_MAP, type World, type Pickup } from '../world/World';
import type { Player } from '../entities/Player';
import type { Boss } from '../entities/Boss';

const $id = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

export interface UiSettings {
  music: number; sfx: number; muted: boolean; sensitivity: number; quality: 'auto' | 'high' | 'performance';
}
export interface UiSave { bestTime: number | null; hunts: number; kills: number; }
export interface VictoryData {
  time: number; damage: number; maxHit: number; hornBreaks: number; potionsUsed: number; rank: string; bestTime: number; isNewRecord: boolean;
}
export interface DefeatData { phase: number; progress: number; time: number; }
interface FloatItem { el: HTMLDivElement; x: number; y: number; z: number; age: number; life: number; drift: number; phase: number; }
interface FloatingOpts { life?: number; drift?: number; }

export class UI {
  private world: World;
  private dmgLayer = $id<HTMLDivElement>('numbers-layer');
  private hud = $id<HTMLDivElement>('hud');
  private title = $id<HTMLElement>('title-screen');
  private loading = $id<HTMLElement>('loading-screen');
  private pause = $id<HTMLElement>('pause-screen');
  private guide = $id<HTMLElement>('guide-screen');
  private victory = $id<HTMLElement>('victory-screen');
  private defeat = $id<HTMLElement>('defeat-screen');
  private fade = $id<HTMLDivElement>('fade-overlay');
  private hurt = $id<HTMLDivElement>('hurt-vignette');
  private flashEl = $id<HTMLDivElement>('flash-overlay');
  private toastStack = $id<HTMLDivElement>('toast-stack');
  private areaBannerEl = $id<HTMLDivElement>('area-banner');
  private bossBannerEl = $id<HTMLDivElement>('boss-banner');
  private reticle = $id<HTMLDivElement>('lock-reticle');
  private reticleDist = $id<HTMLSpanElement>('reticle-dist');
  private marker = $id<HTMLDivElement>('hunt-marker');
  private markerDist = $id<HTMLSpanElement>('hunt-marker-dist');
  private markerLabel = document.querySelector<HTMLSpanElement>('#hunt-marker .marker-label')!;
  private cursorHint = $id<HTMLDivElement>('cursor-hint');
  private chargeHud = $id<HTMLDivElement>('charge-hud');
  private chargeFill = $id<HTMLDivElement>('charge-fill');
  private chargeLabel = $id<HTMLSpanElement>('charge-label');
  private chargeHint = $id<HTMLSpanElement>('charge-hint');
  private bossHud = $id<HTMLElement>('boss-hud');
  private bossFill = $id<HTMLDivElement>('boss-hp-fill');
  private bossLag = $id<HTMLDivElement>('boss-hp-lag');
  private bossHpText = $id<HTMLSpanElement>('boss-hp-text');
  private bossPhase = $id<HTMLSpanElement>('boss-phase-label');
  private bossWarning = $id<HTMLSpanElement>('boss-warning');
  private hornFill = $id<HTMLDivElement>('boss-horn-fill');
  private hornState = $id<HTMLSpanElement>('horn-state');
  private hpFill = $id<HTMLDivElement>('hp-fill');
  private hpLag = $id<HTMLDivElement>('hp-lag');
  private hpText = $id<HTMLSpanElement>('hp-text');
  private staminaFill = $id<HTMLDivElement>('stamina-fill');
  private potionCount = $id<HTMLElement>('potion-count');
  private potionPips = Array.from(document.querySelectorAll<HTMLElement>('.potion-pip'));
  private questStep = $id<HTMLParagraphElement>('quest-step');
  private questDistance = $id<HTMLSpanElement>('quest-distance');
  private questTitle = $id<HTMLHeadingElement>('quest-title');
  private areaName = $id<HTMLSpanElement>('area-name');
  private areaSub = $id<HTMLSpanElement>('area-sub');
  private huntTimer = $id<HTMLElement>('hunt-timer');
  private compass = $id<HTMLCanvasElement>('compass');
  private minimap = $id<HTMLCanvasElement>('minimap');
  private compassCtx: CanvasRenderingContext2D;
  private minimapCtx: CanvasRenderingContext2D;
  private floats: FloatItem[] = [];
  private numbersClock = 0;
  private audioBars: HTMLElement | null = null;
  private titleRecord = $id<HTMLDivElement>('title-record');
  private recordBest = $id<HTMLElement>('record-best');
  private recordKills = $id<HTMLElement>('record-kills');
  private pauseObjective = $id<HTMLElement>('pause-objective');
  private sensRange = $id<HTMLInputElement>('sens-range');
  private musicRange = $id<HTMLInputElement>('music-range');
  private sfxRange = $id<HTMLInputElement>('sfx-range');
  private sensVal = $id<HTMLOutputElement>('sens-val');
  private musicVal = $id<HTMLOutputElement>('music-val');
  private sfxVal = $id<HTMLOutputElement>('sfx-val');
  private qualityButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('.quality-btn'));
  private soundBtn = $id<HTMLButtonElement>('btn-sound');
  private soundLabel = $id<HTMLElement>('sound-label');
  private lastBossPct = -1;
  private lastCrit = false;
  private bannerTimer = 0;
  private bossBannerTimer = 0;

  constructor(world: World) {
    this.world = world;
    this.compassCtx = this.compass.getContext('2d')!;
    this.minimapCtx = this.minimap.getContext('2d')!;
    this.audioBars = document.querySelector('.sound-bars');
    this.setQualityButtons('auto');
  }

  // ---- screens -----------------------------------------------------------
  showLoading(show: boolean) { this.loading.classList.toggle('hidden', !show); }
  setLoading(p: number, label?: string) {
    const pct = Math.round(Math.max(0, Math.min(1, p)) * 100);
    const fill = $id<HTMLDivElement>('loading-fill');
    fill.style.width = `${pct}%`;
    $id<HTMLSpanElement>('loading-percent').textContent = `${pct}%`;
    if (label) $id<HTMLSpanElement>('loading-label').textContent = label;
  }
  showTitle(show: boolean) { this.title.classList.toggle('hidden', !show); }
  showPause(show: boolean) { this.pause.classList.toggle('hidden', !show); }
  showGuide(show: boolean) { this.guide.classList.toggle('hidden', !show); }
  showVictoryScreen(show: boolean) { this.victory.classList.toggle('hidden', !show); }
  showDefeatScreen(show: boolean) { this.defeat.classList.toggle('hidden', !show); }
  hideAllScreens() {
    this.showTitle(false); this.showPause(false); this.showGuide(false); this.showVictoryScreen(false); this.showDefeatScreen(false);
  }
  setHudVisible(show: boolean) {
    this.hud.classList.toggle('is-hidden', !show);
    this.hud.setAttribute('aria-hidden', show ? 'false' : 'true');
  }
  setFade(active: boolean) { this.fade.classList.toggle('active', active); }
  clearTransient() {
    this.dmgLayer.replaceChildren();
    this.floats = [];
    this.toastStack.replaceChildren();
    this.areaBannerEl.classList.remove('show');
    this.bossBannerEl.classList.remove('show');
    this.setCharge(false);
    this.setLockVisible(false);
    this.setHuntMarker(false);
  }

  setTitleRecord(save: UiSave) {
    if (save.bestTime !== null && save.kills > 0) {
      this.titleRecord.classList.remove('hidden');
      this.recordBest.textContent = formatTime(save.bestTime);
      this.recordKills.textContent = String(save.kills);
    } else {
      this.titleRecord.classList.add('hidden');
    }
  }

  // ---- HUD text / bars ---------------------------------------------------
  updatePlayerHud(player: Player) {
    const hpRatio = Math.max(0, Math.min(1, player.hp / player.maxHp));
    const stRatio = Math.max(0, Math.min(1, player.stamina / player.maxStamina));
    this.hpFill.style.width = `${hpRatio * 100}%`;
    this.hpLag.style.width = `${hpRatio * 100}%`;
    this.hpText.textContent = String(Math.ceil(player.hp));
    this.staminaFill.style.width = `${stRatio * 100}%`;
    this.potionCount.textContent = String(player.potions);
    for (let i = 0; i < this.potionPips.length; i++) this.potionPips[i].classList.toggle('used', i >= player.potions);
    const critical = hpRatio <= 0.3 && player.state !== 'dead' && player.state !== 'victory';
    if (critical !== this.lastCrit) {
      this.lastCrit = critical;
      this.hurt.classList.toggle('critical', critical);
    }
  }
  setHuntTimer(time: number) { this.huntTimer.textContent = formatTime(time); }
  updateQuest(step: string, distance: string, title?: string) {
    if (this.questStep.textContent !== step) this.questStep.textContent = step;
    if (this.questDistance.textContent !== distance) this.questDistance.textContent = distance;
    if (title && this.questTitle.textContent !== title) { this.questTitle.textContent = title; this.pauseObjective.textContent = title; }
  }
  updateArea(name: string, sub: string) {
    this.areaName.textContent = name; this.areaSub.textContent = sub;
  }
  updateBossHud(boss: Boss) {
    const visible = boss.engaged && boss.state !== 'dead';
    document.body.classList.toggle('boss-active', visible);
    this.bossHud.classList.toggle('is-hidden', !visible);
    const arrows = document.querySelectorAll<HTMLElement>('.boss-hud, .boss-hud *');
    void arrows;
    if (!visible) { this.lastBossPct = -1; return; }
    const pct = Math.max(0, boss.hp / boss.maxHp);
    const rounded = Math.round(pct * 100);
    this.bossFill.style.width = `${pct * 100}%`;
    this.bossLag.style.width = `${pct * 100}%`;
    if (rounded !== this.lastBossPct) { this.lastBossPct = rounded; this.bossHpText.textContent = String(rounded); }
    const hornPct = Math.max(0, boss.hornHp / boss.hornMax);
    this.hornFill.style.width = `${hornPct * 100}%`;
    this.hornState.textContent = boss.hornBroken ? '已崩裂' : hornPct < 0.45 ? '龟裂' : '完好';
    this.hornState.classList.toggle('broken', boss.hornBroken);
    let phaseLabel = '熔核初醒';
    if (boss.phase === 2) phaseLabel = '熔核觉醒';
    if (boss.phase === 3) phaseLabel = '狂怒 · 熔核过载';
    if (boss.state === 'stagger') phaseLabel = '失衡';
    if (boss.state === 'intro') phaseLabel = '王庭之主';
    this.bossPhase.textContent = phaseLabel;
    const warnings: Record<string, string> = {
      slam: '撼地重击', charge: '蓄力冲撞', breath: '烬火吐息', tail: '回旋尾扫',
    };
    let warning = '';
    if (boss.state === 'attack' && boss.attackKind) warning = `▲ ${warnings[boss.attackKind]}`;
    else if (boss.state === 'enrage') warning = '▲ 熔核过载';
    else if (boss.state === 'stagger') warning = '◆ 失衡 · 全力进攻';
    else if (boss.state === 'intro') warning = '◆ 苍岭霸主';
    else if (boss.phase === 3) warning = '狂怒';
    if (this.bossWarning.textContent !== warning) this.bossWarning.textContent = warning;
  }

  setCharge(show: boolean, power = 0) {
    this.chargeHud.classList.toggle('is-hidden', !show);
    this.chargeHud.setAttribute('aria-hidden', show ? 'false' : 'true');
    if (!show) return;
    const pct = Math.round(power * 100);
    this.chargeFill.style.width = `${pct}%`;
    const max = power >= 0.68;
    this.chargeHud.classList.toggle('is-max', max);
    this.chargeLabel.textContent = max ? '破空斩 · 已就绪' : '重斩蓄力';
    this.chargeHint.textContent = max ? '松开 · 释放破空斩' : '按住 K / 右键蓄力';
  }

  setLockVisible(show: boolean) { this.reticle.classList.toggle('is-hidden', !show); }
  setReticle(x: number, y: number, distance: number) {
    this.reticle.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    this.reticleDist.textContent = `锁定 · ${Math.round(distance)} m`;
  }
  setHuntMarker(show: boolean) { this.marker.classList.toggle('is-hidden', !show); }
  setMarkerLabel(text: string) { if (this.markerLabel.textContent !== text) this.markerLabel.textContent = text; }
  setMarker(x: number, y: number, distance: number) {
    this.marker.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
    this.markerDist.textContent = `${Math.round(distance)} m`;
  }
  setCursorHint(show: boolean) { this.cursorHint.classList.toggle('is-hidden', !show); }

  // ---- feedback ----------------------------------------------------------
  spawnNumber(worldPos: THREE.Vector3, value: string | number, kind: string, tag = '', opts: FloatingOpts = {}) {
    const el = document.createElement('div');
    el.className = `dmg ${kind}`;
    const span = document.createElement('span'); span.textContent = String(value); el.appendChild(span);
    if (tag) { const small = document.createElement('small'); small.textContent = tag; el.appendChild(small); }
    this.dmgLayer.appendChild(el);
    const life = opts.life ?? (kind === 'info' ? 1.5 : kind === 'heal' ? 1.25 : 0.95);
    this.floats.push({ el, x: worldPos.x, y: worldPos.y, z: worldPos.z, age: 0, life, drift: opts.drift ?? (Math.random() * 36 - 18), phase: Math.random() * TAU });
    if (this.floats.length > 48) {
      const old = this.floats.shift();
      if (old) old.el.remove();
    }
  }
  floatText(worldPos: THREE.Vector3, text: string, kind = 'info', opts: FloatingOpts = {}) {
    this.spawnNumber(worldPos, text, kind, '', opts);
  }
  updateNumbers(dt: number, camera: THREE.Camera, viewW: number, viewH: number) {
    const v = _v;
    for (let i = this.floats.length - 1; i >= 0; i--) {
      const f = this.floats[i];
      f.age += dt;
      if (f.age >= f.life) { f.el.remove(); this.floats.splice(i, 1); continue; }
      v.set(f.x, f.y, f.z).project(camera);
      const behind = v.z < -1 || v.z > 1;
      if (behind) { f.el.style.display = 'none'; continue; }
      f.el.style.display = '';
      const sx = (v.x * 0.5 + 0.5) * viewW;
      const sy = (-v.y * 0.5 + 0.5) * viewH;
      const u = f.age / f.life;
      const pop = 0.55 + 0.45 * Math.min(1, f.age / 0.1) + Math.max(0, 0.13 - f.age) * 1.2;
      const dx = f.drift * Math.min(1, f.age / 0.35) + Math.sin(f.age * 5 + f.phase) * 4;
      const dy = -66 * u - 6;
      const fade = u < 0.7 ? 1 : 1 - (u - 0.7) / 0.3;
      f.el.style.opacity = String(Math.max(0, fade));
      f.el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%) translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(${pop.toFixed(3)})`;
    }
  }
  hitVignette() {
    this.hurt.classList.add('hit');
    window.setTimeout(() => this.hurt.classList.remove('hit'), 130);
  }
  flashScreen() {
    this.flashEl.classList.add('on');
    window.setTimeout(() => this.flashEl.classList.remove('on'), 70);
  }
  toast(text: string, sub = '', tone: 'gold' | 'ember' | 'jade' = 'gold', duration = 3200) {
    while (this.toastStack.children.length >= 4) this.toastStack.firstElementChild?.remove();
    const el = document.createElement('div');
    el.className = `toast ${tone}`;
    const main = document.createElement('span'); main.textContent = text; el.appendChild(main);
    if (sub) { const small = document.createElement('small'); small.textContent = sub; el.appendChild(small); }
    this.toastStack.appendChild(el);
    window.setTimeout(() => {
      el.classList.add('out');
      window.setTimeout(() => el.remove(), 360);
    }, duration);
  }
  areaBanner(title: string, sub: string, kicker = 'NOW ENTERING') {
    const el = this.areaBannerEl;
    (el.querySelector('.area-banner-kicker') as HTMLElement).textContent = kicker;
    (el.querySelector('.area-banner-title') as HTMLElement).textContent = title;
    (el.querySelector('.area-banner-sub') as HTMLElement).textContent = sub;
    el.classList.remove('show');
    void el.offsetWidth;
    el.classList.add('show');
    window.clearTimeout(this.bannerTimer);
    this.bannerTimer = window.setTimeout(() => el.classList.remove('show'), 3800);
  }
  bossBanner(kicker: string, title: string, sub: string, tone: 'default' | 'ember' = 'default') {
    const el = this.bossBannerEl;
    (el.querySelector('.boss-banner-kicker') as HTMLElement).textContent = kicker;
    (el.querySelector('.boss-banner-title') as HTMLElement).textContent = title;
    (el.querySelector('.boss-banner-sub') as HTMLElement).textContent = sub;
    el.classList.toggle('ember', tone === 'ember');
    el.classList.remove('show');
    void el.offsetWidth;
    el.classList.add('show');
    window.clearTimeout(this.bossBannerTimer);
    this.bossBannerTimer = window.setTimeout(() => el.classList.remove('show'), 3100);
  }

  // ---- compass & minimap -------------------------------------------------
  updateCompass(cameraYaw: number, markers: { x: number; z: number; color: string }[], playerPos: THREE.Vector3) {
    const ctx = this.compassCtx;
    const W = this.compass.width, H = this.compass.height;
    ctx.clearRect(0, 0, W, H);
    const cx = W / 2;
    const heading = -cameraYaw; // radians clockwise from north (-Z)
    const pxPerRad = W / 2 / (Math.PI * 0.4); // show about ±72°
    const half = W / 2 - 46;
    const grad = ctx.createLinearGradient(0, 0, W, 0);
    grad.addColorStop(0, 'rgba(240,225,200,0)');
    grad.addColorStop(0.16, 'rgba(240,225,200,0.75)');
    grad.addColorStop(0.84, 'rgba(240,225,200,0.75)');
    grad.addColorStop(1, 'rgba(240,225,200,0)');
    ctx.strokeStyle = grad;
    ctx.fillStyle = grad;
    ctx.lineWidth = 2;
    // baseline ticks
    const startDeg = Math.floor(((heading - 1.5) * 180 / Math.PI) / 5) * 5;
    const endDeg = Math.ceil(((heading + 1.5) * 180 / Math.PI) / 5) * 5;
    const names: Record<number, string> = { 0: 'N', 45: 'NE', 90: 'E', 135: 'SE', 180: 'S', 225: 'SW', 270: 'W', 315: 'NW' };
    for (let d = startDeg; d <= endDeg; d += 5) {
      const dn = ((d % 360) + 360) % 360;
      const delta = ((d * Math.PI / 180 - heading + Math.PI * 3) % TAU) - Math.PI;
      const x = cx + delta * pxPerRad;
      if (Math.abs(x - cx) > half + 6) continue;
      const edgeFade = 1 - Math.max(0, (Math.abs(x - cx) - half * 0.72) / (half * 0.28));
      ctx.globalAlpha = Math.max(0, edgeFade);
      const major = dn % 45 === 0;
      const mid = dn % 15 === 0;
      ctx.lineWidth = major ? 2.4 : mid ? 1.6 : 1.2;
      ctx.beginPath(); ctx.moveTo(x, major ? 29 : mid ? 34 : 38); ctx.lineTo(x, major ? 42 : 41); ctx.stroke();
      if (major) {
        const label = names[dn] || '';
        ctx.font = `${label.length === 1 ? '700 26px "Cinzel", serif' : '600 14px "Oxanium", sans-serif'}`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillStyle = label === 'N' ? '#ffe2b0' : 'rgba(238,224,200,0.82)';
        ctx.fillText(label, x, label.length === 1 ? 17 : 20);
      } else if (mid) {
        ctx.font = '500 11px "Oxanium", sans-serif';
        ctx.fillStyle = 'rgba(230,210,180,0.42)';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(String(dn), x, 16);
      }
    }
    ctx.globalAlpha = 1;
    // markers
    for (const m of markers) {
      const dx = m.x - playerPos.x, dz = m.z - playerPos.z;
      const bearing = Math.atan2(dx, -dz);
      let delta = ((bearing - heading + Math.PI * 3) % TAU) - Math.PI;
      const clamped = Math.max(-1.26, Math.min(1.26, delta));
      const x = cx + clamped * pxPerRad;
      const y = 58;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = m.color;
      ctx.shadowColor = m.color; ctx.shadowBlur = 14;
      ctx.fillRect(-7, -7, 14, 14);
      ctx.shadowBlur = 0;
      ctx.strokeStyle = 'rgba(20,16,12,0.75)'; ctx.lineWidth = 2; ctx.strokeRect(-7, -7, 14, 14);
      ctx.restore();
      if (Math.abs(delta) > 1.26) {
        ctx.fillStyle = m.color;
        ctx.beginPath();
        const dir = Math.sign(delta);
        ctx.moveTo(x + dir * 14, y); ctx.lineTo(x + dir * 7, y - 6); ctx.lineTo(x + dir * 7, y + 6); ctx.closePath(); ctx.fill();
      }
    }
    // centre caret
    ctx.fillStyle = '#f5d79c';
    ctx.beginPath(); ctx.moveTo(cx, 3); ctx.lineTo(cx - 6, 12); ctx.lineTo(cx + 6, 12); ctx.closePath(); ctx.fill();
  }

  updateMinimap(player: Player, cameraYaw: number, bossAlive: boolean, lockOn: boolean) {
    const ctx = this.minimapCtx;
    const S = this.minimap.width;
    const R = S / 2;
    const mapX = (x: number) => ((x / HALF_MAP) * 0.5 + 0.5) * S;
    const mapY = (z: number) => ((z / HALF_MAP) * 0.5 + 0.5) * S;
    ctx.clearRect(0, 0, S, S);
    ctx.save();
    ctx.beginPath(); ctx.arc(R, R, R - 2, 0, TAU); ctx.clip();
    ctx.drawImage(this.world.minimapBase, 0, 0, S, S);
    // warm tint + vignette to match the UI
    const vg = ctx.createRadialGradient(R, R, R * 0.48, R, R, R);
    vg.addColorStop(0, 'rgba(7,10,11,0)'); vg.addColorStop(1, 'rgba(4,8,9,0.72)');
    ctx.fillStyle = vg; ctx.fillRect(0, 0, S, S);
    // view cone
    const pX = mapX(player.pos.x), pY = mapY(player.pos.z);
    ctx.save();
    ctx.translate(pX, pY);
    ctx.rotate(-cameraYaw);
    const cg = ctx.createRadialGradient(0, 0, 0, 0, 0, 115);
    cg.addColorStop(0, 'rgba(255,231,190,0.24)'); cg.addColorStop(1, 'rgba(255,231,190,0)');
    ctx.fillStyle = cg;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 115, -Math.PI / 2 - 0.62, -Math.PI / 2 + 0.62); ctx.closePath(); ctx.fill();
    ctx.restore();
    // path highlight (drawn over the base map to stay legible at small size)
    ctx.strokeStyle = 'rgba(250,218,158,0.38)'; ctx.lineWidth = 1.4; ctx.setLineDash([4, 5]);
    ctx.beginPath();
    for (let i = 0; i < this.world.path.length; i += 5) {
      const s = this.world.path[i];
      if (i === 0) ctx.moveTo(mapX(s.x), mapY(s.z)); else ctx.lineTo(mapX(s.x), mapY(s.z));
    }
    ctx.stroke(); ctx.setLineDash([]);
    // camp
    ctx.fillStyle = '#e7c58e';
    ctx.fillRect(mapX(this.world.camp.x) - 4, mapY(this.world.camp.z) - 4, 8, 8);
    ctx.strokeStyle = 'rgba(22,16,10,0.8)'; ctx.lineWidth = 1.5; ctx.strokeRect(mapX(this.world.camp.x) - 4, mapY(this.world.camp.z) - 4, 8, 8);
    // pickups
    for (const p of this.world.pickups) {
      if (p.collected) continue;
      ctx.save(); ctx.translate(mapX(p.group.position.x), mapY(p.group.position.z)); ctx.rotate(Math.PI / 4);
      ctx.fillStyle = '#ffad58'; ctx.fillRect(-2.6, -2.6, 5.2, 5.2); ctx.restore();
    }
    // boss marker
    if (bossAlive) {
      const bx = mapX(this.bossPos.x), by = mapY(this.bossPos.z);
      const pulse = 7 + Math.sin(this.numbersClock * 3.2) * 2;
      ctx.strokeStyle = lockOn ? 'rgba(255,203,128,0.9)' : 'rgba(255,128,64,0.55)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(bx, by, pulse + 3, 0, TAU); ctx.stroke();
      ctx.save(); ctx.translate(bx, by); ctx.rotate(Math.PI / 4);
      ctx.fillStyle = lockOn ? '#ffd18a' : '#ff8a46'; ctx.shadowColor = '#ff7a3a'; ctx.shadowBlur = 12;
      ctx.fillRect(-6, -6, 12, 12); ctx.shadowBlur = 0;
      ctx.strokeStyle = 'rgba(25,13,8,0.8)'; ctx.lineWidth = 2; ctx.strokeRect(-6, -6, 12, 12);
      ctx.restore();
    }
    // player arrow
    const fa = Math.atan2(Math.sin(player.facingYaw), -Math.cos(player.facingYaw));
    ctx.save(); ctx.translate(pX, pY); ctx.rotate(fa);
    ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 6;
    ctx.fillStyle = '#f9edd5';
    ctx.beginPath(); ctx.moveTo(0, -11); ctx.lineTo(7, 8); ctx.lineTo(0, 4.5); ctx.lineTo(-7, 8); ctx.closePath(); ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = 'rgba(20,18,14,0.8)'; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.restore();
    ctx.restore();
  }
  setBossPos(pos: THREE.Vector3) { this.bossPos.copy(pos); }
  private bossPos = new THREE.Vector3();

  // ---- results -----------------------------------------------------------
  showVictory(data: VictoryData) {
    $id<HTMLElement>('victory-time').textContent = formatTime(data.time);
    $id<HTMLElement>('victory-damage').textContent = String(data.damage);
    $id<HTMLElement>('victory-maxhit').textContent = String(data.maxHit);
    $id<HTMLElement>('victory-horn').textContent = `${data.hornBreaks} / 2`;
    $id<HTMLElement>('victory-potions').textContent = String(data.potionsUsed);
    $id<HTMLElement>('victory-rank').textContent = data.rank;
    $id<HTMLElement>('victory-best').textContent = data.isNewRecord ? `新纪录 · 最佳用时 ${formatTime(data.bestTime)}` : `最佳用时 ${formatTime(data.bestTime)}`;
    this.showVictoryScreen(true);
  }
  showDefeat(data: DefeatData) {
    const phaseNames = ['', '一', '二', '三'];
    $id<HTMLElement>('defeat-phase').textContent = phaseNames[Math.max(1, Math.min(3, data.phase))] || String(data.phase);
    $id<HTMLElement>('defeat-progress').textContent = `${Math.round(data.progress * 100)}%`;
    this.showDefeatScreen(true);
  }

  // ---- settings ----------------------------------------------------------
  syncSettings(s: UiSettings) {
    this.sensRange.value = String(s.sensitivity);
    this.musicRange.value = String(s.music);
    this.sfxRange.value = String(s.sfx);
    this.sensVal.textContent = s.sensitivity.toFixed(1);
    this.musicVal.textContent = `${Math.round(s.music * 100)}%`;
    this.sfxVal.textContent = `${Math.round(s.sfx * 100)}%`;
    for (const el of [this.sensRange, this.musicRange, this.sfxRange]) this.paintRange(el);
    this.setQualityButtons(s.quality);
    this.soundLabel.textContent = s.muted ? '音效 关' : '音效 开';
    this.soundBtn.classList.toggle('is-muted', s.muted);
  }
  paintRange(el: HTMLInputElement) {
    const min = Number(el.min), max = Number(el.max), val = Number(el.value);
    const p = max === min ? 0 : ((val - min) / (max - min)) * 100;
    el.style.setProperty('--range-p', `${p}%`);
  }
  setQualityButtons(q: string) {
    for (const b of this.qualityButtons) b.classList.toggle('is-active', b.dataset.quality === q);
  }
  setSoundState(muted: boolean) {
    this.soundLabel.textContent = muted ? '音效 关' : '音效 开';
    this.soundBtn.classList.toggle('is-muted', muted);
    this.syncSettingsValues();
  }
  syncSettingsValues() {
    // kept for callers that only toggled mute; button label already updated by setSoundState
  }
  refreshQuality() { this.setQualityButtons('auto'); }
  get ranges() { return { sens: this.sensRange, music: this.musicRange, sfx: this.sfxRange }; }
  get rangeValues() { return { sens: this.sensVal, music: this.musicVal, sfx: this.sfxVal }; }
  get qualityEls() { return this.qualityButtons; }
  get soundElements() { return { button: this.soundBtn, label: this.soundLabel }; }
}

const _v = new THREE.Vector3();
