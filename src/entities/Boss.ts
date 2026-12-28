import * as THREE from 'three';
import { clamp, clamp01, damp, dampAngle, easeInOutQuad, easeOutCubic, lerp, RNG, smoothstep, TAU } from '../core/Utils';
import type { World } from '../world/World';
import type { Effects, TelegraphHandle } from '../effects/Effects';
import type { AudioEngine } from '../core/Audio';
import type { Player } from './Player';

export type BossState = 'dormant' | 'intro' | 'chase' | 'attack' | 'stagger' | 'enrage' | 'return' | 'dead';
export type BossAttackKind = 'slam' | 'charge' | 'breath' | 'tail';

export interface BossHitResult {
  damage: number;
  zone: 'head' | 'body' | 'tail';
  crit: boolean;
  killed: boolean;
  hornBroken: boolean;
  hitPoint: THREE.Vector3;
  heavy: boolean;
}

export interface BossCallbacks {
  onEngage(): void;
  onDisengage(): void;
  onPhase(phase: number): void;
  onHornBreak(): void;
  onStagger(): void;
  onDeathStart(): void;
  onDeath(): void;
  onHitPlayer(damage: number, sourceX: number, sourceZ: number, knock: number): void;
  onShake(strength: number): void;
  onBossHit(result: BossHitResult): void;
}

interface BossAttack {
  kind: BossAttackKind;
  t: number;
  windup: number;
  active: number;
  recovery: number;
  total: number;
  targetX: number;
  targetZ: number;
  yaw: number;
  radius: number;
  length: number;
  halfAngle: number;
  indicator: TelegraphHandle | null;
  hitDone: boolean;
  chargeHit: boolean;
  chargeDist: number;
  endX: number;
  endZ: number;
  dustTimer: number;
  tickTimer: number;
  fireTimer: number;
  soundCue: boolean;
  tailDir: number;
  started: boolean;
}

interface Hazard {
  x: number; z: number; radius: number; delay: number; timer: number;
  exploded: boolean; indicator: TelegraphHandle | null; delayDone: boolean;
}

interface LegRig {
  g: THREE.Group;
  lower: THREE.Group;
  paw: THREE.Group;
  offset: number;
  front: boolean;
  side: number;
}

const BOX = new THREE.BoxGeometry(1, 1, 1);

export class Boss {
  readonly root = new THREE.Group();
  readonly pos = new THREE.Vector3();
  readonly home: THREE.Vector3;
  readonly bodyG = new THREE.Group();
  readonly aimPoint = new THREE.Vector3();
  private rig = new THREE.Group();
  private neckG = new THREE.Group();
  private headG = new THREE.Group();
  private jawG = new THREE.Group();
  private tailBaseG = new THREE.Group();
  private tailSegs: THREE.Group[] = [];
  private hornL = new THREE.Group();
  private hornR = new THREE.Group();
  private legs: LegRig[] = [];
  private eyeMat!: THREE.MeshStandardMaterial;
  private moltenMat!: THREE.MeshStandardMaterial;
  private maneMat!: THREE.MeshStandardMaterial;
  private hornMat!: THREE.MeshStandardMaterial;
  private hornTipMat!: THREE.MeshStandardMaterial;
  private ivoryMat!: THREE.MeshStandardMaterial;
  private flashMats: THREE.MeshStandardMaterial[] = [];
  private flashState = false;
  private coreLight!: THREE.PointLight;
  private rng = new RNG('emberhorn-beast-666');
  private world: World; private effects: Effects; private audio: AudioEngine; private callbacks: BossCallbacks;

  maxHp = 1400; hp = 1400;
  hornMax = 200; hornHp = 200;
  phase: 1 | 2 | 3 = 1;
  state: BossState = 'dormant';
  facingYaw = 0.65;
  engaged = false;
  attackKind: BossAttackKind | null = null;
  introTime = 0;
  deadTime = 0;
  hornBroken = false;
  hitFlash = 0;
  hitRecoil = 0;
  private attack: BossAttack | null = null;
  private hazards: Hazard[] = [];
  private deathReported = false;
  private enrageTime = 0;
  private staggerTimer = 0;
  private decisionTimer = 0.6;
  private chargeCd = 0;
  private breathCd = 0;
  private leavingTimer = 0;
  private walkPhase = 0;
  private speed = 0;
  private anim = { bodyY: 0, pitch: 0, roll: 0, neckX: 0.08, headX: 0, jaw: 0.06, frontLift: 0, legAmp: 0, lowerBend: 0 };
  private tailSweep = 0;
  private roamAngle = 0;

  constructor(scene: THREE.Scene, world: World, effects: Effects, audio: AudioEngine, callbacks: BossCallbacks) {
    this.world = world; this.effects = effects; this.audio = audio; this.callbacks = callbacks;
    this.home = world.bossSpawn.clone();
    this.root.name = 'emberhorn';
    this.root.add(this.bodyG);
    scene.add(this.root);
    this.buildModel();
    this.resetHunt();
  }

  // -------------------------------------------------------------------------
  // Model: a basalt-armoured, magma-veined colossus built entirely from blocks
  // -------------------------------------------------------------------------
  private buildModel() {
    const basalt = new THREE.MeshStandardMaterial({ color: 0x24262e, roughness: 0.62, metalness: 0.28 });
    const plate = new THREE.MeshStandardMaterial({ color: 0x4e4d55, roughness: 0.58, metalness: 0.42 });
    const obsidian = new THREE.MeshStandardMaterial({ color: 0x12151c, roughness: 0.34, metalness: 0.4 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x181b22, roughness: 0.7, metalness: 0.2 });
    this.flashMats = [basalt, plate, obsidian, dark];
    this.moltenMat = new THREE.MeshStandardMaterial({ color: 0x2a110a, emissive: 0xff4b12, emissiveIntensity: 2.9, roughness: 0.42, metalness: 0.08 });
    this.eyeMat = new THREE.MeshStandardMaterial({ color: 0x3a1c08, emissive: 0xffa63b, emissiveIntensity: 4.6, roughness: 0.25, metalness: 0.1 });
    this.maneMat = new THREE.MeshStandardMaterial({ color: 0x381410, emissive: 0x4b1004, emissiveIntensity: 0.7, roughness: 0.82 });
    this.hornMat = new THREE.MeshStandardMaterial({ color: 0x9c8a72, roughness: 0.62, metalness: 0.14 });
    this.hornTipMat = new THREE.MeshStandardMaterial({ color: 0xcdbb98, roughness: 0.55, metalness: 0.08 });
    this.ivoryMat = new THREE.MeshStandardMaterial({ color: 0xd9cfb8, roughness: 0.52, metalness: 0.04 });
    const moltenMat = this.moltenMat;
    const eyeMat = this.eyeMat;
    const hornTipMat = this.hornTipMat;

    const bx = (parent: THREE.Object3D, mat: THREE.Material, w: number, h: number, d: number, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0) => {
      const m = new THREE.Mesh(BOX, mat);
      m.scale.set(w, h, d); m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
      m.castShadow = true; m.receiveShadow = true;
      parent.add(m);
      return m;
    };
    const g = this.bodyG;

    // torso masses
    bx(g, basalt, 3.35, 2.8, 4.7, 0, 3.55, 0);
    bx(g, basalt, 4.15, 2.6, 2.45, 0, 3.85, 1.5);
    bx(g, basalt, 3.75, 2.62, 2.5, 0, 3.25, -1.95);
    bx(g, dark, 2.6, 1.1, 3.9, 0, 2.28, -0.15);
    bx(g, obsidian, 2.65, 2.45, 1.2, 0, 3.38, 2.55);                       // chest
    bx(g, plate, 3.25, 0.42, 1.4, 0, 5.0, 1.35);                          // back plates
    bx(g, plate, 2.75, 0.4, 1.25, 0, 4.95, -0.05);
    bx(g, plate, 2.9, 0.42, 1.35, 0, 4.82, -1.55);
    bx(g, plate, 2.5, 0.36, 0.9, 0, 4.42, 2.35, -0.25, 0, 0);
    // shoulder armour
    for (const s of [-1, 1]) {
      bx(g, plate, 0.78, 2.45, 2.65, s * 1.95, 4.15, 1.5, 0, 0, s * 0.08);
      bx(g, plate, 0.56, 1.3, 2.2, s * 2.18, 4.45, 1.5, 0, 0, s * 0.14);
      bx(g, obsidian, 0.7, 1.9, 2.0, s * 1.72, 3.0, -2.15);                // hip guards
      bx(g, plate, 0.3, 2.2, 1.5, s * 2.0, 3.65, 1.45, 0, 0, s * 0.12);
      bx(g, obsidian, 0.72, 2.1, 0.95, s * 1.82, 3.85, -0.25);
      // shoulder spikes
      bx(g, obsidian, 0.66, 1.55, 0.74, s * 2.3, 5.52, 1.65, -0.25, 0, s * 0.5);
      bx(g, obsidian, 0.44, 1.25, 0.5, s * 2.62, 6.08, 1.45, -0.42, 0, s * 0.35);
      bx(g, moltenMat, 0.18, 0.62, 0.2, s * 2.78, 6.65, 1.35, -0.42, 0, s * 0.35);
      // magma seams along the flanks
      bx(g, moltenMat, 0.09, 1.7, 0.2, s * 1.7, 3.65, 0.85);
      bx(g, moltenMat, 0.09, 1.25, 0.17, s * 1.7, 3.2, -0.35, 0, 0, s * 0.22);
      bx(g, moltenMat, 0.09, 1.1, 0.17, s * 1.92, 3.35, -1.35, 0, 0, -s * 0.22);
      bx(g, moltenMat, 0.1, 1.55, 0.18, s * 1.35, 4.4, -2.1);
      bx(g, moltenMat, 0.1, 1.2, 0.18, s * 1.35, 4.5, 0.45, 0.15, 0, 0);
      // ribs/plates on the sides
      bx(g, plate, 0.3, 1.1, 0.8, s * 1.86, 4.6, 0.05, 0.2, 0, s * 0.1);
      bx(g, plate, 0.3, 0.85, 0.7, s * 1.78, 4.25, -1.1, -0.2, 0, s * 0.1);
    }
    // glowing chest core
    bx(g, moltenMat, 0.55, 1.4, 0.12, 0, 3.32, 3.14);
    bx(g, moltenMat, 0.22, 0.95, 0.12, -0.52, 3.18, 3.14);
    bx(g, moltenMat, 0.22, 0.95, 0.12, 0.52, 3.18, 3.14);
    bx(g, plate, 0.24, 0.95, 0.17, 0, 3.42, 3.2);
    bx(g, obsidian, 1.95, 0.46, 0.3, 0, 4.58, 3.02);
    bx(g, obsidian, 2.2, 0.42, 0.3, 0, 2.1, 2.98);
    // spine fins
    for (let i = 0; i < 6; i++) {
      const z = 2.2 - i * 0.95;
      const h = 0.95 + Math.sin((i / 5) * Math.PI) * 0.7;
      bx(g, basalt, 0.48, h, 0.75, 0, 5.35 + h * 0.3, z, 0.22, 0, (i % 2 ? 0.12 : -0.1));
      bx(g, moltenMat, 0.2, h * 0.32, 0.22, 0, 5.63 + h * 0.64, z + 0.08, 0.22, 0, 0);
    }
    this.coreLight = new THREE.PointLight(0xff5a22, 48, 26, 2);
    this.coreLight.position.set(0, 3.9, 3.2);
    g.add(this.coreLight);

    // ---- neck & head -----------------------------------------------------
    this.neckG.position.set(0, 4.05, 2.3);
    g.add(this.neckG);
    bx(this.neckG, basalt, 2.35, 2.05, 1.95, 0, 0.55, 0.58);
    bx(this.neckG, plate, 2.62, 0.34, 1.95, 0, 1.22, 0.82);
    bx(this.neckG, obsidian, 1.65, 0.42, 1.6, 0, 1.4, 0.54);
    // ember mane
    const manePositions: [number, number, number, number, number, number, number, number, number][] = [
      [-1.12, 1.05, 0.35, 0.58, 1.65, 0.75, 0.12, 0, -0.35],
      [1.12, 1.05, 0.35, 0.58, 1.65, 0.75, 0.12, 0, 0.35],
      [-0.86, 1.55, 0.35, 0.55, 2.05, 0.72, -0.08, 0, -0.22],
      [0.86, 1.55, 0.35, 0.55, 2.05, 0.72, -0.08, 0, 0.22],
      [-0.48, 1.86, 0.32, 0.6, 1.9, 0.8, 0.16, 0, -0.12],
      [0.48, 1.86, 0.32, 0.6, 1.9, 0.8, 0.16, 0, 0.12],
      [0, 2.05, 0.3, 0.66, 1.72, 0.9, 0.2, 0, 0],
      [-0.78, 1.2, -0.45, 0.5, 1.6, 0.85, 0.6, 0, -0.4],
      [0.78, 1.2, -0.45, 0.5, 1.6, 0.85, 0.6, 0, 0.4],
      [0, 1.55, -0.62, 0.62, 1.75, 0.9, 0.75, 0, 0],
      [-1.5, 0.65, 0.2, 0.45, 1.35, 0.78, 0.2, 0, -0.68],
      [1.5, 0.65, 0.2, 0.45, 1.35, 0.78, 0.2, 0, 0.68],
    ];
    for (let i = 0; i < manePositions.length; i++) {
      const [x, y, z, w, h, d, rx, ry, rz] = manePositions[i];
      bx(this.neckG, this.maneMat, w, h, d, x, y, z, rx, ry, rz);
      bx(this.neckG, i % 2 === 0 ? this.moltenMat : this.eyeMat, w * 0.3, h * 0.5, d * 0.28, x + (x > 0 ? 0.04 : x < 0 ? -0.04 : 0), y + h * 0.42, z, rx, ry, rz);
    }

    this.headG.position.set(0, 0.93, 1.55);
    this.neckG.add(this.headG);
    bx(this.headG, basalt, 2.35, 1.78, 2.2, 0, 0.14, 0.55);
    bx(this.headG, plate, 2.52, 0.46, 1.82, 0, 0.8, 0.62, 0.06, 0, 0);
    bx(this.headG, obsidian, 1.76, 0.98, 1.65, 0, -0.12, 1.95);
    bx(this.headG, plate, 1.52, 0.44, 0.55, 0, 0.22, 2.62);
    bx(this.headG, obsidian, 1.86, 0.3, 1.25, 0, -0.4, 2.46);
    bx(this.headG, dark, 0.34, 0.2, 0.25, -0.38, 0.2, 2.88);
    bx(this.headG, dark, 0.34, 0.2, 0.25, 0.38, 0.2, 2.88);
    // brow plates & eyes
    for (const s of [-1, 1]) {
      bx(this.headG, plate, 0.66, 0.32, 1.05, s * 0.72, 0.72, 1.33, -0.1, 0, s * 0.16);
      bx(this.headG, dark, 0.24, 0.4, 0.5, s * 1.08, 0.42, 1.3, 0, s * 0.1, 0);
      bx(this.headG, this.eyeMat, 0.2, 0.23, 0.28, s * 1.12, 0.44, 1.48, 0, s * 0.08, s * 0.08);
      bx(this.headG, this.eyeMat, 0.13, 0.13, 0.35, s * 0.86, 0.48, 1.72, 0, s * 0.35, 0);
      bx(this.headG, plate, 0.4, 0.72, 1.5, s * 1.18, -0.02, 0.45, 0, 0, s * 0.08);
      // upper fangs
      bx(this.headG, this.ivoryMat, 0.22, 0.52, 0.24, s * 0.72, -0.55, 2.6, 0.1, 0, 0);
      bx(this.headG, this.ivoryMat, 0.17, 0.38, 0.2, s * 0.42, -0.5, 2.78, 0.12, 0, 0);
    }
    // cheek spikes
    for (const s of [-1, 1]) {
      bx(this.headG, basalt, 0.42, 0.86, 0.58, s * 1.34, 0.05, 0.65, 0.15, 0, s * 0.55);
      bx(this.headG, hornTipMat, 0.2, 0.55, 0.28, s * 1.6, 0.36, 0.45, 0.1, 0, s * 0.8);
    }

    // jaw (hinged)
    this.jawG.position.set(0, -0.5, 1.05);
    this.headG.add(this.jawG);
    bx(this.jawG, basalt, 1.62, 0.44, 2.0, 0, -0.24, 0.84);
    bx(this.jawG, obsidian, 1.4, 0.3, 1.35, 0, -0.48, 1.0);
    bx(this.jawG, plate, 1.34, 0.24, 0.42, 0, -0.15, 1.83);
    for (const s of [-1, 1]) {
      bx(this.jawG, this.ivoryMat, 0.19, 0.46, 0.2, s * 0.56, 0.16, 1.6, -0.08, 0, 0);
      bx(this.jawG, this.ivoryMat, 0.15, 0.34, 0.18, s * 0.3, 0.14, 1.82, -0.1, 0, 0);
      bx(this.jawG, basalt, 0.26, 0.56, 0.65, s * 0.62, -0.4, 0.95, 0.1, 0, s * 0.18);
    }
    bx(this.jawG, moltenMat, 0.55, 0.1, 1.1, 0, 0.05, 0.75);

    // horns: 5 block segments each, curving out, up and forward
    const makeHorn = (group: THREE.Group, s: number) => {
      const segs: [number, number, number, number, number, number, number, number, number, THREE.Material][] = [
        [0.1, 0.38, -0.02, 0.62, 1.12, 0.66, -0.1, 0, -0.42, this.hornMat],
        [0.5, 1.05, -0.2, 0.5, 1.18, 0.54, -0.24, 0, -0.62, this.hornMat],
        [0.82, 1.83, -0.05, 0.4, 0.98, 0.43, 0.3, 0, -0.2, this.hornMat],
        [0.82, 2.44, 0.35, 0.3, 0.8, 0.32, 0.65, 0, 0.32, this.hornTipMat],
        [0.63, 2.9, 0.78, 0.2, 0.62, 0.22, 0.85, 0, 0.5, this.hornTipMat],
      ];
      for (const [x, y, z, w, h, d, rx, ry, rz, mat] of segs) {
        bx(group, mat, w, h, d, s * x, y, z, rx, ry, s * rz);
        bx(group, this.obsidianOrPlate(), w * 1.03, 0.11, d * 1.03, s * x, y - h * 0.3, z, rx, ry, s * rz);
      }
      group.position.set(s * 0.78, 0.95, 0.35);
      this.headG.add(group);
    };
    makeHorn(this.hornL, -1);
    makeHorn(this.hornR, 1);

    // ---- tail ------------------------------------------------------------
    this.tailBaseG.position.set(0, 3.9, -2.55);
    g.add(this.tailBaseG);
    let tp: THREE.Object3D = this.tailBaseG;
    for (let i = 0; i < 5; i++) {
      const seg = new THREE.Group();
      seg.position.set(0, i === 0 ? 0 : 0.03, i === 0 ? -0.35 : -1.12);
      tp.add(seg);
      const w = 1.12 - i * 0.14, h = 1.06 - i * 0.11;
      bx(seg, i % 2 === 0 ? basalt : plate, w, h, 1.35, 0, 0, -0.58);
      bx(seg, basalt, w * 0.86, h * 0.5, 1.1, 0, -h * 0.5, -0.6);
      bx(seg, plate, 0.4, 0.62 + i * 0.1, 0.82, 0, h * 0.62, -0.52, 0.18, 0, i % 2 ? 0.12 : -0.12);
      if (i === 3) bx(seg, moltenMat, w * 0.62, h * 0.28, 0.32, 0, 0.04, -1.15);
      if (i === 4) {
        bx(seg, obsidian, 0.62, 0.58, 1.0, 0, -0.02, -0.95);
        bx(seg, moltenMat, 0.43, 0.43, 0.90, 0, 0.02, -1.16, 0, 0, Math.PI / 4);
        bx(seg, this.eyeMat, 0.25, 0.25, 0.28, 0, 0.06, -1.68, 0, 0, Math.PI / 4);
      }
      this.tailSegs.push(seg);
      tp = seg;
    }

    // ---- legs ------------------------------------------------------------
    const legDefs: [number, number, number, boolean, number, number][] = [
      [-1.55, 3.28, 2.0, true, 0, -1], [1.55, 3.28, 2.0, true, Math.PI, 1],
      [-1.45, 3.02, -2.2, false, Math.PI, -1], [1.45, 3.02, -2.2, false, 0, 1],
    ];
    for (const [x, y, z, front, offset, side] of legDefs) {
      const leg = new THREE.Group();
      leg.position.set(x, y, z);
      g.add(leg);
      bx(leg, basalt, 1.08, 1.74, 1.28, 0, -0.84, 0);
      bx(leg, plate, 0.4, 1.4, 1.62, side * 0.58, -0.3, 0.1, 0, 0, side * 0.05);
      bx(leg, plate, 0.9, 0.42, 0.32, 0, -0.1, 0.58, -0.2, 0, 0);
      bx(leg, moltenMat, 0.12, 1.0, 0.16, side * 0.76, -0.78, 0.12);
      const lower = new THREE.Group();
      lower.position.set(0, -1.64, 0.05);
      leg.add(lower);
      bx(lower, basalt, 0.8, 1.36, 0.95, 0, -0.63, 0);
      bx(lower, plate, 0.86, 0.95, 0.34, 0, -0.55, 0.38);
      bx(lower, plate, 0.34, 1.05, 0.82, side * 0.46, -0.45, 0.02);
      bx(lower, moltenMat, 0.12, 0.8, 0.14, side * 0.56, -0.65, -0.12);
      const paw = new THREE.Group();
      paw.position.set(0, -1.35, 0.12);
      lower.add(paw);
      bx(paw, obsidian, 1.2, 0.58, 1.5, 0, 0, 0.28);
      bx(paw, plate, 1.26, 0.34, 0.46, 0, 0.12, 0.9);
      for (let k = -1; k <= 1; k++) {
        bx(paw, this.ivoryMat, 0.27, 0.29, 0.58, k * 0.4, -0.12, 1.13, 0.28, 0, 0);
      }
      bx(paw, moltenMat, 0.5, 0.09, 0.25, 0, 0.22, 0.7);
      this.legs.push({ g: leg, lower, paw, offset, front, side });
    }
  }
  private obsidianOrPlate() {
    // reusable dark band material for horn ridges: the flashable plate reads well in shadow
    return this.flashMats[1];
  }

  // -------------------------------------------------------------------------
  // Lifecycle
  // -------------------------------------------------------------------------
  resetHunt() {
    this.clearAttack(); this.clearHazards();
    this.hp = this.maxHp; this.hornHp = this.hornMax; this.hornBroken = false;
    this.phase = 1; this.state = 'dormant'; this.engaged = false; this.deathReported = false;
    this.deadTime = 0; this.introTime = 0; this.enrageTime = 0; this.staggerTimer = 0;
    this.decisionTimer = 0.55; this.chargeCd = 1.5; this.breathCd = 2.2; this.leavingTimer = 0;
    this.facingYaw = 0.68; this.walkPhase = 0; this.speed = 0; this.hitFlash = 0;
    this.hitRecoil = 0;
    this.hornL.visible = true; this.hornR.visible = true;
    this.root.visible = true;
    this.pos.set(this.home.x, this.world.getHeight(this.home.x, this.home.z), this.home.z);
    this.root.position.copy(this.pos); this.root.rotation.y = this.facingYaw;
    this.bodyG.rotation.set(0, 0, 0); this.bodyG.position.set(0, 0, 0);
    this.anim = { bodyY: 0, pitch: 0, roll: 0, neckX: 0.08, headX: 0, jaw: 0.06, frontLift: 0, legAmp: 0, lowerBend: 0 };
    this.world.arenaHeat = 0;
    this.updateAimPoint();
  }

  private engage(player: Player) {
    if (this.state !== 'dormant') return;
    this.engaged = true;
    this.state = 'intro'; this.introTime = 0;
    this.facingYaw = Math.atan2(player.pos.x - this.pos.x, player.pos.z - this.pos.z);
    this.callbacks.onEngage();
    this.audio.roar(true);
    this.effects.spawnShockwave(new THREE.Vector3(this.pos.x, this.pos.y, this.pos.z), 21, '#ff8a43', 0.9, 1.0);
    this.effects.dust(new THREE.Vector3(this.pos.x, this.pos.y, this.pos.z), 22, 7.0, '#b69978');
    this.effects.dustRing(new THREE.Vector3(this.pos.x, this.pos.y, this.pos.z), 6.4, 28, '#b99c7e');
    this.callbacks.onShake(0.85);
  }

  private disengage() {
    if (!this.engaged) return;
    this.clearAttack(); this.clearHazards();
    this.engaged = false; this.state = 'return'; this.leavingTimer = 0;
    this.callbacks.onDisengage();
  }

  private clearAttack() {
    if (this.attack?.indicator) this.attack.indicator.remove();
    this.attack = null; this.attackKind = null; this.tailSweep = 0;
  }
  private clearHazards() {
    for (const h of this.hazards) h.indicator?.remove();
    this.hazards = [];
  }
  canBeHit() {
    return this.state === 'chase' || this.state === 'attack' || this.state === 'stagger';
  }

  /** Called by the hunter's attack resolution. */
  takeDamage(base: number, hitPoint: THREE.Vector3, opts: { heavy: boolean; charged: boolean }): BossHitResult | null {
    if (!this.canBeHit()) return null;
    this.root.updateMatrixWorld(true);
    const local = this.root.worldToLocal(hitPoint.clone());
    const zone: BossHitResult['zone'] = local.z > 1.85 ? 'head' : local.z < -2.9 ? 'tail' : 'body';
    const mult = zone === 'head' ? 1.28 : zone === 'tail' ? 0.82 : 1.0;
    let dmg = base * mult * this.rng.range(0.94, 1.06);
    const crit = this.rng.chance(opts.charged ? 0.35 : opts.heavy ? 0.18 : 0.1);
    if (crit) dmg *= 1.55;
    dmg = Math.max(1, Math.round(dmg));
    this.hp = Math.max(0, this.hp - dmg);
    this.hitFlash = 0.09;
    this.hitRecoil = Math.max(this.hitRecoil, opts.heavy ? 0.8 : 0.38);
    let hornBrokenNow = false;
    if (zone === 'head' && this.hornHp > 0) {
      const partDmg = base * (opts.charged ? 1.0 : opts.heavy ? 0.55 : 0.32) + (opts.charged ? 24 : 0);
      this.hornHp = Math.max(0, this.hornHp - partDmg);
      if (this.hornHp <= 0) { hornBrokenNow = true; this.breakHorns(); }
    }
    const killed = this.hp <= 0;
    const result: BossHitResult = {
      damage: dmg, zone, crit, killed, hornBroken: hornBrokenNow,
      hitPoint: hitPoint.clone(), heavy: opts.heavy,
    };
    if (killed) {
      this.die();
    } else if (hornBrokenNow) {
      this.startStagger();
    } else if (this.checkPhaseThreshold()) {
      // enrage started inside checkPhaseThreshold
    }
    this.callbacks.onBossHit(result);
    return result;
  }

  private breakHorns() {
    this.hornBroken = true;
    this.hornL.visible = false; this.hornR.visible = false;
    const p = new THREE.Vector3(this.pos.x, this.pos.y + 6.6, this.pos.z);
    // horn positions are approximate in world space; shards make the break read from any angle
    this.effects.burst(p, { count: 34, colors: ['#d8c7a3', '#a99276', '#ffb055', '#ff6a1a'], speed: [3, 11], up: 4, size: [0.16, 0.5], life: [0.5, 1.1], gravity: 9, grow: 0.35, spread: 1.4 });
    this.callbacks.onHornBreak();
  }

  private startStagger() {
    this.clearAttack(); this.clearHazards();
    this.state = 'stagger'; this.staggerTimer = 1.55;
    this.callbacks.onStagger();
    this.callbacks.onShake(0.4);
  }

  private checkPhaseThreshold(): boolean {
    if (this.state === 'dead') return false;
    if ((this.phase === 1 && this.hp <= this.maxHp * 0.6) || (this.phase === 2 && this.hp <= this.maxHp * 0.25)) {
      this.startEnrage((this.phase + 1) as 2 | 3);
      return true;
    }
    return false;
  }

  private startEnrage(nextPhase: 2 | 3) {
    this.clearAttack(); this.clearHazards();
    this.phase = nextPhase; this.state = 'enrage'; this.enrageTime = 0;
    this.audio.roar(true);
    this.callbacks.onPhase(nextPhase);
    this.callbacks.onShake(1.0);
    this.effects.spawnShockwave(new THREE.Vector3(this.pos.x, this.pos.y, this.pos.z), nextPhase === 3 ? 24 : 18, nextPhase === 3 ? '#ff4b1d' : '#ff7e36', 0.95, 1.0);
    this.effects.burst(new THREE.Vector3(this.pos.x, this.pos.y + 4, this.pos.z), { count: 46, colors: ['#ff6a1d', '#ffc16a', '#ff9a3d'], speed: [4, 13], up: 5, size: [.15, .45], life: [.5, 1.2], gravity: 5 });
    this.effects.dustRing(new THREE.Vector3(this.pos.x, this.pos.y, this.pos.z), 5.0, 26, '#bd9c7c');
    this.effects.streaks(new THREE.Vector3(this.pos.x, this.pos.y + 1.2, this.pos.z), new THREE.Vector3(0, 1, 0), 18, {
      colors: ['#ffbb66', '#ff7b32', '#fff0d0'], speed: [5, 14], life: [0.32, 0.75], spread: 0.85, stretch: 0.045, gravity: 5,
    });
    this.decisionTimer = 0.35;
  }

  private die() {
    this.clearAttack(); this.clearHazards();
    this.state = 'dead'; this.deadTime = 0; this.deathReported = false; this.engaged = false;
    this.audio.roar(true);
    this.callbacks.onDeathStart();
    this.callbacks.onShake(1.0);
    this.effects.spawnShockwave(new THREE.Vector3(this.pos.x, this.pos.y, this.pos.z), 18, '#ff6b2a', 1.0, 1.2);
    this.effects.burst(new THREE.Vector3(this.pos.x, this.pos.y + 4.2, this.pos.z), { count: 70, colors: ['#ff6b2a', '#ffc56b', '#ff8a3d'], speed: [3, 12], up: 5, size: [.16, .5], life: [.7, 1.8], gravity: 2.6, spread: 2.2 });
    this.effects.dustRing(new THREE.Vector3(this.pos.x, this.pos.y, this.pos.z), 7.0, 34, '#c3aa87');
    this.effects.streaks(new THREE.Vector3(this.pos.x, this.pos.y + 1.5, this.pos.z), new THREE.Vector3(0, 1, 0), 30, {
      colors: ['#ffd28b', '#ff8a3c', '#fff2d7'], speed: [6, 17], life: [0.4, 0.95], spread: 0.9, stretch: 0.05, gravity: 6,
    });
  }

  // -------------------------------------------------------------------------
  // Update
  // -------------------------------------------------------------------------
  update(dt: number, time: number, player: Player) {
    if (dt <= 0) return;
    this.hitFlash = Math.max(0, this.hitFlash - dt);
    this.chargeCd = Math.max(0, this.chargeCd - dt);
    this.breathCd = Math.max(0, this.breathCd - dt);
    const alive = player.state !== 'dead' && player.state !== 'victory';
    let moveSpeed = 0;
    switch (this.state) {
      case 'dormant': {
        const dc = Math.hypot(player.pos.x - this.world.arena.x, player.pos.z - this.world.arena.z);
        if (alive && dc < 28.0) this.engage(player);
        this.animIdle(time);
        break;
      }
      case 'intro': {
        this.introTime += dt;
        this.facingYaw = dampAngle(this.facingYaw, Math.atan2(player.pos.x - this.pos.x, player.pos.z - this.pos.z), 4, dt);
        if (this.introTime >= 2.15) { this.state = 'chase'; this.decisionTimer = 0.45; }
        if (this.introTime > 0.55 && this.introTime < 1.75 && Math.sin(time * 32) > 0.96) {
          this.effects.dust(new THREE.Vector3(this.pos.x + Math.sin(this.facingYaw) * 3.4, this.pos.y, this.pos.z + Math.cos(this.facingYaw) * 3.4), 2, 2.5, '#ccb392');
        }
        break;
      }
      case 'chase': {
        if (alive) {
          moveSpeed = this.updateChase(dt, time, player);
          this.leavingTimer = Math.hypot(player.pos.x - this.world.arena.x, player.pos.z - this.world.arena.z) > 39 ? this.leavingTimer + dt : 0;
          if (this.leavingTimer > 2.4) this.disengage();
        } else {
          this.animIdle(time);
        }
        break;
      }
      case 'attack': {
        moveSpeed = this.updateAttack(dt, time, player, alive);
        break;
      }
      case 'stagger': {
        this.staggerTimer -= dt;
        if (this.staggerTimer <= 0) {
          this.state = 'chase'; this.decisionTimer = 0.42;
          this.checkPhaseThreshold();
        }
        break;
      }
      case 'enrage': {
        this.enrageTime += dt;
        if (this.enrageTime >= 1.75) { this.state = 'chase'; this.decisionTimer = 0.3; }
        break;
      }
      case 'return': {
        const dx = this.home.x - this.pos.x, dz = this.home.z - this.pos.z;
        const d = Math.hypot(dx, dz);
        if (d < 1.3) {
          this.state = 'dormant';
          this.hp = this.maxHp; this.hornHp = this.hornMax; this.hornBroken = false; this.phase = 1;
          this.hornL.visible = true; this.hornR.visible = true;
          this.facingYaw = 0.68;
          this.world.arenaHeat = 0;
        } else {
          const sp = 5.0;
          this.pos.x += (dx / d) * sp * dt; this.pos.z += (dz / d) * sp * dt;
          this.facingYaw = dampAngle(this.facingYaw, Math.atan2(dx, dz), 5, dt);
          moveSpeed = sp;
          this.animForWalk(dt, time, sp);
        }
        this.pos.y = this.world.getHeight(this.pos.x, this.pos.z);
        break;
      }
      case 'dead': {
        this.deadTime += dt;
        if (this.deadTime < 1.6 && Math.random() < dt * 34) {
          this.effects.burst(new THREE.Vector3(this.pos.x + this.rng.range(-2.5, 2.5), this.pos.y + 2.6 + this.rng.range(0, 2.5), this.pos.z + this.rng.range(-2.5, 3.5)), {
            count: 3, colors: ['#ff6a1e', '#ffb654', '#ff8a3a'], speed: [0.8, 3.5], up: 3.2, size: [0.18, 0.45], life: [0.6, 1.4], gravity: 1.4, spread: 0.8,
          });
        }
        if (this.deadTime >= 2.45 && !this.deathReported) {
          this.deathReported = true;
          this.callbacks.onDeath();
        }
        break;
      }
    }
    this.updateHazards(dt, time, player, alive);
    this.pos.y = this.world.getHeight(this.pos.x, this.pos.z);
    this.root.position.copy(this.pos);
    this.root.rotation.y = this.facingYaw;
    this.updateAimPoint();
    this.animate(dt, time, moveSpeed, player);
    // arena glow follows phase
    const targetHeat = this.state === 'dead' || this.state === 'dormant' || this.state === 'return' ? 0 : this.phase === 1 ? 0.25 : this.phase === 2 ? 0.65 : 1.0;
    this.world.arenaHeat = damp(this.world.arenaHeat, targetHeat, 2.2, dt);
  }

  private updateAimPoint() {
    this.aimPoint.set(this.pos.x, this.pos.y + 3.9, this.pos.z);
  }

  private updateChase(dt: number, time: number, player: Player): number {
    const dx = player.pos.x - this.pos.x, dz = player.pos.z - this.pos.z;
    const dist = Math.hypot(dx, dz);
    const desired = Math.atan2(dx, dz);
    const rage = this.phase === 3 ? 1.18 : this.phase === 2 ? 1.08 : 1;
    const turn = (this.phase === 3 ? 2.25 : 1.72) * dt;
    this.facingYaw = dampAngle(this.facingYaw, desired, this.phase === 3 ? 2.9 : 2.2, dt);
    const facingErr = Math.abs(Math.atan2(Math.sin(desired - this.facingYaw), Math.cos(desired - this.facingYaw)));
    let speed = 0;
    if (facingErr < 0.75 && dist > 4.4) {
      speed = (dist > 10 ? 4.3 : 2.9) * rage;
      if (dist < 6.0) speed *= 0.65;
      const step = Math.min(dt * speed, Math.max(0, dist - 4.2));
      this.pos.x += (dx / dist) * step; this.pos.z += (dz / dist) * step;
    }
    this.clampToArena(17.6);
    this.pos.y = this.world.getHeight(this.pos.x, this.pos.z);
    this.animForWalk(dt, time, speed);
    this.decisionTimer -= dt;
    if (this.decisionTimer <= 0) {
      const localZ = (dx * Math.sin(this.facingYaw) + dz * Math.cos(this.facingYaw));
      const kind = this.chooseAttack(dist, localZ);
      if (kind) {
        this.startAttack(kind, player);
        return 0;
      }
      this.decisionTimer = 0.28;
    }
    // heavy footstep dust
    if (speed > 1 && Math.sin(this.walkPhase) > 0.94 && Math.random() < dt * 16) {
      this.effects.dust(new THREE.Vector3(this.pos.x + Math.sin(this.facingYaw) * 1.4, this.pos.y, this.pos.z + Math.cos(this.facingYaw) * 1.4), 1, 1.6, '#ab9478');
      this.audio.bossStep();
    }
    return speed;
  }

  private clampToArena(radius: number) {
    const dx = this.pos.x - this.world.arena.x, dz = this.pos.z - this.world.arena.z;
    const d = Math.hypot(dx, dz);
    if (d > radius) { this.pos.x = this.world.arena.x + (dx / d) * radius; this.pos.z = this.world.arena.z + (dz / d) * radius; }
  }

  private chooseAttack(dist: number, localZ: number): BossAttackKind | null {
    const r = this.rng.next();
    if (dist < 6.8) {
      if (localZ < -1.2) return r < 0.68 ? 'tail' : 'slam';
      return r < 0.62 ? 'slam' : r < 0.82 ? 'tail' : 'breath';
    }
    if (dist < 10.2) {
      if (r < 0.36) return 'slam';
      if (r < 0.63 && this.breathCd <= 0) return 'breath';
      if (this.chargeCd <= 0) return 'charge';
      return this.breathCd <= 0 ? 'breath' : 'slam';
    }
    if (dist < 16.0) {
      if (this.chargeCd <= 0 && r < (this.phase === 3 ? 0.78 : 0.64)) return 'charge';
      if (this.breathCd <= 0) return 'breath';
      return null;
    }
    if (this.chargeCd <= 0) return 'charge';
    return null;
  }

  private chargeReach(dirX: number, dirZ: number, maxDist: number) {
    const pcx = this.pos.x - this.world.arena.x, pcz = this.pos.z - this.world.arena.z;
    const R = 18.8;
    const b = pcx * dirX + pcz * dirZ;
    const c = pcx * pcx + pcz * pcz - R * R;
    const disc = b * b - c;
    if (disc <= 0) return 0;
    return clamp(-b + Math.sqrt(disc) - 0.5, 0, maxDist);
  }

  private startAttack(kind: BossAttackKind, player: Player): void {
    this.clearAttack();
    const dx = player.pos.x - this.pos.x, dz = player.pos.z - this.pos.z;
    const dist = Math.hypot(dx, dz) || 0.01;
    const ux = dx / dist, uz = dz / dist;
    const mult = this.phase === 3 ? 1.16 : this.phase === 2 ? 1.08 : 1.0;
    let tx = this.pos.x + ux * 6, tz = this.pos.z + uz * 6, yaw = this.facingYaw;
    let radius = 0, length = 0, halfAngle = 0;
    let windup = 1, active = 0.1, recovery = 0.7;
    let chargeDist = 0, endX = this.pos.x, endZ = this.pos.z;
    if (kind === 'slam') {
      const maxReach = this.phase === 3 ? 8.8 : 8.2;
      tx = this.pos.x + ux * Math.min(dist, maxReach); tz = this.pos.z + uz * Math.min(dist, maxReach);
      // keep impacts inside the arena floor
      const cdx = tx - this.world.arena.x, cdz = tz - this.world.arena.z, cd = Math.hypot(cdx, cdz);
      if (cd > 18.6) { tx = this.world.arena.x + (cdx / cd) * 18.6; tz = this.world.arena.z + (cdz / cd) * 18.6; }
      radius = this.phase === 3 ? 5.15 : 4.65;
      windup = this.phase === 3 ? 0.82 : 0.94; active = 0.1; recovery = 0.78;
    } else if (kind === 'charge') {
      chargeDist = this.chargeReach(ux, uz, 21);
      if (chargeDist < 4.5) { // cornered: substitute a slam
        this.startAttack('slam', player);
        return;
      }
      yaw = Math.atan2(ux, uz); endX = this.pos.x + ux * chargeDist; endZ = this.pos.z + uz * chargeDist;
      length = chargeDist; halfAngle = 0.105;
      windup = this.phase === 3 ? 0.68 : 0.83; active = 0.7; recovery = 0.95;
      this.chargeCd = this.phase === 3 ? 4.6 : 6.0;
    } else if (kind === 'breath') {
      yaw = Math.atan2(ux, uz); length = 15.0; halfAngle = 0.37;
      windup = 0.95; active = this.phase === 3 ? 2.1 : 1.85; recovery = 0.9;
      this.breathCd = this.phase === 3 ? 5.2 : 6.8;
    } else {
      radius = 6.25; windup = 0.58; active = 0.3; recovery = 0.68;
    }
    if (kind === 'slam') this.facingYaw = dampAngle(this.facingYaw, Math.atan2(tx - this.pos.x, tz - this.pos.z), 1000, 1);
    const total = windup + active + recovery;
    let indicator: TelegraphHandle | null = null;
    if (kind === 'slam') {
      indicator = this.effects.spawnTelegraph({ shape: 'circle', x: tx, z: tz, y: this.world.arena.y, radius, color: 0xff6a2c });
    } else if (kind === 'tail') {
      indicator = this.effects.spawnTelegraph({ shape: 'circle', x: this.pos.x, z: this.pos.z, y: this.world.arena.y, radius, color: 0xff8a3a });
    } else if (kind === 'charge') {
      indicator = this.effects.spawnTelegraph({ shape: 'cone', x: this.pos.x, z: this.pos.z, y: this.world.arena.y, yaw, length, halfAngle, color: 0xff5b28 });
    } else {
      indicator = this.effects.spawnTelegraph({ shape: 'cone', x: this.pos.x, z: this.pos.z, y: this.world.arena.y, yaw, length, halfAngle, color: 0xff642b });
    }
    this.attack = {
      kind, t: 0, windup, active, recovery, total, targetX: tx, targetZ: tz, yaw, radius, length, halfAngle,
      indicator, hitDone: false, chargeHit: false, chargeDist, endX, endZ, dustTimer: 0, tickTimer: 0, fireTimer: 0,
      soundCue: false, tailDir: this.rng.chance(0.5) ? 1 : -1, started: false,
    };
    this.attackKind = kind; this.state = 'attack';
    this.decisionTimer = 0;
    void mult;
  }

  private updateAttack(dt: number, time: number, player: Player, alive: boolean): number {
    const a = this.attack;
    if (!a) { this.state = 'chase'; return 0; }
    a.t += dt;
    const mult = this.phase === 3 ? 1.17 : this.phase === 2 ? 1.09 : 1.0;
    let moveSpeed = 0;
    const px = player.pos.x, pz = player.pos.z;

    if (a.kind === 'slam') {
      if (a.t < a.windup) {
        a.indicator?.setProgress(clamp01(a.t / a.windup));
        if (a.t < a.windup * 0.62) {
          // stomp forward until beside the circle
          const dx = a.targetX - this.pos.x, dz = a.targetZ - this.pos.z, d = Math.hypot(dx, dz);
          if (d > 4.3) {
            const step = Math.min(dt * 8.4, d - 4.3);
            this.pos.x += (dx / d) * step; this.pos.z += (dz / d) * step;
            moveSpeed = 8.4;
            this.facingYaw = dampAngle(this.facingYaw, Math.atan2(dx, dz), 8, dt);
          } else {
            this.facingYaw = dampAngle(this.facingYaw, Math.atan2(a.targetX - this.pos.x, a.targetZ - this.pos.z), 7, dt);
          }
          this.pos.y = this.world.getHeight(this.pos.x, this.pos.z);
          this.clampToArena(17.6);
        }
        if (!a.soundCue && a.t > 0.12) { a.soundCue = true; this.audio.roar(false); }
        this.animForSlam(a, time);
      } else if (!a.hitDone) {
        a.hitDone = true; a.started = true;
        a.indicator?.remove(); a.indicator = null;
        const impact = new THREE.Vector3(a.targetX, this.world.arena.y, a.targetZ);
        this.effects.spawnShockwave(impact, a.radius + 0.6, '#ff8a3c', 0.55, 1.0);
        this.effects.burst(new THREE.Vector3(a.targetX, this.world.arena.y + 0.5, a.targetZ), { count: 46, colors: ['#ff7a2c', '#ffb452', '#d8b083', '#8e7e66'], speed: [3, 10], up: 5, size: [.18, .5], life: [.45, 1.15], gravity: 8, spread: 2.4 });
        this.effects.dust(impact, 20, a.radius * 0.85, '#c0a684');
        this.effects.dustRing(impact, a.radius * 0.95, 26, '#bfa384');
        this.effects.impactFlash(new THREE.Vector3(a.targetX, this.world.arena.y + 0.45, a.targetZ), '#ffd18a', 1.7);
        this.effects.streaks(new THREE.Vector3(a.targetX, this.world.arena.y + 0.3, a.targetZ), new THREE.Vector3(0, 1, 0), 20, {
          colors: ['#ffc16b', '#ff8a36', '#fff0d0'], speed: [5, 13], life: [0.28, 0.64], spread: 0.72, stretch: 0.04, gravity: 8,
        });
        this.audio.slam();
        this.callbacks.onShake(0.95);
        if (alive && Math.hypot(px - a.targetX, pz - a.targetZ) < a.radius + 0.15) {
          this.callbacks.onHitPlayer(27 * mult, a.targetX, a.targetZ, 12);
        }
        if (this.phase >= 2) this.spawnSlamHazards(a.targetX, a.targetZ, mult);
      }
      if (a.hitDone) {
        if (a.t >= a.total) this.finishAttack();
      }
    } else if (a.kind === 'tail') {
      if (a.t < a.windup) {
        a.indicator?.setProgress(clamp01(a.t / a.windup));
        this.facingYaw = dampAngle(this.facingYaw, Math.atan2(px - this.pos.x, pz - this.pos.z), 3, dt);
      } else {
        if (!a.hitDone && a.t >= a.windup) {
          a.hitDone = true; a.started = true;
          a.indicator?.remove(); a.indicator = null;
          const center = new THREE.Vector3(this.pos.x, this.world.arena.y, this.pos.z);
          this.effects.spawnShockwave(center, a.radius + 0.5, '#ff9a4e', 0.45, 1.2);
          this.effects.dust(center, 14, a.radius * 0.7, '#c2a585');
          this.effects.dustRing(center, a.radius * 0.78, 18, '#c1a583');
          this.effects.streaks(center.clone().setY(center.y + 0.7), new THREE.Vector3(Math.cos(this.facingYaw) * a.tailDir, 0.25, -Math.sin(this.facingYaw) * a.tailDir), 10, {
            colors: ['#ffb56a', '#ff8a3d', '#ead6b4'], speed: [4, 10], life: [0.22, 0.5], spread: 0.9, stretch: 0.035, gravity: 5,
          });
          this.audio.tailWhoosh();
          this.audio.slam();
          this.callbacks.onShake(0.55);
          if (alive && Math.hypot(px - this.pos.x, pz - this.pos.z) < a.radius + 0.2) {
            this.callbacks.onHitPlayer(20 * mult, this.pos.x, this.pos.z, 10);
          }
        }
        const sweepT = clamp01((a.t - a.windup) / a.active);
        this.tailSweep = -a.tailDir * TAU * easeInOutQuad(sweepT);
        this.walkPhase += dt * 3;
        if (a.t >= a.total) { this.tailSweep = 0; this.finishAttack(); }
      }
    } else if (a.kind === 'charge') {
      if (a.t < a.windup) {
        a.indicator?.setProgress(clamp01(a.t / a.windup));
        if (!a.soundCue && a.t > 0.1) { a.soundCue = true; this.audio.roar(false); }
      } else if (a.t < a.windup + a.active) {
        if (!a.started) {
          a.started = true; a.indicator?.remove(); a.indicator = null;
          this.audio.roar(false);
          this.callbacks.onShake(0.25);
          this.effects.dustRing(new THREE.Vector3(this.pos.x, this.pos.y, this.pos.z), 2.5, 16, '#bda588');
        }
        const speed = a.chargeDist / a.active;
        const ux = Math.sin(a.yaw), uz = Math.cos(a.yaw);
        const remaining = Math.hypot(a.endX - this.pos.x, a.endZ - this.pos.z);
        const step = Math.min(speed * dt, remaining);
        this.pos.x += ux * step; this.pos.z += uz * step; moveSpeed = speed;
        this.facingYaw = a.yaw;
        a.dustTimer -= dt;
        if (a.dustTimer <= 0) {
          a.dustTimer = 0.045;
          this.effects.dust(new THREE.Vector3(this.pos.x - ux * 2, this.pos.y, this.pos.z - uz * 2), 2, 1.8, '#b69e80');
          this.effects.burst(new THREE.Vector3(this.pos.x + ux * 2, this.pos.y + 0.5, this.pos.z + uz * 2), { count: 2, colors: ['#ff8a34', '#ffc168'], speed: [1, 4], up: 2, size: [.08, .22], life: [.25, .5], gravity: 4, spread: 0.7 });
          if (this.rng.chance(0.7)) {
            this.effects.streaks(new THREE.Vector3(this.pos.x - ux * 2.1, this.pos.y + 0.8, this.pos.z - uz * 2.1), new THREE.Vector3(-ux, 0.25, -uz), 2, {
              colors: ['#ffb267', '#ff8435', '#ffe2bb'], speed: [3, 8], life: [0.18, 0.38], spread: 0.5, stretch: 0.032, gravity: 3.5,
            });
          }
        }
        if (alive && !a.chargeHit) {
          const d = Math.hypot(px - this.pos.x, pz - this.pos.z);
          if (d < 3.35) {
            a.chargeHit = true;
            this.callbacks.onHitPlayer(31 * mult, this.pos.x - ux, this.pos.z - uz, 14);
            this.effects.spawnShockwave(new THREE.Vector3(px, this.pos.y, pz), 3.2, '#ff9f56', 0.35, 0.5);
          }
        }
        this.pos.y = this.world.getHeight(this.pos.x, this.pos.z);
        this.walkPhase += dt * 17;
      } else {
        if (a.t >= a.total) this.finishAttack();
      }
    } else if (a.kind === 'breath') {
      if (a.t < a.windup) {
        a.indicator?.setProgress(clamp01(a.t / a.windup));
        a.fireTimer -= dt;
        if (a.fireTimer <= 0) {
          a.fireTimer = 0.07;
          const mouth = this.mouthPoint();
          this.effects.burst(mouth, { count: 2, colors: ['#ff7a2c', '#ffb654'], speed: [0.3, 1.4], up: 1.2, size: [.08, .22], life: [.25, .55], gravity: -0.6, spread: 0.35 });
        }
        if (!a.soundCue && a.t > 0.08) { a.soundCue = true; this.audio.roar(false); }
      } else if (a.t < a.windup + a.active) {
        if (!a.started) {
          a.started = true; a.tickTimer = 0.12; a.fireTimer = 0;
          this.audio.fire(a.active);
          this.callbacks.onShake(0.35);
        }
        a.indicator?.setProgress(1);
        a.fireTimer -= dt;
        if (a.fireTimer <= 0) {
          a.fireTimer = 0.035;
          const origin = this.mouthPoint();
          const ux = Math.sin(a.yaw), uz = Math.cos(a.yaw);
          const dir = new THREE.Vector3(ux, 0, uz);
          this.effects.fireBurst(origin, dir, 0.33, 4);
          if (this.rng.chance(0.45)) {
            this.effects.streaks(origin, dir, 2, { colors: ['#ffd18a', '#ff8a3d', '#fff2d5'], speed: [8, 17], life: [0.2, 0.42], spread: 0.24, stretch: 0.034, gravity: -0.6, drag: 0.45 });
          }
          if (this.rng.chance(0.14)) this.effects.smoke(origin, '#544743', 1.25);
        }
        // burning ground ticks
        a.tickTimer -= dt;
        if (a.tickTimer <= 0) {
          a.tickTimer = 0.48;
          this.effects.spawnShockwave(new THREE.Vector3(this.pos.x + Math.sin(a.yaw) * 5, this.world.arena.y, this.pos.z + Math.cos(a.yaw) * 5), 4.5, '#ff6e28', 0.3, 1.4);
          if (alive) {
            const dx = px - this.pos.x, dz = pz - this.pos.z;
            const d = Math.hypot(dx, dz);
            const ang = Math.abs(Math.atan2(Math.sin(Math.atan2(dx, dz) - a.yaw), Math.cos(Math.atan2(dx, dz) - a.yaw)));
            if (d < a.length + 2.0 && ang < a.halfAngle + 0.04) {
              this.callbacks.onHitPlayer(11 * mult, this.pos.x, this.pos.z, 5);
            }
          }
        }
      } else {
        if (a.indicator) { a.indicator.remove(); a.indicator = null; }
        if (a.t >= a.total) this.finishAttack();
      }
    }
    if (this.attack) {
      this.pos.y = this.world.getHeight(this.pos.x, this.pos.z);
    }
    return moveSpeed;
  }

  private mouthPoint() {
    // approximate fire-breathing maw position in world space
    const fx = Math.sin(this.facingYaw), fz = Math.cos(this.facingYaw);
    return new THREE.Vector3(this.pos.x + fx * 5.3, this.pos.y + 5.9, this.pos.z + fz * 5.3);
  }

  private spawnSlamHazards(cx: number, cz: number, mult: number) {
    const count = this.phase === 3 ? 5 : 4;
    const offset = this.phase === 3 ? 5.1 : 4.4;
    const baseAngle = this.rng.range(0, TAU);
    for (let i = 0; i < count; i++) {
      const ang = baseAngle + (i / count) * TAU;
      const x = cx + Math.cos(ang) * offset, z = cz + Math.sin(ang) * offset;
      // keep hazard circles near the arena
      const dx = x - this.world.arena.x, dz = z - this.world.arena.z, d = Math.hypot(dx, dz);
      const fx = d > 18.8 ? this.world.arena.x + (dx / d) * 18.8 : x;
      const fz = d > 18.8 ? this.world.arena.z + (dz / d) * 18.8 : z;
      const radius = this.phase === 3 ? 2.75 : 2.35;
      const delay = 0.55 + i * 0.08;
      const ind = this.effects.spawnTelegraph({ shape: 'circle', x: fx, z: fz, y: this.world.arena.y, radius, color: 0xff5528 });
      this.hazards.push({ x: fx, z: fz, radius, delay, timer: 0, exploded: false, indicator: ind, delayDone: false });
      void mult;
    }
  }

  private updateHazards(dt: number, time: number, player: Player, alive: boolean) {
    if (this.hazards.length === 0) return;
    const mult = this.phase === 3 ? 1.17 : this.phase === 2 ? 1.09 : 1.0;
    for (let i = this.hazards.length - 1; i >= 0; i--) {
      const h = this.hazards[i];
      h.timer += dt;
      if (!h.exploded) {
        h.indicator?.setProgress(clamp01(h.timer / h.delay));
        if (h.timer >= h.delay) {
          h.exploded = true;
          h.indicator?.remove(); h.indicator = null;
          const p = new THREE.Vector3(h.x, this.world.arena.y, h.z);
          this.effects.spawnShockwave(p, h.radius + 0.45, '#ff5a25', 0.42, 0.7);
          this.effects.burst(new THREE.Vector3(h.x, this.world.arena.y + 0.4, h.z), { count: 26, colors: ['#ff5d1e', '#ffb24d', '#ff8c35'], speed: [2.5, 8], up: 4.5, size: [.16, .45], life: [.4, .9], gravity: 5.5, spread: 1.8 });
          this.audio.emberBurst();
          this.callbacks.onShake(0.35);
          if (alive && Math.hypot(player.pos.x - h.x, player.pos.z - h.z) < h.radius + 0.1) {
            this.callbacks.onHitPlayer(15 * mult, h.x, h.z, 8);
          }
        }
      } else if (h.timer >= h.delay + 0.45) {
        this.hazards.splice(i, 1);
      }
    }
  }

  private finishAttack() {
    this.clearAttack();
    this.tailBaseG.rotation.y = 0;
    this.state = 'chase';
    this.decisionTimer = Math.max(0.3, this.rng.range(0.62, 1.18) - (this.phase - 1) * 0.13);
  }

  /** Soft collision that stops the hunter from walking through the colossus. */
  pushPlayer(player: Player) {
    if (this.state === 'dead' || player.state === 'dead' || !this.root.visible) return;
    const dx = player.pos.x - this.pos.x, dz = player.pos.z - this.pos.z;
    const d = Math.hypot(dx, dz), rr = 2.9;
    if (d < rr && d > 0.0001) {
      const push = rr - d;
      player.pos.x += (dx / d) * push; player.pos.z += (dz / d) * push;
    }
  }

  // -------------------------------------------------------------------------
  // Procedural animation
  // -------------------------------------------------------------------------
  private animIdle(time: number) {
    this.anim.legAmp = 0.01;
    this.anim.bodyY = Math.sin(time * 1.15) * 0.055;
    this.anim.pitch = Math.sin(time * 0.75) * 0.018 + 0.015;
    this.anim.roll = 0; this.anim.neckX = 0.08 + Math.sin(time * 0.85) * 0.025;
    this.anim.headX = Math.sin(time * 0.6) * 0.03; this.anim.jaw = 0.06 + Math.max(0, Math.sin(time * 0.8)) * 0.04;
    this.anim.frontLift = 0; this.anim.lowerBend = 0;
  }
  private animForWalk(dt: number, time: number, speed: number) {
    this.walkPhase += dt * (1.05 + speed * 0.55);
    this.anim.legAmp = clamp(speed * 0.115, 0, 0.62);
    this.anim.bodyY = Math.abs(Math.sin(this.walkPhase * 2)) * 0.1 * clamp(speed / 4, 0, 1);
    this.anim.pitch = 0.035 + clamp(speed * 0.004, 0, 0.05);
    this.anim.roll = Math.sin(this.walkPhase) * 0.025;
    this.anim.neckX = 0.11 + Math.sin(time * 1.2) * 0.02;
    this.anim.headX = -0.04; this.anim.jaw = 0.08 + Math.max(0, Math.sin(time * 1.3)) * 0.04;
    this.anim.frontLift = 0; this.anim.lowerBend = 0.12;
  }
  private animForSlam(a: BossAttack, time: number) {
    const w = clamp01(a.t / a.windup);
    const rear = smoothstep(0, 0.34, w) * (1 - smoothstep(0.84, 1.0, w));
    if (!a.hitDone) {
      this.anim.pitch = -0.34 * rear;
      this.anim.bodyY = 0.25 * rear;
      this.anim.frontLift = -0.55 * rear;
      this.anim.neckX = -0.1 * rear + 0.1;
      this.anim.headX = -0.18 * rear;
      this.anim.jaw = 0.08 + 0.36 * rear + Math.max(0, Math.sin(time * 20)) * 0.04 * rear;
      this.anim.legAmp = 0.02; this.anim.lowerBend = 0.2 * rear;
      this.anim.roll = 0;
    } else {
      const r = clamp01((a.t - a.windup) / (a.recovery + 0.1));
      this.anim.pitch = lerp(0.17, 0.04, easeOutCubic(r));
      this.anim.bodyY = lerp(-0.08, 0, easeOutCubic(r));
      this.anim.frontLift = 0; this.anim.jaw = 0.16 * (1 - r) + 0.06;
      this.anim.lowerBend = 0.25 * (1 - r); this.anim.neckX = 0.2; this.anim.headX = -0.06;
    }
  }

  private animate(dt: number, time: number, moveSpeed: number, player: Player) {
    const st = this.state;
    const a = this.attack;
    let targetLegAmp = this.anim.legAmp;
    // --- state-driven pose targets ---------------------------------------
    if (st === 'dormant' || st === 'return') {
      if (st === 'dormant') this.animIdle(time);
    } else if (st === 'intro') {
      const p = clamp01(this.introTime / 2.15);
      const open = smoothstep(0.08, 0.25, p) * (1 - smoothstep(0.82, 1.0, p));
      this.anim.pitch = -0.11 * open + 0.015;
      this.anim.bodyY = 0.07 * open;
      this.anim.neckX = 0.08 - 0.48 * open;
      this.anim.headX = -0.16 * open;
      this.anim.jaw = 0.06 + (0.58 + Math.sin(time * 26) * 0.07) * open;
      this.anim.frontLift = -0.18 * open;
      this.anim.legAmp = 0.01; this.anim.roll = Math.sin(time * 23) * 0.006 * open; this.anim.lowerBend = 0.12 * open;
    } else if (st === 'enrage') {
      const p = clamp01(this.enrageTime / 1.75);
      const open = smoothstep(0.05, 0.25, p) * (1 - smoothstep(0.82, 1.0, p));
      this.anim.pitch = -0.14 * open; this.anim.bodyY = 0.11 * open;
      this.anim.neckX = 0.08 - 0.45 * open; this.anim.headX = -0.2 * open;
      this.anim.jaw = 0.06 + (0.62 + Math.sin(time * 29) * 0.08) * open;
      this.anim.frontLift = -0.15 * open; this.anim.roll = Math.sin(time * 34) * 0.014 * open; this.anim.legAmp = 0.02; this.anim.lowerBend = 0.15;
    } else if (st === 'stagger') {
      const p = 1 - clamp01(this.staggerTimer / 1.55);
      const shake = Math.sin(time * 22) * 0.025 * (1 - p);
      this.anim.pitch = 0.16; this.anim.bodyY = -0.14; this.anim.roll = 0.1 * Math.sin(p * Math.PI) + shake;
      this.anim.neckX = 0.34; this.anim.headX = 0.2; this.anim.jaw = 0.28 + Math.sin(time * 8) * 0.06;
      this.anim.legAmp = 0.01; this.anim.lowerBend = 0.35 * Math.sin(p * Math.PI); this.anim.frontLift = 0;
    } else if (st === 'dead') {
      const p = clamp01(this.deadTime / 1.9);
      this.anim.pitch = 0.24 * p; this.anim.bodyY = -1.15 * p; this.anim.roll = 0.92 * p;
      this.anim.neckX = 0.42 * p + 0.08; this.anim.headX = 0.28 * p; this.anim.jaw = 0.06 + 0.3 * p;
      this.anim.frontLift = 0.1 * p; this.anim.legAmp = 0.01; this.anim.lowerBend = 0.45 * p;
    } else if (st === 'attack' && a) {
      if (a.kind === 'slam') this.animForSlam(a, time);
      else if (a.kind === 'charge') {
        const w = clamp01(a.t / a.windup);
        if (a.t < a.windup) {
          this.anim.pitch = 0.17 * w; this.anim.bodyY = -0.14 * w; this.anim.roll = 0;
          this.anim.neckX = 0.28 * w + 0.08; this.anim.headX = 0.05; this.anim.jaw = 0.08 + 0.15 * w;
          this.anim.legAmp = 0.05; this.anim.lowerBend = 0.46 * w; this.anim.frontLift = 0.05;
          this.walkPhase += dt * 3;
        } else if (a.t < a.windup + a.active) {
          this.anim.pitch = 0.15; this.anim.bodyY = Math.abs(Math.sin(this.walkPhase * 2)) * 0.12;
          this.anim.neckX = 0.32; this.anim.headX = 0.08; this.anim.jaw = 0.2 + 0.12 * Math.sin(time * 15);
          this.anim.legAmp = 0.92; this.anim.lowerBend = 0.25; this.anim.frontLift = 0; this.anim.roll = Math.sin(this.walkPhase) * 0.035;
        } else {
          const r = clamp01((a.t - a.windup - a.active) / a.recovery);
          this.anim.pitch = lerp(0.12, 0.035, easeOutCubic(r)); this.anim.bodyY = lerp(-0.08, 0, r);
          this.anim.neckX = 0.16; this.anim.headX = -0.04; this.anim.jaw = 0.1; this.anim.legAmp = lerp(.4, .05, r); this.anim.lowerBend = lerp(.3, .1, r);
          this.anim.roll = 0; this.anim.frontLift = 0;
        }
      } else if (a.kind === 'breath') {
        const w = clamp01(a.t / a.windup);
        if (a.t < a.windup) {
          this.anim.pitch = -0.08 * w; this.anim.bodyY = 0.06 * w; this.anim.roll = Math.sin(time * 22) * 0.008 * w;
          this.anim.neckX = 0.08 - 0.36 * w; this.anim.headX = -0.12 * w;
          this.anim.jaw = 0.06 + 0.28 * w + Math.sin(time * 25) * 0.03 * w;
          this.anim.legAmp = 0.02; this.anim.lowerBend = 0.15 * w; this.anim.frontLift = -0.06 * w;
        } else if (a.t < a.windup + a.active) {
          this.anim.pitch = -0.05; this.anim.bodyY = 0.03; this.anim.roll = Math.sin(time * 17) * 0.012;
          this.anim.neckX = -0.22 + Math.sin(time * 6.0) * 0.045; this.anim.headX = -0.06 + Math.sin(time * 7.3) * 0.03;
          this.anim.jaw = 0.54 + Math.sin(time * 18) * 0.07;
          this.anim.legAmp = 0.03; this.anim.lowerBend = 0.2; this.anim.frontLift = -0.05;
        } else {
          const r = clamp01((a.t - a.windup - a.active) / a.recovery);
          this.anim.pitch = lerp(-0.04, 0.035, r); this.anim.bodyY = lerp(0.03, 0, r); this.anim.roll = 0;
          this.anim.neckX = lerp(-0.16, 0.1, r); this.anim.headX = 0; this.anim.jaw = lerp(.45, .07, r);
          this.anim.legAmp = .04; this.anim.lowerBend = .12; this.anim.frontLift = 0;
        }
      } else if (a.kind === 'tail') {
        const w = clamp01(a.t / a.windup);
        if (a.t < a.windup) {
          this.anim.pitch = lerp(0.04, -0.045, w * w); this.anim.roll = 0.055 * w; this.anim.bodyY = 0.035 * w;
          this.anim.neckX = 0.16; this.anim.headX = -0.02; this.anim.jaw = 0.14 + Math.sin(time * 14) * 0.04;
          this.anim.legAmp = 0.02; this.anim.lowerBend = 0.2; this.anim.frontLift = 0.02;
        } else {
          const r = clamp01((a.t - a.windup) / a.active);
          this.anim.pitch = 0.015; this.anim.roll = 0.09 * Math.sin(r * Math.PI); this.anim.bodyY = 0.02;
          this.anim.neckX = 0.14; this.anim.headX = 0; this.anim.jaw = 0.18;
          this.anim.legAmp = 0.02; this.anim.lowerBend = 0.22; this.anim.frontLift = 0;
        }
      }
    }
    // if movement hasn't overridden (e.g. chase handled in animForWalk), apply smoothed pose
    const off = 1 - Math.exp(-11 * dt);
    this.bodyG.position.y = lerp(this.bodyG.position.y, this.anim.bodyY, off);
    this.bodyG.rotation.x = lerp(this.bodyG.rotation.x, this.anim.pitch, off);
    this.bodyG.rotation.z = lerp(this.bodyG.rotation.z, this.anim.roll, off);
    // short, readable mass recoil on every connect — stronger for heavy strikes
    this.hitRecoil = Math.max(0, this.hitRecoil - dt * 4.8);
    if (this.hitRecoil > 0) {
      const rec = this.hitRecoil * this.hitRecoil;
      this.bodyG.position.z = -rec * 0.48;
      this.bodyG.rotation.x -= this.hitRecoil * 0.055;
      this.bodyG.position.x = Math.sin(time * 72) * this.hitRecoil * 0.06;
    } else if (this.bodyG.position.z !== 0) {
      this.bodyG.position.z = 0; this.bodyG.position.x = 0;
    }

    // neck & head
    this.neckG.rotation.x = lerp(this.neckG.rotation.x, this.anim.neckX, 1 - Math.exp(-9 * dt));
    this.neckG.rotation.z = lerp(this.neckG.rotation.z, -this.anim.roll * 0.35, 1 - Math.exp(-8 * dt));
    this.headG.rotation.x = lerp(this.headG.rotation.x, this.anim.headX, 1 - Math.exp(-9 * dt));
    const dx = player.pos.x - this.pos.x, dz = player.pos.z - this.pos.z;
    const localYaw = Math.atan2(dx * Math.cos(this.facingYaw) - dz * Math.sin(this.facingYaw), dx * Math.sin(this.facingYaw) + dz * Math.cos(this.facingYaw));
    const lookTarget = (st === 'dormant' || st === 'return' || st === 'dead') ? 0 : clamp(localYaw, -0.38, 0.38);
    this.headG.rotation.y = lerp(this.headG.rotation.y, lookTarget, 1 - Math.exp(-4 * dt));
    this.jawG.rotation.x = lerp(this.jawG.rotation.x, this.anim.jaw, 1 - Math.exp(-12 * dt));

    // legs
    for (const leg of this.legs) {
      const s = Math.sin(this.walkPhase + leg.offset);
      const c = Math.cos(this.walkPhase + leg.offset);
      const lift = leg.front ? this.anim.frontLift : 0;
      const targetUpper = s * this.anim.legAmp + lift;
      const targetLower = Math.max(0, c) * this.anim.legAmp * 0.55 + this.anim.lowerBend + (leg.front ? -lift * 0.3 : 0);
      leg.g.rotation.x = lerp(leg.g.rotation.x, targetUpper, 1 - Math.exp(-11 * dt));
      leg.lower.rotation.x = lerp(leg.lower.rotation.x, targetLower, 1 - Math.exp(-11 * dt));
      leg.paw.rotation.x = lerp(leg.paw.rotation.x, -targetLower * 0.25, 1 - Math.exp(-10 * dt));
    }

    // tail
    const tailBaseTarget = (st === 'attack' && this.attack?.kind === 'tail') ? this.tailSweep : 0;
    if (st === 'attack' && this.attack?.kind === 'tail') {
      this.tailBaseG.rotation.y = tailBaseTarget;
    } else {
      this.tailBaseG.rotation.y = lerp(this.tailBaseG.rotation.y, Math.sin(time * 1.5) * 0.12, 1 - Math.exp(-4 * dt));
    }
    for (let i = 0; i < this.tailSegs.length; i++) {
      const target = Math.sin(time * 2.0 - i * 0.85) * (0.08 + i * 0.028) * (st === 'attack' && this.attack?.kind === 'tail' ? 0.25 : 1);
      this.tailSegs[i].rotation.y = lerp(this.tailSegs[i].rotation.y, target, 1 - Math.exp(-5 * dt));
      this.tailSegs[i].rotation.x = lerp(this.tailSegs[i].rotation.x, Math.sin(time * 1.3 - i * 0.7) * 0.04, 1 - Math.exp(-4 * dt));
    }

    // pose correction for rear-up/slam: front legs pivot with body automatically; lower legs bend a bit more
    // emissive & material pulses
    const deadFade = st === 'dead' ? 1 - clamp01(this.deadTime / 2.0) : 1;
    const heat = (this.phase - 1) * 0.7;
    const enragePulse = st === 'enrage' ? 1.5 : 0;
    this.moltenMat.emissiveIntensity = (2.6 + heat * 1.1 + enragePulse + Math.sin(time * 5.2) * 0.28) * deadFade;
    this.eyeMat.emissiveIntensity = ((this.phase === 1 ? 4.4 : this.phase === 2 ? 5.2 : 6.2) + Math.sin(time * 3.4) * 0.35) * deadFade;
    this.coreLight.intensity = (this.phase === 1 ? 46 : this.phase === 2 ? 72 : 108) * (0.86 + Math.sin(time * 7.1) * 0.1 + (st === 'enrage' ? 0.4 : 0)) * deadFade;
    if (this.hitFlash > 0) {
      const f = this.hitFlash / 0.09;
      for (const m of this.flashMats) { m.emissive.setRGB(1, 0.22, 0.07); m.emissiveIntensity = f * 0.055; }
      this.flashState = true;
    } else if (this.flashState) {
      for (const m of this.flashMats) { m.emissive.setRGB(0, 0, 0); m.emissiveIntensity = 0; }
      this.flashState = false;
    }
    void targetLegAmp;
  }
}
