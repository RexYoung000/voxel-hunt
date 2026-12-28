import * as THREE from 'three';
import { clamp, clamp01, damp, dampAngle, easeInOutQuad, lerp, RNG, sampleTrack, smoothstep, TAU } from '../core/Utils';
import type { World } from '../world/World';
import type { Effects } from '../effects/Effects';
import type { AudioEngine } from '../core/Audio';

export type PlayerState = 'idle' | 'run' | 'sprint' | 'attack' | 'charge' | 'heavy' | 'roll' | 'heal' | 'dead' | 'victory';

export interface PlayerAttackInfo {
  kind: 'light' | 'heavy';
  step: number;
  charged: boolean;
  power: number;
}

export interface PlayerCallbacks {
  onAttack(info: PlayerAttackInfo): void;
  onFootstep(water: boolean, sprint: boolean): void;
  onDamaged(amount: number, fatal: boolean): void;
  onHeal(amount: number): void;
  onNotice(text: string): void;
}

export interface PlayerEnv {
  moveX: number; moveZ: number;
  runHeld: boolean;
  lightPressed: boolean;
  heavyHeld: boolean;
  dodgePressed: boolean;
  potionPressed: boolean;
  aimYaw: number;
  lockOn: boolean;
  allowInput: boolean;
}

interface Pose {
  ty: number; tp: number; tr: number;
  arx: number; arz: number; alx: number; alz: number;
  wx: number; wz: number;
  ll: number; lr: number; llz: number; lrz: number;
  hx: number; hy: number; by: number;
}
type PoseKey = Partial<Pose> & { t: number };

const BASE: Pose = {
  ty: 0, tp: 0, tr: 0, arx: -0.45, arz: 0.12, alx: 0.06, alz: -0.08,
  wx: -1.12, wz: 0.12, ll: 0, lr: 0, llz: 0, lrz: 0, hx: 0.02, hy: 0, by: 0,
};
const K = (t: number, p: Partial<Pose> = {}): PoseKey => ({ t, ...BASE, ...p });

const LIGHT_TRACKS: { duration: number; hitTime: number; lunge: number; keys: PoseKey[] }[] = [
  {
    duration: 0.5, hitTime: 0.235, lunge: 0.72,
    keys: [
      K(0),
      K(0.28, { ty: 0.95, tp: -0.06, tr: -0.04, arx: -1.5, arz: 0.86, wx: -0.55, wz: -0.18, alx: 0.55, alz: -0.25, ll: -0.26, lr: 0.24, by: -0.06, hy: -0.3 }),
      K(0.53, { ty: -0.92, tp: 0.1, tr: 0.06, arx: -1.45, arz: -0.38, wx: 0.18, wz: 0.12, alx: -0.32, alz: -0.4, ll: -0.2, lr: 0.34, by: -0.08, hy: -0.15 }),
      K(0.76, { ty: -0.45, tp: 0.04, arx: -1.2, arz: -0.1, wx: -0.25, wz: 0.1, ll: -0.1, lr: 0.15, by: -0.03 }),
      K(1),
    ],
  },
  {
    duration: 0.47, hitTime: 0.215, lunge: 0.62,
    keys: [
      K(0, { ty: -0.3, tp: 0.03, arx: -1.2, arz: -0.1, wx: -0.4, wz: 0.1 }),
      K(0.27, { ty: -1.0, tp: 0.05, arx: -1.45, arz: -0.52, wx: -0.1, wz: -0.15, alx: 0.25, alz: 0.12, ll: 0.2, lr: -0.2, hy: 0.3, by: -0.04 }),
      K(0.52, { ty: 1.0, tp: -0.06, arx: -1.4, arz: 0.86, wx: 0.15, wz: 0.12, alx: -0.42, alz: -0.3, ll: 0.14, lr: 0.26, hy: 0.15, by: -0.07 }),
      K(0.76, { ty: 0.42, tp: 0.03, arx: -1.15, arz: 0.22, wx: -0.3, wz: 0.1, ll: 0.08, lr: 0.1, by: -0.03 }),
      K(1),
    ],
  },
  {
    duration: 0.67, hitTime: 0.32, lunge: 1.05,
    keys: [
      K(0, { ty: 0.2, tp: 0.02, arx: -1.1, arz: 0.2, wx: -0.35 }),
      K(0.33, { ty: 0.62, tp: -0.32, arx: -2.66, arz: 0.42, wx: 0.45, wz: 0.12, alx: -0.9, alz: -0.35, ll: -0.24, lr: 0.3, by: 0.28, hx: -0.2 }),
      K(0.54, { ty: -0.35, tp: 0.35, arx: -0.72, arz: -0.2, wx: 0.78, wz: 0.04, alx: 0.22, alz: -0.2, ll: -0.4, lr: 0.45, by: -0.14, hx: 0.1 }),
      K(0.78, { ty: -0.15, tp: 0.1, arx: -0.8, arz: -0.05, wx: 0.1, wz: 0.1, ll: -0.18, lr: 0.2, by: -0.04 }),
      K(1),
    ],
  },
];
const HEAVY_TRACK: { duration: number; hitTime: number; lunge: number; keys: PoseKey[] } = {
  duration: 0.86, hitTime: 0.34, lunge: 1.35,
  keys: [
    K(0, { ty: 0.7, tp: -0.14, tr: -0.04, arx: -2.5, arz: 0.47, wx: 0.52, wz: 0.1, alx: -1.1, alz: 0.1, ll: -0.28, lr: 0.3, hx: -0.08, hy: -0.15, by: -0.1 }),
    K(0.25, { ty: 1.0, tp: -0.27, tr: -0.08, arx: -2.55, arz: 0.58, wx: 0.55, wz: 0.12, alx: -1.3, alz: 0.2, ll: -0.3, lr: 0.32, by: 0.12, hx: -0.12, hy: -0.2 }),
    K(0.45, { ty: -0.95, tp: 0.33, tr: 0.08, arx: -0.78, arz: -0.34, wx: 0.78, wz: 0.03, alx: 0.3, alz: -0.25, ll: -0.38, lr: 0.45, by: -0.18, hy: 0.1 }),
    K(0.7, { ty: -0.48, tp: 0.12, arx: -1.0, arz: -0.1, wx: 0.1, wz: 0.1, ll: -0.2, lr: 0.24, by: -0.06 }),
    K(1),
  ],
};

const unitBox = new THREE.BoxGeometry(1, 1, 1);

export class Player {
  readonly root = new THREE.Group();
  readonly pos = new THREE.Vector3();
  private rollG = new THREE.Group();
  private modelG = new THREE.Group();
  private torso = new THREE.Group();
  private headG = new THREE.Group();
  private armL = new THREE.Group();
  private armR = new THREE.Group();
  private weaponG = new THREE.Group();
  private legL = new THREE.Group();
  private legR = new THREE.Group();
  private capeSegs: THREE.Group[] = [];
  private scarfTails: THREE.Group[] = [];
  private emblem!: THREE.Mesh;
  private rng = new RNG('hunter-rig-17');

  // stats
  maxHp = 120; hp = 120;
  maxStamina = 100; stamina = 100;
  potions = 3;
  state: PlayerState = 'idle';
  stateTime = 0;
  heavyPower = 0;
  heavyCharging = false;
  facingYaw = Math.PI;
  invulnerable = 0;
  hurtInvuln = 0;
  comboTimer = 0;
  comboStep = -1;
  comboQueued = false;
  private attackStep = 0;
  private attackHitDone = false;
  private attackPower = 0;
  private attackDef = LIGHT_TRACKS[0];
  private attackHeavy = false;
  private attackLungeLeft = 0;
  private lungeDoneTime = 0.3;
  private rollDir = new THREE.Vector2();
  private rollDistance = 0;
  private healApplied = false;
  private regenDelay = 0;
  private prevHeavy = false;
  private stepAcc = 0;
  private cur: Pose = { ...BASE };
  private runPhase = 0;
  private knockX = 0;
  private knockZ = 0;
  private chargeTick = 0;
  private world: World;
  private effects: Effects;
  private audio: AudioEngine;
  private callbacks: PlayerCallbacks;
  private bodyMats: { cloth: THREE.MeshStandardMaterial; gold: THREE.MeshStandardMaterial };

  constructor(scene: THREE.Scene, world: World, effects: Effects, audio: AudioEngine, callbacks: PlayerCallbacks) {
    this.world = world; this.effects = effects; this.audio = audio; this.callbacks = callbacks;
    this.root.name = 'hunter';
    this.root.add(this.rollG);
    this.rollG.position.y = 1.12;
    this.rollG.add(this.modelG);
    this.modelG.position.y = -1.12;

    const M = {
      armor: new THREE.MeshStandardMaterial({ color: 0x2e3b45, roughness: 0.4, metalness: 0.68 }),
      armorDark: new THREE.MeshStandardMaterial({ color: 0x1b242c, roughness: 0.46, metalness: 0.6 }),
      armorLight: new THREE.MeshStandardMaterial({ color: 0x60717a, roughness: 0.36, metalness: 0.72 }),
      gold: new THREE.MeshStandardMaterial({ color: 0xc79d55, roughness: 0.3, metalness: 0.88 }),
      leather: new THREE.MeshStandardMaterial({ color: 0x5a3a28, roughness: 0.82, metalness: 0.04 }),
      cloth: new THREE.MeshStandardMaterial({ color: 0x8e2c24, roughness: 0.86, metalness: 0.02 }),
      clothDark: new THREE.MeshStandardMaterial({ color: 0x62201c, roughness: 0.9 }),
      clothLight: new THREE.MeshStandardMaterial({ color: 0xb44431, roughness: 0.82 }),
      fur: new THREE.MeshStandardMaterial({ color: 0xcabda3, roughness: 0.95 }),
      skin: new THREE.MeshStandardMaterial({ color: 0xb98262, roughness: 0.78 }),
      blade: new THREE.MeshStandardMaterial({ color: 0xc5d4d7, roughness: 0.22, metalness: 0.95 }),
      edge: new THREE.MeshStandardMaterial({ color: 0xcffcf7, emissive: 0x4bd9c7, emissiveIntensity: 0.55, roughness: 0.22, metalness: 0.7 }),
      gem: new THREE.MeshStandardMaterial({ color: 0x8ffce8, emissive: 0x45e8d0, emissiveIntensity: 1.7, roughness: 0.25 }),
      eye: new THREE.MeshStandardMaterial({ color: 0x151313, roughness: 0.4 }),
    };
    this.bodyMats = { cloth: M.cloth, gold: M.gold };

    const add = (parent: THREE.Object3D, mat: THREE.Material, w: number, h: number, d: number, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0) => {
      const m = new THREE.Mesh(unitBox, mat);
      m.scale.set(w, h, d); m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
      m.castShadow = true; m.receiveShadow = true;
      parent.add(m);
      return m;
    };

    // ---------- torso & armour -------------------------------------------
    this.torso.position.y = 1.02;
    this.modelG.add(this.torso);
    add(this.torso, M.leather, 0.62, 0.3, 0.41, 0, 0.1, 0);                         // waist
    add(this.torso, M.armor, 0.78, 0.68, 0.46, 0, 0.46, 0);                           // cuirass
    add(this.torso, M.armorLight, 0.52, 0.3, 0.09, 0, 0.55, 0.26);                     // breastplate
    add(this.torso, M.gold, 0.3, 0.06, 0.11, 0, 0.66, 0.275);                          // trim
    add(this.torso, M.gem, 0.1, 0.14, 0.06, 0, 0.51, 0.315);                           // chest gem
    add(this.torso, M.leather, 0.74, 0.1, 0.49, 0, 0.16, 0);                           // belt
    add(this.torso, M.gold, 0.18, 0.16, 0.07, 0, 0.16, 0.255);                         // buckle
    add(this.torso, M.fur, 0.96, 0.2, 0.58, 0, 0.84, 0);                               // fur collar
    add(this.torso, M.fur, 0.36, 0.16, 0.24, -0.32, 0.92, 0.1, 0.05, 0.2, -0.1);
    add(this.torso, M.fur, 0.3, 0.13, 0.22, 0.36, 0.93, 0.08, -0.05, -0.25, 0.12);
    // tassets / cloth skirt
    add(this.torso, M.cloth, 0.3, 0.42, 0.07, 0, -0.12, 0.225, 0.08, 0, 0);
    add(this.torso, M.gold, 0.3, 0.05, 0.085, 0, -0.33, 0.245, 0.08, 0, 0);
    add(this.torso, M.cloth, 0.26, 0.42, 0.31, -0.31, -0.09, 0.02, 0, 0, 0.12);
    add(this.torso, M.cloth, 0.26, 0.42, 0.31, 0.31, -0.09, 0.02, 0, 0, -0.12);
    add(this.torso, M.armorDark, 0.28, 0.12, 0.34, -0.31, 0.08, 0.02);
    add(this.torso, M.armorDark, 0.28, 0.12, 0.34, 0.31, 0.08, 0.02);
    // pauldrons
    for (const s of [-1, 1]) {
      add(this.torso, M.armorDark, 0.38, 0.34, 0.56, s * 0.6, 0.83, 0);
      add(this.torso, M.armorLight, 0.3, 0.14, 0.62, s * 0.62, 0.98, 0);
      add(this.torso, M.gold, 0.07, 0.36, 0.58, s * 0.8, 0.83, 0);
      add(this.torso, M.fur, 0.32, 0.1, 0.55, s * 0.57, 0.68, 0);
      add(this.torso, M.armorLight, 0.09, 0.22, 0.09, s * 0.82, 1.06, -0.05, 0, 0, s * -0.25);
    }

    // ---------- head / hood / circlet ------------------------------------
    this.headG.position.set(0, 1.02, 0);
    this.torso.add(this.headG);
    add(this.headG, M.skin, 0.4, 0.4, 0.4, 0, 0.16, 0);
    add(this.headG, M.armorDark, 0.48, 0.2, 0.48, 0, 0.42, -0.02);
    add(this.headG, M.armor, 0.52, 0.12, 0.52, 0, 0.3, -0.04);
    add(this.headG, M.armorDark, 0.1, 0.34, 0.42, -0.25, 0.26, -0.01);
    add(this.headG, M.armorDark, 0.1, 0.34, 0.42, 0.25, 0.26, -0.01);
    add(this.headG, M.armor, 0.44, 0.1, 0.1, 0, 0.34, 0.2);
    add(this.headG, M.gold, 0.47, 0.055, 0.5, 0, 0.385, -0.03);
    add(this.headG, M.gem, 0.11, 0.13, 0.07, 0, 0.43, 0.235);
    add(this.headG, M.eye, 0.085, 0.045, 0.03, -0.105, 0.235, 0.207);
    add(this.headG, M.eye, 0.085, 0.045, 0.03, 0.105, 0.235, 0.207);
    add(this.headG, M.clothDark, 0.43, 0.12, 0.07, 0, 0.035, 0.205);                   // face wrap
    add(this.headG, M.skin, 0.31, 0.095, 0.05, 0, 0.095, 0.215);                       // jaw
    // swept crest / feather-horn accent
    add(this.headG, M.gold, 0.085, 0.3, 0.14, 0.0, 0.55, -0.04, -0.35, 0, 0);
    add(this.headG, M.armorLight, 0.07, 0.32, 0.22, 0.0, 0.7, -0.16, -0.6, 0, 0);
    add(this.headG, M.fur, 0.12, 0.08, 0.13, 0.0, 0.52, 0.04);
    add(this.headG, M.gold, 0.1, 0.19, 0.1, -0.29, 0.57, -0.05, -0.25, 0, -0.55);
    add(this.headG, M.clothLight, 0.08, 0.26, 0.07, 0.29, 0.56, -0.08, -0.35, 0, 0.6);

    // ---------- arms ------------------------------------------------------
    this.armL.position.set(-0.55, 0.77, 0);
    this.armR.position.set(0.55, 0.77, 0);
    this.torso.add(this.armL, this.armR);
    for (const [arm, side, mat] of [[this.armL, -1, M.armorDark], [this.armR, 1, M.armorDark]] as const) {
      add(arm, mat, 0.25, 0.5, 0.28, 0, -0.3, 0);
      add(arm, M.armor, 0.3, 0.3, 0.35, 0, -0.67, 0.03);
      add(arm, M.gold, 0.315, 0.07, 0.37, 0, -0.52, 0.025);
      add(arm, M.leather, 0.21, 0.14, 0.24, 0, -0.85, 0.07);
      add(arm, M.armorLight, 0.12, 0.18, 0.42, side * 0.11, -0.27, 0);
    }
    // right hand + greatsword
    this.weaponG.position.set(0, -0.86, 0.08);
    this.armR.add(this.weaponG);
    add(this.weaponG, M.leather, 0.11, 0.62, 0.11, 0, 0.06, 0);
    add(this.weaponG, M.gold, 0.11, 0.07, 0.13, 0, 0.32, 0);
    add(this.weaponG, M.gold, 0.11, 0.07, 0.13, 0, -0.2, 0);
    add(this.weaponG, M.armorDark, 0.28, 0.24, 0.26, 0, -0.4, 0);                        // pommel weight
    add(this.weaponG, M.gold, 0.76, 0.13, 0.22, 0, 0.41, 0);                             // guard
    add(this.weaponG, M.gold, 0.22, 0.19, 0.27, -0.37, 0.41, 0);
    add(this.weaponG, M.gold, 0.22, 0.19, 0.27, 0.37, 0.41, 0);
    add(this.weaponG, M.gem, 0.16, 0.16, 0.28, 0, 0.43, 0);
    add(this.weaponG, M.blade, 0.46, 1.55, 0.15, 0, 1.25, 0);
    add(this.weaponG, M.blade, 0.36, 1.05, 0.15, 0, 2.45, 0);
    add(this.weaponG, M.blade, 0.22, 0.36, 0.15, 0, 3.05, 0);
    add(this.weaponG, M.armorLight, 0.54, 0.12, 0.2, 0, 0.52, 0);                        // blade collar
    add(this.weaponG, M.edge, 0.065, 2.3, 0.17, 0.235, 1.65, 0);
    add(this.weaponG, M.edge, 0.055, 1.0, 0.17, 0.185, 2.45, 0);
    add(this.weaponG, M.edge, 0.05, 0.34, 0.17, 0.115, 3.04, 0);
    add(this.weaponG, M.gem, 0.07, 1.2, 0.04, -0.04, 1.36, 0.09);
    add(this.weaponG, M.gold, 0.11, 0.34, 0.18, -0.15, 0.62, 0);
    add(this.weaponG, M.gold, 0.09, 0.24, 0.18, 0.16, 0.64, 0);

    // ---------- legs ------------------------------------------------------
    this.legL.position.set(-0.23, 1.02, 0);
    this.legR.position.set(0.23, 1.02, 0);
    this.modelG.add(this.legL, this.legR);
    for (const [leg, side] of [[this.legL, -1], [this.legR, 1]] as const) {
      add(leg, M.armorDark, 0.27, 0.44, 0.31, 0, -0.22, 0);
      add(leg, M.armor, 0.31, 0.3, 0.37, 0, -0.5, 0.035);
      add(leg, M.gold, 0.33, 0.065, 0.39, 0, -0.37, 0.035);
      add(leg, M.armorDark, 0.27, 0.26, 0.3, 0, -0.72, 0);
      add(leg, M.leather, 0.33, 0.27, 0.46, 0, -0.865, 0.07);
      add(leg, M.armorLight, 0.35, 0.1, 0.48, 0, -0.975, 0.075);
      add(leg, M.leather, 0.33, 0.13, 0.14, 0, -0.54, 0.21, 0.3, 0, 0);
      add(leg, M.gold, 0.09, 0.12, 0.07, side * 0.18, -0.48, 0.04);
    }

    // ---------- cape & scarf ---------------------------------------------
    let parent: THREE.Object3D = this.torso;
    let cy = 0.79, cz = -0.27;
    for (let i = 0; i < 3; i++) {
      const seg = new THREE.Group();
      seg.position.set(0, cy, cz);
      const w = 0.64 - i * 0.055, h = i === 2 ? 0.46 : 0.5;
      add(seg, i === 1 ? M.clothDark : M.cloth, w, h, 0.075, 0, -h * 0.48, 0);
      add(seg, M.gold, w * 0.96, 0.045, 0.085, 0, -h * 0.94, 0);
      if (i === 2) {
        add(seg, M.clothDark, w * 0.32, 0.17, 0.078, -w * 0.27, -h * 1.04, 0);
        add(seg, M.clothDark, w * 0.22, 0.12, 0.078, w * 0.22, -h * 1.0, 0);
      }
      parent.add(seg);
      this.capeSegs.push(seg);
      parent = seg;
      cy = -h * 0.95; cz = 0;
    }
    // emblem on the cape (gold diamond)
    this.emblem = add(this.capeSegs[0], M.gold, 0.22, 0.22, 0.04, 0, -0.28, 0.055, 0, 0, Math.PI / 4);
    add(this.torso, M.clothDark, 0.42, 0.15, 0.46, 0, 0.92, -0.01);                      // scarf wrap
    for (const [sx, rz] of [[0.16, 0.12], [-0.15, -0.1]] as const) {
      const tail = new THREE.Group();
      tail.position.set(sx, 0.88, -0.26);
      add(tail, M.clothLight, 0.17, 0.58, 0.065, 0, -0.29, 0);
      add(tail, M.clothDark, 0.17, 0.14, 0.07, 0, -0.65, 0);
      tail.rotation.z = rz;
      this.torso.add(tail);
      this.scarfTails.push(tail);
    }

    scene.add(this.root);
  }

  reset(pos: THREE.Vector3, facingYaw: number) {
    this.pos.copy(pos);
    const y = this.world.getHeight(pos.x, pos.z);
    this.pos.y = y;
    this.facingYaw = facingYaw;
    this.root.position.copy(this.pos); this.root.rotation.y = this.facingYaw;
    this.hp = this.maxHp; this.stamina = this.maxStamina; this.potions = 3;
    this.state = 'idle'; this.stateTime = 0; this.heavyPower = 0; this.heavyCharging = false;
    this.invulnerable = 0; this.hurtInvuln = 0; this.comboTimer = 0; this.comboStep = -1; this.comboQueued = false;
    this.knockX = this.knockZ = 0; this.stepAcc = 0; this.regenDelay = 0; this.prevHeavy = false;
    this.rollG.rotation.set(0, 0, 0); this.rollG.position.y = 1.12; this.modelG.position.y = -1.12;
    this.cur = { ...BASE };
    this.attackHeavy = false; this.attackStep = 0; this.attackHitDone = false;
    this.root.visible = true;
  }

  setVictory() {
    if (this.state === 'dead') return;
    this.state = 'victory'; this.stateTime = 0;
    this.rollG.rotation.set(0, 0, 0); this.rollG.position.y = 1.12;
  }

  /** Called by the game when the hunter is struck. Returns true if damage was applied. */
  applyDamage(amount: number, sourceX = 0, sourceZ = 0, knock = 7): boolean {
    if (this.state === 'dead' || this.state === 'victory') return false;
    if (this.invulnerable > 0 || this.hurtInvuln > 0) return false;
    this.hp = Math.max(0, this.hp - amount);
    this.hurtInvuln = 0.7;
    const dx = this.pos.x - sourceX, dz = this.pos.z - sourceZ;
    const dl = Math.hypot(dx, dz) || 1;
    this.knockX = (dx / dl) * knock; this.knockZ = (dz / dl) * knock;
    const fatal = this.hp <= 0;
    this.callbacks.onDamaged(amount, fatal);
    if (fatal) {
      this.state = 'dead'; this.stateTime = 0; this.heavyCharging = false;
    }
    return true;
  }

  heal(amount: number) {
    const before = this.hp;
    this.hp = Math.min(this.maxHp, this.hp + amount);
    return this.hp - before;
  }

  addStamina(amount: number) { this.stamina = clamp(this.stamina + amount, 0, this.maxStamina); }

  get moveSpeed() {
    return this.state === 'sprint' ? 9.5 : this.state === 'run' ? 6.4 : 0;
  }
  get facingX() { return Math.sin(this.facingYaw); }
  get facingZ() { return Math.cos(this.facingYaw); }
  get rollInvulnerable() { return this.state === 'roll' && this.stateTime < 0.4; }

  private notice(text: string) { this.callbacks.onNotice(text); }

  private aimAttack(env: PlayerEnv, mx: number, mz: number) {
    if (env.lockOn) return env.aimYaw;
    if (Math.hypot(mx, mz) > 0.25)return Math.atan2(mx, mz);
    return env.aimYaw;
  }

  private startLight(step: number, env: PlayerEnv, mx: number, mz: number) {
    this.attackHeavy = false;
    this.attackStep = step;
    this.attackDef = LIGHT_TRACKS[step];
    this.state = 'attack'; this.stateTime = 0; this.attackHitDone = false; this.comboQueued = false;
    this.attackLungeLeft = this.attackDef.lunge;
    this.facingYaw = this.aimAttack(env, mx, mz);
    this.audio.swish(false, false);
  }
  private startHeavy(env: PlayerEnv) {
    this.attackHeavy = true;
    this.attackDef = HEAVY_TRACK;
    this.state = 'heavy'; this.stateTime = 0; this.attackHitDone = false; this.comboQueued = false;
    this.attackLungeLeft = HEAVY_TRACK.lunge;
    this.facingYaw = this.aimAttack(env, 0, 0);
    this.audio.swish(true, this.heavyPower >= 0.68);
  }
  private startCharge(env: PlayerEnv, mx: number, mz: number) {
    this.state = 'charge'; this.stateTime = 0; this.heavyPower = 0; this.heavyCharging = true;
    this.chargeTick = 0;
    this.facingYaw = this.aimAttack(env, mx, mz);
    this.audio.chargeTick(0);
  }
  private tryDodge(env: PlayerEnv, mx: number, mz: number) {
    if (!['idle', 'run', 'sprint', 'charge', 'heal'].includes(this.state)) return false;
    if (this.stamina < 22) { this.notice('耐力不足 · 无法闪避'); return false; }
    let dx = mx, dz = mz;
    const mag = Math.hypot(dx, dz);
    if (mag < 0.15) { dx = -Math.sin(this.facingYaw); dz = -Math.cos(this.facingYaw); }
    else { dx /= mag; dz /= mag; }
    this.stamina -= 22; this.regenDelay = 0.85;
    this.state = 'roll'; this.stateTime = 0; this.heavyCharging = false;
    this.rollDir.set(dx, dz);
    this.invulnerable = 0.4;
    this.audio.swish(false, false);
    this.effects.dust(new THREE.Vector3(this.pos.x, this.pos.y, this.pos.z), 4, 0.9, '#c5b28f');
    return true;
  }
  private startHeal() {
    this.state = 'heal'; this.stateTime = 0; this.healApplied = false;
    this.potions = Math.max(0, this.potions - 1);
  }

  update(dt: number, time: number, env: PlayerEnv) {
    if (dt <= 0) return;
    this.stateTime += dt;
    this.comboTimer = Math.max(0, this.comboTimer - dt);
    if (this.comboTimer <= 0 && (this.state === 'idle' || this.state === 'run' || this.state === 'sprint')) this.comboStep = -1;
    this.invulnerable = Math.max(0, this.invulnerable - dt);
    this.hurtInvuln = Math.max(0, this.hurtInvuln - dt);
    this.regenDelay = Math.max(0, this.regenDelay - dt);

    let mx = env.moveX, mz = env.moveZ;
    const mlen = Math.hypot(mx, mz);
    if (mlen > 0.001) { mx /= mlen; mz /= mlen; }
    const moving = mlen > 0.08;
    const active = env.allowInput && this.state !== 'dead' && this.state !== 'victory';

    // ---------------- action edges ----------------------------------------
    if (active) {
      let dodged = false;
      if (env.dodgePressed) dodged = this.tryDodge(env, mx, mz);
      if (!dodged && this.state === 'attack') {
        const prog = this.stateTime / this.attackDef.duration;
        if (env.dodgePressed && !this.attackHeavy && prog > 0.78 && this.stamina >= 22) {
          // late-cancel recovery into a dodge, preserving combo feel
          this.state = 'idle';
          dodged = this.tryDodge(env, mx, mz);
        }
      }
      if (!dodged) {
        if (env.potionPressed) {
          if (this.potions <= 0) this.notice('炎晶药剂已用尽');
          else if (this.hp >= this.maxHp - 0.5) this.notice('生命值已满');
          else if (this.state === 'idle' || this.state === 'run' || this.state === 'sprint') this.startHeal();
        }
        if (env.lightPressed) {
          if (this.state === 'idle' || this.state === 'run' || this.state === 'sprint') {
            const next = (this.comboTimer > 0 && this.comboStep >= 0 && this.comboStep < 2) ? this.comboStep + 1 : 0;
            this.startLight(next, env, mx, mz);
          } else if (this.state === 'attack' && !this.attackHeavy && this.attackStep < 2) {
            const prog = this.stateTime / this.attackDef.duration;
            if (prog > 0.28) this.comboQueued = true;
          }
        }
        if (env.heavyHeld && (this.state === 'idle' || this.state === 'run' || this.state === 'sprint')) {
          if (this.stamina >= 15) this.startCharge(env, mx, mz);
          else this.notice('耐力不足 · 无法蓄力');
        }
        if (this.state === 'charge') {
          this.heavyPower = clamp01(this.stateTime / 1.15);
          this.heavyCharging = true;
          const thresholds = [0.33, 0.66, 1.0];
          while (this.chargeTick < 3 && this.heavyPower >= thresholds[this.chargeTick]) {
            this.chargeTick++;
            this.audio.chargeTick(this.chargeTick / 3);
            if (this.chargeTick >= 3) {
              this.effects.burst(new THREE.Vector3(this.pos.x, this.pos.y + 1.4, this.pos.z), {
                count: 14, colors: ['#8ffff0', '#d9fff7', '#ffda8d'], speed: [1.5, 3.5], up: 2, size: [0.07, 0.18], life: [0.25, 0.5], gravity: 1.5,
              });
            }
          }
          if (!env.heavyHeld || this.stateTime > 2.35) {
            if (this.stamina >= 15) {
              this.stamina -= 15; this.regenDelay = 0.85; this.heavyCharging = false;
              this.startHeavy(env);
            } else {
              this.heavyCharging = false; this.state = 'idle'; this.notice('耐力不足 · 蓄力中断');
            }
          }
        }
      }
    }
    this.prevHeavy = env.heavyHeld;

    // ---------------- state timers ---------------------------------------
    let allowedMoveDir = true;
    if (this.state === 'attack' || this.state === 'heavy') {
      const def = this.attackDef;
      const prog = this.stateTime / def.duration;
      if (!this.attackHitDone && this.stateTime >= def.hitTime) {
        this.attackHitDone = true;
        if (this.attackHeavy) this.callbacks.onAttack({ kind: 'heavy', step: 0, charged: this.heavyPower >= 0.68, power: this.heavyPower });
        else this.callbacks.onAttack({ kind: 'light', step: this.attackStep, charged: false, power: 1 });
      }
      // optional early cancel into next light combo
      if (!this.attackHeavy && this.comboQueued && this.attackStep < 2 && prog > 0.7) {
        const next = this.attackStep + 1;
        this.startLight(next, env, mx, mz);
      } else if (prog >= 1) {
        if (!this.attackHeavy) { this.comboStep = this.attackStep; this.comboTimer = 0.74; }
        this.state = 'idle'; this.stateTime = 0; this.comboQueued = false;
      }
    } else if (this.state === 'roll') {
      if (this.stateTime >= 0.54) {
        this.state = 'idle'; this.stateTime = 0; this.rollG.rotation.x = 0; this.rollG.position.y = 1.12;
      }
    } else if (this.state === 'heal') {
      if (!this.healApplied && this.stateTime >= 0.42) {
        this.healApplied = true;
        const healed = this.heal(52);
        this.callbacks.onHeal(healed);
      }
      if (this.stateTime >= 0.78) { this.state = 'idle'; this.stateTime = 0; }
    }

    // ---------------- locomotion -----------------------------------------
    const prevX = this.pos.x, prevZ = this.pos.z;
    let speedNow = 0;
    if (this.state === 'idle' || this.state === 'run' || this.state === 'sprint') {
      if (moving) {
        const wantSprint = env.runHeld && active && this.stamina > 0.5;
        let speed = wantSprint ? 9.5 : 6.4;
        const water = this.world.isWaterAt(this.pos.x, this.pos.z);
        if (water) speed *= 0.74;
        if (wantSprint) {
          this.stamina = Math.max(0, this.stamina - 13 * dt);
          this.regenDelay = 0.55;
          this.state = 'sprint';
        } else {
          this.state = 'run';
        }
        this.pos.x += mx * speed * dt; this.pos.z += mz * speed * dt;
        speedNow = speed;
        if (env.lockOn) this.facingYaw = dampAngle(this.facingYaw, env.aimYaw, 11, dt);
        else this.facingYaw = dampAngle(this.facingYaw, Math.atan2(mx, mz), 14, dt);
      } else {
        this.state = 'idle';
        if (env.lockOn && active) this.facingYaw = dampAngle(this.facingYaw, env.aimYaw, 9, dt);
      }
    } else if (this.state === 'attack' || this.state === 'heavy') {
      const def = this.attackDef;
      const prog = this.stateTime / def.duration;
      const window = this.stateTime < def.duration * 0.34;
      if (window && this.attackLungeLeft > 0) {
        const lungeSpeed = def.lunge * 3.125 / def.duration;
        const stepDist = lungeSpeed * dt;
        this.pos.x += Math.sin(this.facingYaw) * stepDist; this.pos.z += Math.cos(this.facingYaw) * stepDist;
        this.attackLungeLeft = Math.max(0, this.attackLungeLeft - stepDist);
        allowedMoveDir = false;
      }
    } else if (this.state === 'charge') {
      if (active) this.facingYaw = dampAngle(this.facingYaw, env.lockOn ? env.aimYaw : (moving ? Math.atan2(mx, mz) : env.aimYaw), 12, dt);
      allowedMoveDir = false;
    } else if (this.state === 'roll') {
      const prog = clamp01(this.stateTime / 0.54);
      const sp = 9.4 * Math.pow(1 - prog, 0.55) + 1.0;
      this.pos.x += this.rollDir.x * sp * dt; this.pos.z += this.rollDir.y * sp * dt;
      allowedMoveDir = false;
    } else if (this.state === 'heal') {
      if (moving) {
        const speed = 2.5;
        this.pos.x += mx * speed * dt; this.pos.z += mz * speed * dt;
        speedNow = speed;
      }
      if (active) this.facingYaw = dampAngle(this.facingYaw, env.lockOn ? env.aimYaw : env.aimYaw, 6, dt);
      allowedMoveDir = false;
    }

    // knockback from monster hits
    if (Math.abs(this.knockX) + Math.abs(this.knockZ) > 0.01) {
      this.pos.x += this.knockX * dt; this.pos.z += this.knockZ * dt;
      const decay = Math.exp(-7 * dt);
      this.knockX *= decay; this.knockZ *= decay;
    }

    // collisions and terrain
    this.world.resolveCollisions(this.pos, 0.48);
    this.world.clampToWorld(this.pos);
    this.pos.y = damp(this.pos.y, this.world.getHeight(this.pos.x, this.pos.z), 22, dt);
    const targetY = this.world.getHeight(this.pos.x, this.pos.z);
    if (Math.abs(this.pos.y - targetY) > 2.2) this.pos.y = targetY;

    // regen & steps
    if (this.regenDelay <= 0 && this.state !== 'sprint' && this.state !== 'charge' && this.state !== 'roll' && this.state !== 'dead') {
      this.stamina = Math.min(this.maxStamina, this.stamina + 21 * dt);
    }
    const moved = Math.hypot(this.pos.x - prevX, this.pos.z - prevZ);
    if (moved > 0.001 && (this.state === 'run' || this.state === 'sprint')) {
      this.stepAcc += moved;
      const stride = this.state === 'sprint' ? 2.65 : 2.15;
      if (this.stepAcc > stride) {
        this.stepAcc -= stride;
        this.callbacks.onFootstep(this.world.isWaterAt(this.pos.x, this.pos.z), this.state === 'sprint');
      }
      this.runPhase += dt * (this.state === 'sprint' ? 16.6 : 11.4);
      this.lastSpeed = speedNow;
    } else if (this.state === 'idle') {
      this.lastSpeed = 0;
    }
    this.speedSmooth = damp(this.speedSmooth, speedNow, 8, dt);

    this.root.position.copy(this.pos);
    this.root.rotation.y = this.facingYaw;

    this.updateRig(dt, time, moving && active, speedNow);
  }

  private lastSpeed = 0;
  private speedSmooth = 0;

  private updateRig(dt: number, time: number, movingInput: boolean, speedNow: number) {
    const pose: Pose = { ...BASE };
    const isMoving = this.state === 'run' || this.state === 'sprint';
    const st = this.state;
    if (st === 'attack' || st === 'heavy') {
      const def = this.attackDef;
      const p = clamp01(this.stateTime / def.duration);
      for (const prop of Object.keys(BASE) as (keyof Pose)[]) pose[prop] = sampleTrack(def.keys, p, prop);
    } else if (st === 'charge') {
      const p = this.heavyPower;
      pose.ty = 0.66 + 0.14 * p; pose.tp = -0.1 - 0.14 * p; pose.tr = -0.04 + (p > 0.85 ? Math.sin(time * 32) * 0.008 : 0);
      pose.arx = -2.36 - 0.16 * p; pose.arz = 0.46; pose.wx = 0.43 + 0.18 * p; pose.wz = 0.1;
      pose.alx = -1.05 - 0.15 * p; pose.alz = 0.12; pose.ll = -0.28; pose.lr = 0.3;
      pose.by = -0.08 - 0.05 * p; pose.hx = -0.06 - 0.05 * p; pose.hy = -0.14;
    } else if (st === 'roll') {
      pose.tp = 0.42; pose.ll = -1.1; pose.lr = 0.8; pose.arx = -1.1; pose.arz = 0.3; pose.alx = -0.8; pose.alz = -0.25;
      pose.wx = -0.65; pose.wz = 0.05; pose.by = -0.05;
    } else if (st === 'heal') {
      const lift = Math.sin(clamp01(this.stateTime / 0.78) * Math.PI);
      pose.alx = -2.2; pose.alz = -0.58 * lift - 0.05; pose.arx = -0.35; pose.arz = 0.08; pose.wx = -1.18; pose.wz = 0.1;
      pose.hx = -0.22 * lift; pose.tp = -0.05 * lift; pose.by = 0.01;
    } else if (st === 'victory') {
      pose.arx = -2.95; pose.arz = 0.12; pose.wx = 0.15; pose.wz = 0;
      pose.alx = -2.68; pose.alz = -0.32; pose.ty = -0.12; pose.tp = -0.08; pose.hx = -0.22; pose.ll = -0.12; pose.lr = 0.12;
    } else if (st === 'dead') {
      pose.tp = 0.06; pose.ll = 0.25; pose.lr = -0.3; pose.alx = -1.0; pose.alz = -0.6; pose.arx = -0.9; pose.arz = 0.45;
      pose.wx = -0.5; pose.wz = 0.4; pose.by = 0.0;
    } else {
      // idle / run / sprint
      const amp = st === 'sprint' ? 1.02 : isMoving ? 0.8 : 0;
      const s = Math.sin(this.runPhase), c = Math.cos(this.runPhase);
      pose.ll = s * amp; pose.lr = -s * amp;
      pose.llz = st === 'idle' ? -0.03 : -0.015; pose.lrz = st === 'idle' ? 0.03 : 0.015;
      pose.alx = 0.06 - s * amp * 0.52; pose.alz = -0.08 - amp * 0.05;
      pose.arx = -0.45 + s * amp * 0.14; pose.arz = 0.12 + amp * 0.03; pose.wx = -1.12 + s * 0.035; pose.wz = 0.12 + s * amp * 0.05;
      pose.tp = (st === 'sprint' ? 0.2 : isMoving ? 0.105 : 0) + Math.sin(time * 1.55) * (isMoving ? 0.012 : 0.016);
      pose.ty = -s * amp * 0.065; pose.tr = s * amp * 0.022;
      pose.by = isMoving ? Math.abs(c) * 0.065 * amp : Math.sin(time * 1.7) * 0.014;
      pose.hx = 0.02 + Math.sin(time * 1.1) * 0.012; pose.hy = Math.sin(time * 0.37) * 0.05 * (1 - amp * 0.6);
      pose.alz += Math.sin(time * 1.4) * 0.012 * (1 - amp);
      pose.arz += Math.sin(time * 1.3 + 0.7) * 0.01 * (1 - amp);
    }

    const lambda = st === 'attack' || st === 'heavy' ? 28 : st === 'roll' ? 22 : 15;
    for (const key of Object.keys(BASE) as (keyof Pose)[]) this.cur[key] = damp(this.cur[key], pose[key], lambda, dt);
    this.torso.rotation.order = 'YXZ';
    this.torso.rotation.set(this.cur.tp, this.cur.ty, this.cur.tr);
    this.armR.rotation.x = this.cur.arx; this.armR.rotation.z = this.cur.arz;
    this.armL.rotation.x = this.cur.alx; this.armL.rotation.z = this.cur.alz;
    this.weaponG.rotation.x = this.cur.wx; this.weaponG.rotation.z = this.cur.wz;
    this.legL.rotation.x = this.cur.ll; this.legR.rotation.x = this.cur.lr;
    this.legL.rotation.z = this.cur.llz; this.legR.rotation.z = this.cur.lrz;
    this.headG.rotation.x = this.cur.hx; this.headG.rotation.y = this.cur.hy;
    this.modelG.position.y = -1.12 + this.cur.by;

    // rolling pivot, separate from pose damping
    if (st === 'roll') {
      const p = clamp01(this.stateTime / 0.54);
      this.rollG.rotation.x = easeInOutQuad(p) * TAU;
      this.rollG.position.y = 1.12 + Math.sin(p * Math.PI) * 0.24;
    } else if (st === 'dead') {
      this.rollG.rotation.x = damp(this.rollG.rotation.x, -1.38, 5.5, dt);
      this.rollG.position.y = damp(this.rollG.position.y, 0.72, 5.5, dt);
    } else {
      if (this.rollG.rotation.x !== 0) this.rollG.rotation.x = 0;
      this.rollG.position.y = 1.12;
    }

    // cloth simulation-ish secondary motion
    const flow = clamp(this.speedSmooth / 9.5, 0, 1);
    const chargeBend = st === 'charge' ? -0.12 : 0;
    const targetCape0 = 0.15 + flow * 0.58 + chargeBend + Math.sin(time * 2.1) * 0.055 + (st === 'attack' || st === 'heavy' ? -0.1 : 0);
    const targetCape1 = 0.1 + flow * 0.2 + Math.sin(time * 2.6 + 0.8) * 0.07;
    const targetCape2 = 0.08 + flow * 0.22 + Math.sin(time * 3.0 + 1.6) * 0.09;
    this.capeSegs[0].rotation.x = damp(this.capeSegs[0].rotation.x, targetCape0, 7, dt);
    this.capeSegs[1].rotation.x = damp(this.capeSegs[1].rotation.x, targetCape1, 7, dt);
    this.capeSegs[2].rotation.x = damp(this.capeSegs[2].rotation.x, targetCape2, 7, dt);
    for (let i = 0; i < this.scarfTails.length; i++) {
      const t = this.scarfTails[i];
      t.rotation.x = damp(t.rotation.x, 0.28 + flow * 0.55 + Math.sin(time * 3.2 + i * 1.7) * 0.1, 7, dt);
      t.rotation.z = (i === 0 ? 0.12 : -0.1) + Math.sin(time * 2.4 + i) * 0.09;
    }
  }
}
