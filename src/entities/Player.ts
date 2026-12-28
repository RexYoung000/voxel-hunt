import * as THREE from 'three';
import { clamp, clamp01, damp, dampAngle, easeInOutQuad, lerp, RNG, sampleTrack, smoothstep, TAU } from '../core/Utils';
import type { World } from '../world/World';
import type { Effects } from '../effects/Effects';
import type { AudioEngine, FootstepSurface } from '../core/Audio';
import { WeaponTrail } from '../effects/WeaponTrail';

export type PlayerState = 'idle' | 'run' | 'sprint' | 'attack' | 'charge' | 'heavy' | 'roll' | 'heal' | 'dead' | 'victory';

export interface PlayerAttackInfo {
  kind: 'light' | 'heavy';
  step: number;
  charged: boolean;
  power: number;
}

export interface PlayerCallbacks {
  onAttack(info: PlayerAttackInfo): void;
  onFootstep(surface: FootstepSurface, sprint: boolean): void;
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
  assistYaw?: number | null;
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

type HunterMats = {
  armor: THREE.MeshStandardMaterial; armorDark: THREE.MeshStandardMaterial;
  armorLight: THREE.MeshStandardMaterial; gold: THREE.MeshStandardMaterial;
  bronze: THREE.MeshStandardMaterial; leather: THREE.MeshStandardMaterial;
  leatherDark: THREE.MeshStandardMaterial; cloth: THREE.MeshStandardMaterial;
  clothDark: THREE.MeshStandardMaterial; clothLight: THREE.MeshStandardMaterial;
  fur: THREE.MeshStandardMaterial; furDark: THREE.MeshStandardMaterial;
  skin: THREE.MeshStandardMaterial; hair: THREE.MeshStandardMaterial;
  blade: THREE.MeshStandardMaterial; bladeDark: THREE.MeshStandardMaterial;
  edge: THREE.MeshStandardMaterial; gem: THREE.MeshStandardMaterial;
  eye: THREE.MeshStandardMaterial; wood: THREE.MeshStandardMaterial;
};

const BASE: Pose = {
  ty: 0, tp: 0, tr: 0, arx: -0.3, arz: 0.14, alx: 0.06, alz: -0.08,
  wx: 0.5, wz: 0.06, ll: 0, lr: 0, llz: 0, lrz: 0, hx: 0.02, hy: 0, by: 0,
};
const K = (t: number, p: Partial<Pose> = {}): PoseKey => ({ t, ...BASE, ...p });
/**
 * Pose helper for sword attacks. `tilt` is the blade's total forward tilt from
 * vertical (positive tips toward +Z/front), so wx = tilt - arx is the wrist flex
 * needed to keep the blade aligned with the forearm swing.
 */
const SW = (t: number, tilt: number, side: number, p: Partial<Pose> = {}): PoseKey => {
  const arx = p.arx ?? BASE.arx;
  const arz = p.arz ?? BASE.arz;
  return K(t, { ...p, arx, arz, wx: tilt - arx, wz: side });
};

const LIGHT_TRACKS: { duration: number; hitTime: number; lunge: number; keys: PoseKey[] }[] = [
  {
    duration: 0.42, hitTime: 0.175, lunge: 0.85,
    keys: [
      K(0),
      SW(0.26, 0.32, -0.28, { ty: 0.9, tp: -0.05, tr: -0.04, arx: -1.25, arz: 0.62, alx: 0.5, alz: -0.25, ll: -0.25, lr: 0.24, by: -0.06, hy: -0.28 }),
      SW(0.52, 0.58, 0.4, { ty: -0.9, tp: 0.1, tr: 0.06, arx: -1.4, arz: -0.3, alx: -0.35, alz: -0.42, ll: -0.18, lr: 0.32, by: -0.08, hy: -0.12 }),
      SW(0.76, 0.42, 0.28, { ty: -0.42, tp: 0.04, arx: -1.08, arz: -0.1, ll: -0.08, lr: 0.14, by: -0.03 }),
      K(1),
    ],
  },
  {
    duration: 0.4, hitTime: 0.16, lunge: 0.72,
    keys: [
      SW(0, 0.42, 0.25, { ty: -0.25, tp: 0.03, arx: -1.05, arz: -0.08 }),
      SW(0.27, 0.3, 0.3, { ty: -0.95, tp: 0.05, arx: -1.25, arz: -0.5, alx: 0.22, alz: -0.28, ll: 0.2, lr: -0.2, hy: 0.28, by: -0.04 }),
      SW(0.52, 0.55, -0.28, { ty: 1.0, tp: -0.06, arx: -1.4, arz: 0.82, alx: -0.42, alz: -0.3, ll: 0.14, lr: 0.26, hy: 0.12, by: -0.07 }),
      SW(0.76, 0.4, -0.15, { ty: 0.42, tp: 0.03, arx: -1.05, arz: 0.22, ll: 0.08, lr: 0.1, by: -0.03 }),
      K(1),
    ],
  },
  {
    duration: 0.58, hitTime: 0.265, lunge: 1.15,
    keys: [
      SW(0, 0.42, 0.18, { ty: 0.18, tp: 0.02, arx: -1.05, arz: 0.2 }),
      SW(0.33, -1.15, -0.08, { ty: 0.48, tp: -0.28, tr: -0.04, arx: -2.45, arz: -0.26, alx: -0.92, alz: 0.22, ll: -0.24, lr: 0.3, by: 0.22, hx: -0.18 }),
      SW(0.54, 1.85, -0.06, { ty: -0.35, tp: 0.35, tr: 0.04, arx: -1.08, arz: -0.2, alx: 0.18, alz: -0.25, ll: -0.38, lr: 0.44, by: -0.14, hx: 0.1 }),
      SW(0.78, 1.1, 0.02, { ty: -0.15, tp: 0.1, arx: -0.8, arz: -0.05, ll: -0.16, lr: 0.2, by: -0.04 }),
      K(1),
    ],
  },
];
const HEAVY_TRACK: { duration: number; hitTime: number; lunge: number; keys: PoseKey[] } = {
  duration: 0.78, hitTime: 0.31, lunge: 1.4,
  keys: [
    SW(0, -0.95, -0.1, { ty: 0.42, tp: -0.1, tr: -0.03, arx: -2.3, arz: -0.26, alx: -1.0, alz: 0.18, ll: -0.26, lr: 0.3, hx: -0.06, hy: -0.1, by: -0.08 }),
    SW(0.24, -1.25, -0.18, { ty: 0.78, tp: -0.22, tr: -0.06, arx: -2.5, arz: -0.38, alx: -1.3, alz: 0.28, ll: -0.3, lr: 0.32, by: 0.1, hx: -0.1, hy: -0.16 }),
    SW(0.45, 1.95, 0.0, { ty: -0.9, tp: 0.33, tr: 0.08, arx: -1.12, arz: -0.3, alx: 0.25, alz: -0.25, ll: -0.38, lr: 0.45, by: -0.18, hy: 0.08 }),
    SW(0.68, 1.45, 0.04, { ty: -0.45, tp: 0.13, arx: -0.9, arz: -0.1, ll: -0.2, lr: 0.24, by: -0.06 }),
    K(1),
  ],
};

/**
 * The tucked hunter is not a perfect sphere, so a plain 360° sweep about the hip
 * drives the hat crown (forward roll) or the back (backward roll) into the floor.
 * These tables were measured against the mesh bounds over a full tumble: the
 * correction lifts the pivot just enough for the lowest point to skim the ground.
 * Index 0 is the rotation angle in radians, index 1 the extra height in metres.
 */
const ROLL_LIFT_FORWARD: readonly [number, number][] = [
  [0, 0.06], [0.2, 0.09], [0.4, 0.15], [0.65, 0.22], [0.9, 0.24], [1.1, 0.28],
  [1.35, 0.47], [1.5, 0.62], [1.7, 0.74], [1.85, 0.81], [2.0, 0.84], [2.2, 0.87],
  [2.4, 0.86], [2.6, 0.8], [2.8, 0.67], [3.0, 0.5], [3.2, 0.35], [3.4, 0.12],
  [3.6, 0.01], [TAU, 0],
];
const ROLL_LIFT_BACKWARD: readonly [number, number][] = [
  [0, 0.04], [0.3, 0.03], [2.8, 0], [2.97, 0.24], [3.2, 0.44], [3.4, 0.59], [3.6, 0.75],
  [3.8, 0.84], [4.0, 0.87], [4.2, 0.86], [4.4, 0.83], [4.6, 0.78], [4.84, 0.58],
  [5.0, 0.43], [5.1, 0.31], [5.25, 0.26], [5.5, 0.22], [5.7, 0.16], [5.86, 0.06],
  [6.0, 0.01], [TAU, 0],
];
function sampleRollLift(curve: readonly [number, number][], angle: number): number {
  for (let i = 1; i < curve.length; i++) {
    if (angle <= curve[i][0]) {
      const [a0, v0] = curve[i - 1], [a1, v1] = curve[i];
      const k = (angle - a0) / Math.max(1e-5, a1 - a0);
      return clamp01(k) * (v1 - v0) + v0;
    }
  }
  return 0;
}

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
  private trail!: WeaponTrail;
  private edgeMat!: THREE.MeshStandardMaterial;
  private gemMat!: THREE.MeshStandardMaterial;
  private trailColor = new THREE.Color('#9ffff2');
  private lightTrailColor = new THREE.Color('#a8fff3');
  private coolColor = new THREE.Color('#4bd9c7');
  private warmColor = new THREE.Color('#ffc16c');
  private trailTip = new THREE.Vector3();
  private trailBase = new THREE.Vector3();
  private glowRelease = 0;
  private flinch = 0;
  private chargeFxTimer = 0;
  private chargeRingTimer = 0;
  private dodgeBuffer = 0;
  private backSword!: THREE.Group;
  private hatPlume!: THREE.Group;
  private shadowBlob!: THREE.Mesh;
  private weaponOut = false;
  private combatGrace = 0;
  private rollSpin = TAU;
  private rollDustTimer = 0;
  private shadowScale = 1;
  private shadowOpacity = 0.82;
  private readonly shadowNormal = new THREE.Vector3(0, 1, 0);
  private readonly shadowQuat = new THREE.Quaternion();
  private readonly upAxis = new THREE.Vector3(0, 1, 0);

  constructor(scene: THREE.Scene, world: World, effects: Effects, audio: AudioEngine, callbacks: PlayerCallbacks) {
    this.world = world; this.effects = effects; this.audio = audio; this.callbacks = callbacks;
    this.root.name = 'hunter';
    this.root.add(this.rollG);
    this.rollG.position.y = 1.12;
    this.rollG.add(this.modelG);
    this.modelG.position.y = -1.12;

    const M: HunterMats = {
      armor: new THREE.MeshStandardMaterial({ color: 0x3a505c, roughness: 0.36, metalness: 0.72 }),
      armorDark: new THREE.MeshStandardMaterial({ color: 0x17242d, roughness: 0.46, metalness: 0.62 }),
      armorLight: new THREE.MeshStandardMaterial({ color: 0x7b99a2, roughness: 0.3, metalness: 0.78 }),
      gold: new THREE.MeshStandardMaterial({ color: 0xd3aa5e, roughness: 0.28, metalness: 0.9 }),
      bronze: new THREE.MeshStandardMaterial({ color: 0xa56a41, roughness: 0.34, metalness: 0.82 }),
      leather: new THREE.MeshStandardMaterial({ color: 0x60402c, roughness: 0.82, metalness: 0.03 }),
      leatherDark: new THREE.MeshStandardMaterial({ color: 0x34251c, roughness: 0.86, metalness: 0.02 }),
      cloth: new THREE.MeshStandardMaterial({ color: 0xa43126, roughness: 0.84, metalness: 0.02 }),
      clothDark: new THREE.MeshStandardMaterial({ color: 0x63201b, roughness: 0.9 }),
      clothLight: new THREE.MeshStandardMaterial({ color: 0xd25b3c, roughness: 0.82 }),
      fur: new THREE.MeshStandardMaterial({ color: 0xd7c7a8, roughness: 0.96 }),
      furDark: new THREE.MeshStandardMaterial({ color: 0x8c7c65, roughness: 0.95 }),
      skin: new THREE.MeshStandardMaterial({ color: 0xbb8564, roughness: 0.76 }),
      hair: new THREE.MeshStandardMaterial({ color: 0x2b211b, roughness: 0.92 }),
      blade: new THREE.MeshStandardMaterial({ color: 0xcbdadf, roughness: 0.2, metalness: 0.96 }),
      bladeDark: new THREE.MeshStandardMaterial({ color: 0x768d99, roughness: 0.3, metalness: 0.9 }),
      edge: new THREE.MeshStandardMaterial({ color: 0xd6fff8, emissive: 0x4bd9c7, emissiveIntensity: 0.55, roughness: 0.22, metalness: 0.7 }),
      gem: new THREE.MeshStandardMaterial({ color: 0x8ffce8, emissive: 0x45e8d0, emissiveIntensity: 1.7, roughness: 0.25 }),
      eye: new THREE.MeshStandardMaterial({ color: 0x151313, roughness: 0.4 }),
      wood: new THREE.MeshStandardMaterial({ color: 0x4c3424, roughness: 0.82, metalness: 0.04 }),
    };
    this.bodyMats = { cloth: M.cloth, gold: M.gold };
    this.edgeMat = M.edge; this.gemMat = M.gem;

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

    this.buildHunterV2(M, scene);
    scene.add(this.root);
    this.trail = new WeaponTrail(scene);
  }

  /**
   * V2 character build: an iconic wide-brimmed hunter, layered plate over fur and
   * oxblood cloth, an armored bracer and satchel, and a longer rune-etched greatsword.
   * The V1 pass in the constructor only sets up the rig anchors, then this method
   * replaces every visible mesh with the upgraded model.
   */
  private buildHunterV2(M: HunterMats, scene: THREE.Scene) {
    for (const g of [this.headG, this.armL, this.armR, this.legL, this.legR, this.weaponG]) {
      for (let i = g.children.length - 1; i >= 0; i--) {
        if (g.children[i] !== this.weaponG) g.remove(g.children[i]);
      }
    }
    for (let i = this.torso.children.length - 1; i >= 0; i--) {
      const c = this.torso.children[i];
      if (c !== this.headG && c !== this.armL && c !== this.armR) this.torso.remove(c);
    }
    this.capeSegs.length = 0; this.scarfTails.length = 0;

    const add = (parent: THREE.Object3D, mat: THREE.Material, w: number, h: number, d: number, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0) => {
      const m = new THREE.Mesh(unitBox, mat);
      m.scale.set(w, h, d); m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
      m.castShadow = true; m.receiveShadow = true;
      parent.add(m);
      return m;
    };
    const R = M;

    // ============================ torso =================================
    add(this.torso, R.leatherDark, 0.64, 0.3, 0.43, 0, 0.08, 0);
    add(this.torso, R.armorDark, 0.81, 0.66, 0.48, 0, 0.48, 0);                    // cuirass core
    add(this.torso, R.leatherDark, 0.68, 0.25, 0.45, 0, 0.2, 0);                   // hauberk under-layer
    add(this.torso, R.armorDark, 0.68, 0.06, 0.49, 0, 0.25, 0);
    add(this.torso, R.armorLight, 0.35, 0.27, 0.09, -0.18, 0.57, 0.262, 0, 0, 0.05);
    add(this.torso, R.armorLight, 0.35, 0.27, 0.09, 0.18, 0.57, 0.262, 0, 0, -0.05);
    add(this.torso, R.armor, 0.17, 0.44, 0.12, 0, 0.52, 0.27);
    add(this.torso, R.gold, 0.64, 0.055, 0.11, 0, 0.7, 0.26);
    add(this.torso, R.gold, 0.2, 0.048, 0.09, -0.24, 0.7, 0.256, 0, 0, -0.45);
    add(this.torso, R.gold, 0.2, 0.048, 0.09, 0.24, 0.7, 0.256, 0, 0, 0.45);
    add(this.torso, R.gem, 0.085, 0.12, 0.065, 0, 0.555, 0.335);
    add(this.torso, R.gold, 0.025, 0.155, 0.06, -0.062, 0.555, 0.33);
    add(this.torso, R.gold, 0.025, 0.155, 0.06, 0.062, 0.555, 0.33);
    add(this.torso, R.gold, 0.2, 0.03, 0.08, 0, 0.645, 0.323);
    add(this.torso, R.gold, 0.03, 0.13, 0.08, 0, 0.575, 0.323);
    for (const x of [-0.3, 0.3]) for (const y of [0.45, 0.66]) add(this.torso, R.gold, 0.052, 0.052, 0.035, x, y, 0.269);
    // crossed back harness (visible when the cape swings aside)
    add(this.torso, R.leatherDark, 0.075, 0.8, 0.05, 0, 0.48, -0.245, 0, 0, 0.58);
    add(this.torso, R.leatherDark, 0.075, 0.8, 0.05, 0, 0.48, -0.25, 0, 0, -0.58);
    add(this.torso, R.bronze, 0.15, 0.15, 0.05, 0, 0.47, -0.275, 0, 0, Math.PI / 4);
    add(this.torso, R.gem, 0.07, 0.07, 0.04, 0, 0.47, -0.305, 0, 0, Math.PI / 4);

    // belt, buckle, war-satchel and a potion vial
    add(this.torso, R.leatherDark, 0.8, 0.12, 0.53, 0, 0.135, 0);
    add(this.torso, R.leather, 0.74, 0.055, 0.5, 0, 0.215, 0, 0, 0, 0.08);
    add(this.torso, R.gold, 0.2, 0.17, 0.08, 0, 0.135, 0.272);
    add(this.torso, R.gem, 0.065, 0.085, 0.04, 0, 0.135, 0.32);
    add(this.torso, R.leather, 0.21, 0.23, 0.19, -0.34, 0.03, -0.14, 0, 0.16, 0.06);
    add(this.torso, R.leatherDark, 0.22, 0.1, 0.2, -0.34, 0.145, -0.135, 0, 0.16, 0.06);
    add(this.torso, R.gold, 0.07, 0.07, 0.035, -0.34, 0.115, -0.035);
    add(this.torso, R.leather, 0.11, 0.2, 0.11, 0.38, 0.01, 0.12);
    add(this.torso, R.gold, 0.085, 0.06, 0.085, 0.38, 0.125, 0.12);
    add(this.torso, R.gem, 0.075, 0.18, 0.075, 0.38, -0.025, 0.12);
    add(this.torso, R.armorDark, 0.09, 0.055, 0.09, 0.38, -0.135, 0.12);
    // tassets and layered hip plates
    for (const s of [-1, 1]) {
      add(this.torso, R.cloth, 0.165, 0.5, 0.068, s * 0.088, -0.14, 0.242, 0.07, 0, 0);
      add(this.torso, R.gold, 0.165, 0.045, 0.085, s * 0.088, -0.388, 0.27, 0.07, 0, 0);
      add(this.torso, R.armorDark, 0.3, 0.2, 0.33, s * 0.31, -0.02, 0.02);
      add(this.torso, R.armor, 0.28, 0.36, 0.34, s * 0.34, -0.12, 0.02, 0, 0, s * 0.12);
      add(this.torso, R.armorLight, 0.24, 0.15, 0.36, s * 0.345, 0.04, 0.02, 0, 0, s * 0.13);
      add(this.torso, R.gold, 0.3, 0.045, 0.35, s * 0.34, -0.282, 0.02, 0, 0, s * 0.12);
      add(this.torso, R.gold, 0.07, 0.07, 0.045, s * 0.38, 0.01, 0.19, 0, 0, 0.2);
    }
    add(this.torso, R.clothDark, 0.36, 0.46, 0.065, 0, -0.12, -0.24, -0.06, 0, 0);
    add(this.torso, R.gold, 0.36, 0.045, 0.08, 0, -0.35, -0.255, -0.06, 0, 0);

    // collar, fur mantle, asymmetric pauldrons
    add(this.torso, R.furDark, 0.86, 0.1, 0.56, 0, 0.76, -0.02);
    add(this.torso, R.fur, 0.92, 0.21, 0.6, 0, 0.87, 0);
    add(this.torso, R.fur, 0.3, 0.16, 0.24, -0.34, 0.95, 0.13, 0.04, 0.15, -0.12);
    add(this.torso, R.fur, 0.26, 0.14, 0.22, 0.34, 0.96, 0.11, -0.04, -0.2, 0.1);
    add(this.torso, R.fur, 0.26, 0.15, 0.32, -0.48, 0.93, -0.02, 0, 0, 0.15);
    for (const s of [-1, 1]) {
      add(this.torso, R.armorDark, 0.12, 0.3, 0.3, s * 0.31, 1.03, -0.13, -0.12, 0, -s * 0.08);
      add(this.torso, R.gold, 0.13, 0.035, 0.32, s * 0.31, 1.182, -0.13, -0.12, 0, -s * 0.08);
      add(this.torso, R.armorDark, 0.35, 0.3, 0.55, s * 0.6, 0.82, 0);
      add(this.torso, R.armor, 0.37, 0.16, 0.6, s * 0.61, 0.98, 0, 0, 0, -s * 0.08);
      add(this.torso, R.gold, 0.06, 0.24, 0.62, s * 0.822, 0.83, 0, 0, 0, s * 0.05);
      add(this.torso, R.fur, 0.32, 0.095, 0.55, s * 0.57, 0.685, 0);
    }
    add(this.torso, R.clothDark, 0.58, 0.28, 0.08, 0, 1.03, -0.255, -0.12, 0, 0);
    // right pauldron: stacked plates, bronze fin and gold tip
    add(this.torso, R.armorLight, 0.3, 0.15, 0.64, 0.64, 1.115, 0, 0, 0, -0.24);
    add(this.torso, R.armor, 0.34, 0.13, 0.68, 0.66, 1.06, 0, 0, 0, -0.2);
    add(this.torso, R.bronze, 0.08, 0.24, 0.1, 0.62, 1.25, -0.1, 0, 0, -0.32);
    add(this.torso, R.gold, 0.09, 0.12, 0.12, 0.6, 1.4, -0.12, 0, 0, -0.32);
    add(this.torso, R.bronze, 0.045, 0.2, 0.22, 0.845, 0.9, 0.22);
    // left pauldron: wolf-pelt drape and a carved charm
    add(this.torso, R.fur, 0.34, 0.2, 0.5, -0.62, 1.0, 0, 0, 0, 0.12);
    add(this.torso, R.furDark, 0.26, 0.12, 0.42, -0.7, 0.87, 0.02, 0, 0, 0.3);
    add(this.torso, R.bronze, 0.07, 0.17, 0.07, -0.77, 0.77, 0.2, 0, 0, 0.2);
    add(this.torso, R.gold, 0.05, 0.055, 0.052, -0.78, 0.68, 0.2, 0, 0, 0.2);

    // ============================ head ==================================
    add(this.headG, R.skin, 0.4, 0.4, 0.4, 0, 0.16, 0);
    add(this.headG, R.hair, 0.4, 0.3, 0.13, 0, 0.21, -0.205);
    add(this.headG, R.hair, 0.085, 0.18, 0.2, -0.222, 0.11, -0.09);
    add(this.headG, R.hair, 0.085, 0.18, 0.2, 0.222, 0.11, -0.09);
    add(this.headG, R.armorDark, 0.095, 0.3, 0.38, -0.245, 0.24, -0.01);
    add(this.headG, R.armorDark, 0.095, 0.3, 0.38, 0.245, 0.24, -0.01);
    add(this.headG, R.clothDark, 0.42, 0.14, 0.08, 0, 0.07, 0.208);
    add(this.headG, R.skin, 0.29, 0.09, 0.055, 0, -0.015, 0.207);
    add(this.headG, R.skin, 0.075, 0.075, 0.075, 0, 0.16, 0.23);
    add(this.headG, R.eye, 0.075, 0.036, 0.03, -0.1, 0.24, 0.207);
    add(this.headG, R.eye, 0.075, 0.036, 0.03, 0.1, 0.24, 0.207);
    add(this.headG, R.hair, 0.38, 0.06, 0.055, 0, 0.305, 0.205);
    add(this.headG, R.gold, 0.405, 0.03, 0.045, 0.0, 0.275, 0.215);
    // the hunter's hat: stepped leather brim, crown, band and long feather
    add(this.headG, R.armorDark, 0.78, 0.055, 0.88, 0, 0.42, -0.02);
    add(this.headG, R.leatherDark, 0.94, 0.06, 0.62, 0, 0.43, -0.02);
    add(this.headG, R.leatherDark, 0.62, 0.06, 0.95, 0, 0.43, -0.02);
    add(this.headG, R.armorDark, 0.9, 0.035, 0.9, 0, 0.388, -0.02);
    add(this.headG, R.leather, 0.52, 0.27, 0.49, 0, 0.57, -0.02);
    add(this.headG, R.leatherDark, 0.46, 0.065, 0.43, 0, 0.725, -0.02);
    add(this.headG, R.armorDark, 0.21, 0.045, 0.3, 0, 0.76, -0.02);
    add(this.headG, R.gold, 0.545, 0.06, 0.51, 0, 0.465, -0.02);
    add(this.headG, R.gold, 0.13, 0.13, 0.06, 0.22, 0.475, 0.22, 0, 0.3, 0);
    add(this.headG, R.bronze, 0.065, 0.065, 0.065, 0.22, 0.475, 0.255);
    add(this.headG, R.gold, 0.06, 0.72, 0.06, 0.345, 0.43, 0.22, 0.1, 0, -0.12);
    add(this.headG, R.gold, 0.075, 0.07, 0.075, 0.33, 0.44, 0.23);
    add(this.headG, R.clothLight, 0.09, 0.27, 0.08, 0.36, 0.28, 0.25, 0.08, 0, -0.12);
    add(this.headG, R.clothDark, 0.075, 0.14, 0.07, 0.375, 0.12, 0.26, 0.08, 0, -0.13);
    // sweeping quill pinned to the left side of the crown
    add(this.headG, R.gold, 0.1, 0.11, 0.11, -0.265, 0.56, -0.06, 0, 0, -0.15);
    // the long quill is kept in its own group so it can be tucked away while tumbling
    const plume = new THREE.Group();
    plume.name = 'hat-plume';
    this.headG.add(plume);
    add(plume, R.fur, 0.08, 0.34, 0.18, -0.3, 0.69, -0.09, -0.26, 0, -0.28);
    add(plume, R.fur, 0.08, 0.44, 0.19, -0.35, 0.99, -0.23, -0.44, 0, -0.25);
    add(plume, R.clothLight, 0.07, 0.34, 0.15, -0.4, 1.28, -0.43, -0.62, 0, -0.18);
    add(plume, R.gold, 0.05, 0.1, 0.05, -0.42, 1.46, -0.55, -0.62, 0, -0.18);
    this.hatPlume = plume;

    // ============================ arms ==================================
    for (const [arm, s] of [[this.armL, -1], [this.armR, 1]] as const) {
      add(arm, R.leatherDark, 0.27, 0.44, 0.3, 0, -0.27, 0);
      add(arm, R.armor, 0.3, 0.28, 0.35, 0, -0.23, 0.01);
      add(arm, R.gold, 0.31, 0.045, 0.36, 0, -0.38, 0.02);
      add(arm, R.armorDark, 0.26, 0.17, 0.29, 0, -0.5, -0.01);
      add(arm, R.armor, 0.32, 0.32, 0.37, 0, -0.68, 0.03);
      add(arm, R.armorLight, 0.2, 0.2, 0.12, s * 0.142, -0.67, 0.17);
      add(arm, R.leather, 0.28, 0.06, 0.32, 0, -0.6, 0.02);
      add(arm, R.leather, 0.22, 0.15, 0.26, 0, -0.865, 0.07);
      add(arm, R.gold, 0.23, 0.055, 0.27, 0, -0.9, 0.11);
      add(arm, R.gold, 0.08, 0.08, 0.045, s * 0.18, -0.52, 0.14);
    }
    add(this.armR, R.armorDark, 0.36, 0.1, 0.4, 0, -0.77, 0.03);
    add(this.armR, R.armorLight, 0.07, 0.24, 0.28, 0.19, -0.67, 0.07);
    add(this.armR, R.bronze, 0.07, 0.18, 0.07, 0.145, -0.2, 0.16, 0, 0, -0.2);
    // left forearm keeps a slim armored bracer (the earlier buckler intersected the hip when swinging)
    add(this.armL, R.gold, 0.34, 0.07, 0.4, 0, -0.51, 0.025);
    add(this.armL, R.gem, 0.075, 0.075, 0.045, 0.17, -0.67, 0.18);

    // ============================ legs ==================================
    for (const [leg, s] of [[this.legL, -1], [this.legR, 1]] as const) {
      add(leg, R.leatherDark, 0.25, 0.43, 0.3, 0, -0.22, 0);
      add(leg, R.armor, 0.3, 0.34, 0.12, 0, -0.26, 0.17);
      add(leg, R.armorLight, 0.09, 0.36, 0.3, s * 0.17, -0.25, 0.02);
      add(leg, R.leather, 0.315, 0.075, 0.325, 0, -0.12, 0);
      add(leg, R.gold, 0.06, 0.06, 0.05, s * 0.166, -0.12, 0.13);
      add(leg, R.armor, 0.35, 0.24, 0.37, 0, -0.45, 0.05);
      add(leg, R.armorLight, 0.28, 0.1, 0.1, 0, -0.41, 0.25);
      add(leg, R.armorLight, 0.1, 0.18, 0.1, 0, -0.39, 0.28, 0.25, 0, 0);
      add(leg, R.gold, 0.065, 0.065, 0.04, s * 0.18, -0.48, 0.21);
      add(leg, R.armorDark, 0.27, 0.3, 0.3, 0, -0.71, 0.01);
      add(leg, R.armorLight, 0.22, 0.27, 0.1, 0, -0.69, 0.17);
      add(leg, R.gold, 0.32, 0.042, 0.33, 0, -0.79, 0);
      add(leg, R.leather, 0.34, 0.27, 0.46, 0, -0.865, 0.07);
      add(leg, R.armor, 0.33, 0.17, 0.22, 0, -0.91, 0.25);
      add(leg, R.armorDark, 0.3, 0.22, 0.15, 0, -0.875, -0.13);
      add(leg, R.leatherDark, 0.36, 0.055, 0.5, 0, -0.988, 0.06);
      add(leg, R.leather, 0.34, 0.14, 0.15, 0, -0.54, 0.21, 0.3, 0, 0);
    }
    // left-thigh tool sheath
    add(this.legL, R.leather, 0.13, 0.28, 0.17, -0.22, -0.2, 0.04);
    add(this.legL, R.gold, 0.15, 0.065, 0.19, -0.22, -0.05, 0.04);
    add(this.legL, R.bronze, 0.06, 0.2, 0.06, -0.26, -0.27, 0.05, 0, 0, 0.25);

    // ============================ greatsword ============================
    add(this.weaponG, R.armorDark, 0.26, 0.22, 0.26, 0, -0.42, 0);
    add(this.weaponG, R.gold, 0.3, 0.07, 0.3, 0, -0.31, 0);
    add(this.weaponG, R.gold, 0.11, 0.18, 0.11, 0, -0.56, 0, 0, 0, Math.PI / 4);
    add(this.weaponG, R.armorLight, 0.07, 0.14, 0.07, 0, -0.68, 0);
    add(this.weaponG, R.leatherDark, 0.12, 0.56, 0.12, 0, 0.03, 0);
    for (const y of [-0.16, 0.0, 0.17]) add(this.weaponG, R.gold, 0.14, 0.036, 0.14, 0, y, 0);
    // tassel and bead charm
    add(this.weaponG, R.gold, 0.075, 0.075, 0.075, 0.15, -0.42, 0.02);
    add(this.weaponG, R.clothLight, 0.085, 0.28, 0.08, 0.17, -0.57, 0.025, 0, 0, -0.2);
    add(this.weaponG, R.cloth, 0.09, 0.19, 0.085, 0.23, -0.77, 0.035, 0, 0, -0.38);
    add(this.weaponG, R.gold, 0.055, 0.055, 0.055, 0.29, -0.89, 0.04);
    // guard, quillons and rune gem
    add(this.weaponG, R.armorDark, 0.9, 0.14, 0.25, 0, 0.4, 0);
    add(this.weaponG, R.gold, 0.82, 0.07, 0.27, 0, 0.445, 0);
    for (const s of [-1, 1]) {
      add(this.weaponG, R.gold, 0.2, 0.27, 0.26, s * 0.47, 0.435, 0);
      add(this.weaponG, R.armorLight, 0.12, 0.15, 0.21, s * 0.585, 0.54, 0, 0, 0, -s * 0.35);
      add(this.weaponG, R.gem, 0.055, 0.07, 0.19, s * 0.585, 0.63, 0, 0, 0, -s * 0.35);
    }
    add(this.weaponG, R.gem, 0.18, 0.21, 0.31, 0, 0.43, 0);
    add(this.weaponG, R.armorLight, 0.58, 0.15, 0.22, 0, 0.555, 0);
    add(this.weaponG, R.gold, 0.16, 0.09, 0.11, 0, 0.59, 0.13);
    add(this.weaponG, R.gold, 0.16, 0.09, 0.11, 0, 0.59, -0.13);
    // blade body, bevels and serrations
    add(this.weaponG, R.blade, 0.55, 1.3, 0.16, 0, 1.27, 0);
    add(this.weaponG, R.blade, 0.47, 1.12, 0.155, 0, 2.31, 0);
    add(this.weaponG, R.blade, 0.34, 0.62, 0.15, 0, 3.06, 0);
    add(this.weaponG, R.blade, 0.17, 0.28, 0.15, 0, 3.44, 0);
    add(this.weaponG, R.bladeDark, 0.09, 1.25, 0.17, -0.235, 1.27, 0);
    add(this.weaponG, R.bladeDark, 0.075, 1.08, 0.165, -0.2, 2.31, 0);
    add(this.weaponG, R.bladeDark, 0.07, 0.56, 0.16, -0.135, 3.05, 0);
    add(this.weaponG, R.bladeDark, 0.14, 0.2, 0.17, -0.24, 1.05, 0);
    add(this.weaponG, R.bladeDark, 0.12, 0.18, 0.17, -0.22, 2.5, 0);
    add(this.weaponG, R.armorLight, 0.2, 0.15, 0.19, 0, 0.67, 0);
    // glowing cutting edge (its emissive strength is driven by charge state)
    add(this.weaponG, R.edge, 0.075, 1.38, 0.18, 0.24, 1.27, 0);
    add(this.weaponG, R.edge, 0.066, 1.12, 0.18, 0.2, 2.31, 0);
    add(this.weaponG, R.edge, 0.06, 0.62, 0.18, 0.14, 3.06, 0);
    add(this.weaponG, R.edge, 0.05, 0.29, 0.18, 0.06, 3.44, 0);
    // rune channels on both faces of the blade
    for (const z of [0.086, -0.086]) {
      add(this.weaponG, R.gem, 0.055, 1.12, 0.035, 0.055, 1.5, z);
      add(this.weaponG, R.gem, 0.05, 0.8, 0.035, 0.02, 2.5, z);
      add(this.weaponG, R.gem, 0.14, 0.042, 0.035, 0.02, 1.17, z);
      add(this.weaponG, R.gem, 0.12, 0.042, 0.035, 0.02, 1.64, z);
      add(this.weaponG, R.gem, 0.1, 0.042, 0.035, 0.01, 2.35, z);
    }
    add(this.weaponG, R.gold, 0.15, 0.34, 0.2, -0.21, 0.73, 0);
    add(this.weaponG, R.gold, 0.13, 0.24, 0.2, 0.21, 0.74, 0);

    // ============================ cape & scarf ===========================
    let parent: THREE.Object3D = this.torso;
    let cy = 0.8, cz = -0.285;
    const widths = [0.76, 0.82, 0.76];
    const heights = [0.5, 0.5, 0.46];
    for (let i = 0; i < 3; i++) {
      const seg = new THREE.Group();
      seg.position.set(0, cy, cz);
      parent.add(seg);
      const w = widths[i], h = heights[i];
      add(seg, i === 0 ? R.cloth : i === 1 ? R.clothDark : R.clothDark, w, h, 0.075, 0, -h * 0.48, 0);
      add(seg, R.leatherDark, 0.06, h, 0.08, 0, -h * 0.48, -0.048);
      add(seg, R.gold, 0.052, h * 0.94, 0.085, -w * 0.47, -h * 0.48, -0.045);
      add(seg, R.gold, 0.052, h * 0.94, 0.085, w * 0.47, -h * 0.48, -0.045);
      if (i === 0) {
        this.emblem = add(seg, R.gold, 0.2, 0.2, 0.04, 0, -0.27, -0.062, 0, 0, Math.PI / 4);
        add(seg, R.gold, 0.06, 0.21, 0.04, -0.145, -0.235, -0.066, 0, 0, 0.64);
        add(seg, R.gold, 0.06, 0.21, 0.04, 0.145, -0.235, -0.066, 0, 0, -0.64);
        add(seg, R.clothLight, 0.085, 0.125, 0.05, 0, -0.2, -0.074);
        add(seg, R.gold, 0.14, 0.095, 0.1, -w * 0.34, -0.015, -0.052);
        add(seg, R.gold, 0.14, 0.095, 0.1, w * 0.34, -0.015, -0.052);
        add(seg, R.clothDark, 0.18, 0.58, 0.055, -w * 0.36, -0.52, -0.05, 0, 0, 0.055);
        add(seg, R.clothLight, 0.15, 0.46, 0.055, w * 0.36, -0.46, -0.05, 0, 0, -0.055);
        add(seg, R.gold, 0.15, 0.04, 0.06, w * 0.36, -0.7, -0.05, 0, 0, -0.055);
      } else if (i === 1) {
        add(seg, R.gold, 0.72, 0.045, 0.085, 0, -h * 0.94, -0.046);
        add(seg, R.cloth, 0.34, 0.14, 0.05, 0, -0.33, -0.048, -0.04, 0, 0);
        add(seg, R.gold, 0.34, 0.03, 0.055, 0, -0.4, -0.054, -0.04, 0, 0);
      } else {
        add(seg, R.clothDark, w * 0.3, 0.18, 0.08, -w * 0.29, -h * 1.03, -0.04);
        add(seg, R.clothDark, w * 0.22, 0.12, 0.08, w * 0.2, -h * 1.0, -0.04);
        add(seg, R.gold, w * 0.28, 0.04, 0.085, -w * 0.3, -h * 0.95, -0.045);
        add(seg, R.gold, w * 0.2, 0.04, 0.085, w * 0.28, -h * 0.95, -0.045);
      }
      this.capeSegs.push(seg);
      parent = seg;
      cy = -h * 0.95; cz = 0;
    }

    // scarf knot and three fluttering tails
    add(this.torso, R.clothDark, 0.44, 0.16, 0.47, 0, 0.92, -0.01);
    add(this.torso, R.gold, 0.2, 0.075, 0.08, 0.06, 0.92, 0.245);
    const scarfDefs: [number, number, number, number][] = [[-0.34, 0.88, 0.62, 0.12], [-0.27, 0.9, 0.48, -0.06], [-0.39, 0.86, 0.36, -0.16]];
    const scarfWidths = [0.13, 0.13, 0.12];
    for (let i = 0; i < scarfDefs.length; i++) {
      const [sx, sy, len, rz] = scarfDefs[i];
      const tw = scarfWidths[i];
      const tail = new THREE.Group();
      tail.position.set(sx, sy, -0.37);
      add(tail, i === 1 ? R.cloth : R.clothLight, tw, len, 0.065, 0, -len * 0.48, 0);
      add(tail, R.clothDark, tw + 0.005, 0.13, 0.07, 0, -len * 1.02, 0);
      add(tail, R.gold, tw + 0.005, 0.035, 0.075, 0, -len * 1.09, 0);
      tail.rotation.z = rz;
      this.torso.add(tail);
      this.scarfTails.push(tail);
    }

    // ===================== stowed greatsword on the back ==================
    // A second, posed copy rides diagonally across the cape while exploring,
    // rolling or healing; the hand-held sword only appears when actually swung.
    const backSword = this.weaponG.clone(true);
    backSword.name = 'stowed-greatsword';
    // hilt rests outside the right shoulder and the blade floats beyond the cape in Y/Z,
    // so neither the guard nor the blade cuts through the pauldron, hat, or cloth
    backSword.position.set(0.48, 0.9, -0.54);
    backSword.rotation.set(-0.08, 0, 2.25);
    backSword.scale.setScalar(0.72);
    this.torso.add(backSword);
    this.backSword = backSword;
    this.weaponG.visible = false;
    this.weaponOut = false;

    // ============================ grounding =============================
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const ctx = c.getContext('2d')!;
    const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 32);
    grad.addColorStop(0, 'rgba(0,0,0,0.82)');
    grad.addColorStop(0.42, 'rgba(0,0,0,0.5)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, 64, 64);
    const blobTex = new THREE.CanvasTexture(c);
    const blobGeo = new THREE.PlaneGeometry(1.9, 1.45);
    blobGeo.rotateX(-Math.PI / 2);
    const blob = new THREE.Mesh(blobGeo, new THREE.MeshBasicMaterial({
      map: blobTex, transparent: true, opacity: 0.74, depthWrite: false, color: 0xffffff, toneMapped: false, polygonOffset: true,
      polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    }));
    blob.name = 'hunter-contact-shadow';
    blob.renderOrder = 2;
    blob.frustumCulled = false;
    scene.add(blob);
    this.shadowBlob = blob;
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
    this.flinch = 0;
    this.rollG.rotation.set(0, 0, 0); this.rollG.position.y = 1.12; this.modelG.position.y = -1.12;
    this.cur = { ...BASE };
    this.attackHeavy = false; this.attackStep = 0; this.attackHitDone = false;
    this.trail?.clear();
    this.glowRelease = 0; this.chargeFxTimer = 0; this.chargeRingTimer = 0;
    this.dodgeBuffer = 0;
    this.weaponOut = false; this.combatGrace = 0; this.rollSpin = TAU; this.rollDustTimer = 0;
    this.shadowScale = 1; this.shadowOpacity = 0.82;
    this.weaponG.visible = false; this.backSword.visible = true;
    this.hatPlume.visible = true;
    for (const c of this.capeSegs) c.visible = true;
    for (const t of this.scarfTails) t.visible = true;
    this.root.visible = true;
    this.audio.setChargeLevel(-1);
    this.updateContactShadow(0);
  }

  setVictory() {
    if (this.state === 'dead') return;
    this.state = 'victory'; this.stateTime = 0;
    this.weaponOut = true; this.combatGrace = 1;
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
    this.flinch = 1;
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
  get rollInvulnerable() { return this.state === 'roll' && this.stateTime < 0.36; }

  private notice(text: string) { this.callbacks.onNotice(text); }

  /** Which material the hunter is standing on (drives footsteps, rolls and landings). */
  private currentSurface(): FootstepSurface {
    const w = this.world;
    if (w.isWaterAt(this.pos.x, this.pos.z)) return 'water';
    if (w.isOnBridge(this.pos.x, this.pos.z)) return 'wood';
    switch (w.surfaceAt(this.pos.x, this.pos.z)) {
      case 'grass': case 'autumn': case 'moss': return 'grass';
      case 'gravel': return 'gravel';
      case 'sand': case 'snow': return 'snow';
      case 'path': case 'dirt': case 'mud': case 'riverbed': return 'earth';
      default: return 'stone';
    }
  }

  private aimAttack(env: PlayerEnv, mx: number, mz: number) {
    if (env.lockOn) return env.aimYaw;
    if (env.assistYaw !== undefined && env.assistYaw !== null) return env.assistYaw;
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
    this.weaponOut = true; this.combatGrace = 0.95;
    this.audio.swish(false, false);
  }
  private startHeavy(env: PlayerEnv) {
    this.attackHeavy = true;
    this.attackDef = HEAVY_TRACK;
    this.state = 'heavy'; this.stateTime = 0; this.attackHitDone = false; this.comboQueued = false;
    this.attackLungeLeft = HEAVY_TRACK.lunge;
    this.facingYaw = this.aimAttack(env, 0, 0);
    this.weaponOut = true; this.combatGrace = 0.95;
    this.glowRelease = this.heavyPower >= 0.68 ? 1 : 0.35;
    this.audio.swish(true, this.heavyPower >= 0.68);
  }
  private startCharge(env: PlayerEnv, mx: number, mz: number) {
    this.state = 'charge'; this.stateTime = 0; this.heavyPower = 0; this.heavyCharging = true;
    this.chargeTick = 0;
    this.chargeFxTimer = 0; this.chargeRingTimer = 0.08;
    this.facingYaw = this.aimAttack(env, mx, mz);
    this.weaponOut = true; this.combatGrace = 0.95;
    this.audio.chargeTick(0);
  }
  private tryDodge(env: PlayerEnv, mx: number, mz: number) {
    if (!['idle', 'run', 'sprint', 'charge', 'heal'].includes(this.state)) return false;
    if (this.stamina < 22) { this.notice('耐力不足 · 无法闪避'); return false; }
    let dx = mx, dz = mz;
    const mag = Math.hypot(dx, dz);
    if (mag < 0.15) {
      dx = -Math.sin(this.facingYaw); dz = -Math.cos(this.facingYaw);
      this.rollSpin = -TAU;
    } else {
      dx /= mag; dz /= mag;
      // align the tumble with the actual dodge direction so side-steps read as deliberate movement
      this.facingYaw = Math.atan2(dx, dz);
      this.rollSpin = TAU;
    }
    this.stamina -= 22; this.regenDelay = 0.85;
    this.state = 'roll'; this.stateTime = 0; this.heavyCharging = false;
    this.rollDir.set(dx, dz);
    this.rollDustTimer = 0.02;
    this.weaponOut = false; this.combatGrace = 0;
    this.invulnerable = 0.36;
    this.audio.roll(this.currentSurface(), 0.48);
    this.effects.dust(new THREE.Vector3(this.pos.x, this.pos.y, this.pos.z), 6, 1.0, '#c9b794');
    this.effects.dustRing(new THREE.Vector3(this.pos.x, this.pos.y, this.pos.z), 0.85, 9, '#ccb997');
    return true;
  }
  private startHeal() {
    this.state = 'heal'; this.stateTime = 0; this.healApplied = false;
    this.potions = Math.max(0, this.potions - 1);
    this.audio.healDraw();
  }

  update(dt: number, time: number, env: PlayerEnv) {
    if (dt <= 0) return;
    this.stateTime += dt;
    this.comboTimer = Math.max(0, this.comboTimer - dt);
    this.combatGrace = Math.max(0, this.combatGrace - dt);
    if (this.comboTimer <= 0 && (this.state === 'idle' || this.state === 'run' || this.state === 'sprint')) this.comboStep = -1;
    this.invulnerable = Math.max(0, this.invulnerable - dt);
    this.hurtInvuln = Math.max(0, this.hurtInvuln - dt);
    this.regenDelay = Math.max(0, this.regenDelay - dt);
    this.dodgeBuffer = Math.max(0, this.dodgeBuffer - dt);

    let mx = env.moveX, mz = env.moveZ;
    const mlen = Math.hypot(mx, mz);
    if (mlen > 0.001) { mx /= mlen; mz /= mlen; }
    const moving = mlen > 0.08;
    const active = env.allowInput && this.state !== 'dead' && this.state !== 'victory';

    // ---------------- action edges ----------------------------------------
    if (active) {
      if (env.dodgePressed) {
        this.dodgeBuffer = 0.24;
        if (this.stamina < 22 && ['idle', 'run', 'sprint', 'charge', 'heal'].includes(this.state)) this.notice('耐力不足 · 无法闪避');
      }
      let dodged = false;
      if (this.dodgeBuffer > 0 && this.stamina >= 22 && ['idle', 'run', 'sprint', 'charge', 'heal'].includes(this.state)) {
        dodged = this.tryDodge(env, mx, mz);
        if (dodged) this.dodgeBuffer = 0;
      }
      if (!dodged && this.dodgeBuffer > 0 && this.state === 'attack') {
        const prog = this.stateTime / this.attackDef.duration;
        if (!this.attackHeavy && prog > 0.5 && this.stamina >= 22) {
          // late-cancel recovery into a dodge, preserving combo feel
          this.state = 'idle';
          dodged = this.tryDodge(env, mx, mz);
          if (dodged) this.dodgeBuffer = 0;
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
            // accept the next swing at any point during the current one — mashing J should never feel dropped
            this.comboQueued = true;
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
                count: 22, colors: ['#8ffff0', '#d9fff7', '#ffda8d'], speed: [1.8, 4.2], up: 2.4, size: [0.07, 0.2], life: [0.3, 0.6], gravity: 1.5,
              });
              this.effects.spawnShockwave(new THREE.Vector3(this.pos.x, this.pos.y + 0.05, this.pos.z), 3.1, '#ffe3a8', 0.5, 0.55, 0.17);
              this.effects.streaks(new THREE.Vector3(this.pos.x, this.pos.y + 1.1, this.pos.z), new THREE.Vector3(0, 1, 0), 12, {
                colors: ['#ffe2a4', '#9ffff0', '#fff8e4'], speed: [3, 7.5], life: [0.25, 0.5], spread: 0.5, gravity: 2.5, stretch: 0.03,
              });
              this.effects.dustRing(new THREE.Vector3(this.pos.x, this.pos.y, this.pos.z), 1.7, 14, '#c7b390');
            }
          }
          // visible energy gathering: motes spiral in toward the sword, a soft ring breathes at the feet
          this.chargeFxTimer -= dt;
          if (this.chargeFxTimer <= 0) {
            this.chargeFxTimer = 0.065;
            const hot = this.heavyPower >= 0.68;
            this.effects.gather(new THREE.Vector3(this.pos.x, this.pos.y + 1.35, this.pos.z), 1.25 + this.heavyPower * 0.95,
              hot ? ['#ffe0a0', '#fff3d0', '#a4fff2'] : ['#9ffff0', '#d8fffa', '#ffe2a0'], 4);
          }
          this.chargeRingTimer -= dt;
          if (this.chargeRingTimer <= 0) {
            this.chargeRingTimer = 0.34;
            this.effects.spawnShockwave(new THREE.Vector3(this.pos.x, this.pos.y + 0.04, this.pos.z),
              1.05 + this.heavyPower * 1.15, this.heavyPower >= 0.68 ? '#ffd291' : '#8ff4e7', 0.44, 0.34, 0.12);
            this.effects.streaks(new THREE.Vector3(this.pos.x, this.pos.y + 0.22, this.pos.z), new THREE.Vector3(0, 1, 0),
              this.heavyPower >= 0.68 ? 9 : 5, {
                colors: this.heavyPower >= 0.68 ? ['#ffd38d', '#ffe9c2', '#9ffff0'] : ['#9ffff0', '#d9fffa', '#ffe2a0'],
                speed: [2.4, 4.6], life: [0.22, 0.4], spread: 0.95, stretch: 0.026, gravity: 0.8, drag: 0.6, spreadRadius: 0.9 + this.heavyPower * 0.45,
              });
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
      if (!this.attackHeavy && this.comboQueued && this.attackStep < 2 && prog > 0.55) {
        const next = this.attackStep + 1;
        this.startLight(next, env, mx, mz);
      } else if (prog >= 1) {
        if (!this.attackHeavy) { this.comboStep = this.attackStep; this.comboTimer = 0.9; }
        this.state = 'idle'; this.stateTime = 0; this.comboQueued = false;
      }
    } else if (this.state === 'roll') {
      if (this.stateTime >= 0.48) {
        // landing beat: a compact puff + soft ring tells the eye the displacement has finished
        this.effects.dust(new THREE.Vector3(this.pos.x, this.pos.y, this.pos.z), 5, 0.95, '#cbb996');
        this.effects.dustRing(new THREE.Vector3(this.pos.x, this.pos.y, this.pos.z), 0.9, 8, '#c7b592');
        this.audio.rollLand(this.currentSurface());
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
      } else if (moving && ((this.state === 'attack' && prog > 0.6) || (this.state === 'heavy' && prog > 0.82))) {
        // post-hit footwork: let the hunter reposition during recovery, Dungeons-style
        const sp = this.state === 'attack' ? 2.35 : 1.5;
        this.pos.x += mx * sp * dt; this.pos.z += mz * sp * dt;
        speedNow = sp;
        allowedMoveDir = false;
      }
    } else if (this.state === 'charge') {
      if (active) this.facingYaw = dampAngle(this.facingYaw, env.lockOn ? env.aimYaw : (moving ? Math.atan2(mx, mz) : env.aimYaw), 12, dt);
      allowedMoveDir = false;
    } else if (this.state === 'roll') {
      const prog = clamp01(this.stateTime / 0.48);
      const sp = 11.4 * Math.pow(1 - prog, 0.6) + 0.6;
      this.pos.x += this.rollDir.x * sp * dt; this.pos.z += this.rollDir.y * sp * dt;
      speedNow = sp;
      this.rollDustTimer -= dt;
      if (this.rollDustTimer <= 0) {
        this.rollDustTimer = 0.055;
        this.effects.dust(new THREE.Vector3(this.pos.x - this.rollDir.x * 0.45, this.pos.y, this.pos.z - this.rollDir.y * 0.45), 2, 0.55, '#cbb996');
      }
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
        this.callbacks.onFootstep(this.currentSurface(), this.state === 'sprint');
      }
      this.runPhase += dt * (this.state === 'sprint' ? 16.6 : 11.4);
      this.lastSpeed = speedNow;
    } else if (this.state === 'idle') {
      this.lastSpeed = 0;
    }
    this.speedSmooth = damp(this.speedSmooth, speedNow, 8, dt);

    this.root.position.copy(this.pos);
    this.root.rotation.y = this.facingYaw;
    this.audio.setChargeLevel(this.state === 'charge' ? this.heavyPower : -1);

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
      // hold the blade high and out to the right of the hat — never across the face
      pose.ty = 0.6 + 0.1 * p; pose.tp = -0.14 - 0.1 * p; pose.tr = -0.04 + (p > 0.85 ? Math.sin(time * 32) * 0.008 : 0);
      pose.arx = -2.38 - 0.1 * p; pose.arz = -0.3 - 0.06 * p; pose.wx = (-1.02 - 0.14 * p) - pose.arx; pose.wz = -0.1 - 0.03 * p;
      pose.alx = -1.15 - 0.12 * p; pose.alz = 0.22 + 0.06 * p; pose.ll = -0.28; pose.lr = 0.32;
      pose.by = -0.08 - 0.05 * p; pose.hx = -0.06 - 0.04 * p; pose.hy = -0.12;
    } else if (st === 'roll') {
      // tight tuck: chin to chest, knees pulled in, arms hugging the body so the tumble reads as a compact roll
      pose.tp = 0.78; pose.hx = 0.32; pose.alx = -1.25; pose.alz = -0.34; pose.arx = -0.85; pose.arz = 0.28;
      pose.wx = 0.9; pose.wz = 0.08; pose.ll = -1.5; pose.lr = -1.15; pose.llz = -0.08; pose.lrz = 0.08; pose.by = -0.05;
    } else if (st === 'heal') {
      const lift = Math.sin(clamp01(this.stateTime / 0.78) * Math.PI);
      pose.alx = -2.2; pose.alz = -0.58 * lift - 0.05; pose.arx = -0.35; pose.arz = 0.08; pose.wx = -1.18; pose.wz = 0.1;
      pose.hx = -0.22 * lift; pose.tp = -0.05 * lift; pose.by = 0.01;
    } else if (st === 'victory') {
      pose.arx = -2.85; pose.arz = -0.16; pose.wx = (-0.32 - pose.arx); pose.wz = -0.06;
      pose.alx = -2.3; pose.alz = 0.24; pose.ty = -0.12; pose.tp = -0.08; pose.hx = -0.22; pose.ll = -0.12; pose.lr = 0.12;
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
      pose.arx = -0.3 + s * amp * 0.12; pose.arz = 0.14 + amp * 0.03; pose.wx = 0.5 + s * amp * 0.035; pose.wz = 0.06 + s * amp * 0.035;
      pose.tp = (st === 'sprint' ? 0.2 : isMoving ? 0.105 : 0) + Math.sin(time * 1.55) * (isMoving ? 0.012 : 0.016);
      pose.ty = -s * amp * 0.065; pose.tr = s * amp * 0.022;
      pose.by = isMoving ? Math.abs(c) * 0.065 * amp : Math.sin(time * 1.7) * 0.014;
      pose.hx = 0.02 + Math.sin(time * 1.1) * 0.012; pose.hy = Math.sin(time * 0.37) * 0.05 * (1 - amp * 0.6);
      pose.alz += Math.sin(time * 1.4) * 0.012 * (1 - amp);
      pose.arz += Math.sin(time * 1.3 + 0.7) * 0.01 * (1 - amp);
    }

    // hit flinch: a short full-body cringe layered on top of whatever the hunter was doing
    this.flinch = Math.max(0, this.flinch - dt * 5.8);
    if (this.flinch > 0) {
      const f = this.flinch;
      pose.tp -= f * 0.2; pose.tr += Math.sin(time * 46) * f * 0.045; pose.hx -= f * 0.2; pose.by -= f * 0.04;
      pose.alx -= f * 0.25; pose.arx -= f * 0.12;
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
      const p = clamp01(this.stateTime / 0.48);
      // dip the pivot toward the ground instead of lifting the body into the air
      const angle = easeInOutQuad(p) * this.rollSpin;
      this.rollG.rotation.x = angle;
      // keep the tucked silhouette skimming the floor instead of sinking through it
      const lift = sampleRollLift(this.rollSpin >= 0 ? ROLL_LIFT_FORWARD : ROLL_LIFT_BACKWARD, Math.abs(angle));
      this.rollG.position.y = 1.12 - Math.sin(p * Math.PI) * 0.28 + lift;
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
      t.rotation.z = ([0.12, -0.06, -0.16][i] ?? 0) + Math.sin(time * 2.4 + i * 1.25) * 0.07 + flow * (i === 0 ? 0.04 : -0.03);
    }
    // sword state: stowed across the back during exploration, rolling and healing;
    // drawn into the right hand only for charges, swings and the victory salute.
    if (st === 'attack' || st === 'heavy' || st === 'charge' || st === 'victory') this.weaponOut = true;
    else if (st === 'roll' || st === 'heal' || st === 'dead') this.weaponOut = false;
    else if ((st === 'idle' || st === 'run' || st === 'sprint') && this.combatGrace <= 0) this.weaponOut = false;
    this.weaponG.visible = this.weaponOut;
    // The stowed greatsword, long hat quill and hanging cloth are tucked away while
    // the hunter tumbles (or lies downed): stiff 1-2m pieces strapped to a full
    // somersault would otherwise sweep straight through the ground.
    const downed = st === 'roll' || st === 'dead';
    this.backSword.visible = !this.weaponOut && !downed;
    this.hatPlume.visible = !downed;
    for (const c of this.capeSegs) c.visible = !downed;
    for (const t of this.scarfTails) t.visible = !downed;
    this.updateWeaponGlow(dt, time);
    this.updateWeaponTrail(time);
    this.updateContactShadow(dt);
  }

  /** Ground-hugging contact shadow aligned to the local slope and expanded during a roll. */
  private updateContactShadow(dt: number) {
    if (!this.shadowBlob) return;
    const x = this.pos.x, z = this.pos.z;
    const e = 0.34;
    const gy = this.world.getHeight(x, z);
    const nx = this.world.getHeight(x - e, z) - this.world.getHeight(x + e, z);
    const nz = this.world.getHeight(x, z - e) - this.world.getHeight(x, z + e);
    this.shadowNormal.set(nx, 2 * e, nz).normalize();
    this.shadowQuat.setFromUnitVectors(this.upAxis, this.shadowNormal);
    this.shadowBlob.position.set(x, gy + 0.06, z);
    this.shadowBlob.quaternion.copy(this.shadowQuat);
    const p = this.state === 'roll' ? clamp01(this.stateTime / 0.48) : 0;
    const tuck = Math.sin(Math.PI * p);
    let targetOpacity = this.state === 'dead' ? 0.34 : 0.82 + tuck * 0.1;
    if (this.world.isWaterAt(x, z)) targetOpacity *= 0.55;
    this.shadowScale = damp(this.shadowScale, 1 + tuck * 0.16, 16, dt);
    this.shadowOpacity = damp(this.shadowOpacity, targetOpacity, 12, dt);
    this.shadowBlob.scale.set(this.shadowScale, 1, this.shadowScale);
    (this.shadowBlob.material as THREE.MeshBasicMaterial).opacity = this.shadowOpacity;
  }

  /** Dynamic blade energy: calm cyan at rest, intense gold as a heavy charge reaches its flash point. */
  private updateWeaponGlow(dt: number, time: number) {
    this.glowRelease = Math.max(0, this.glowRelease - dt * 3.8);
    const charging = this.state === 'charge' ? this.heavyPower : 0;
    const heat = clamp01(Math.max(charging, this.glowRelease));
    this.trailColor.copy(this.coolColor).lerp(this.warmColor, smoothstep(0.2, 0.85, heat));
    this.edgeMat.emissive.copy(this.trailColor);
    this.gemMat.emissive.copy(this.trailColor);
    const idlePulse = Math.sin(time * 2.3) * 0.06;
    this.edgeMat.color.setRGB(lerp(0.84, 1.0, heat), lerp(0.97, 0.8, heat), lerp(0.93, 0.46, heat));
    this.gemMat.color.setRGB(lerp(0.56, 1.0, heat), lerp(0.98, 0.91, heat), lerp(0.9, 0.62, heat));
    this.edgeMat.emissiveIntensity = 0.55 + idlePulse + charging * 1.05 + this.glowRelease * 1.55;
    this.gemMat.emissiveIntensity = 1.5 + charging * 1.45 + this.glowRelease * 1.9;
  }

  /** Samples the greatsword's cutting edge while the swing is active and feeds the ribbon trail. */
  private updateWeaponTrail(time: number) {
    const st = this.state;
    const life = st === 'heavy' || this.attackHeavy ? 0.23 : 0.155;
    if (this.weaponOut && (st === 'attack' || st === 'heavy')) {
      const def = this.attackDef;
      const p = this.stateTime / def.duration;
      const lo = this.attackHeavy ? 0.15 : 0.14;
      const hi = this.attackHeavy ? 0.76 : 0.75;
      if (p > lo && p < hi) {
        this.root.updateMatrixWorld(true);
        this.trailTip.set(0.25, 3.55, 0); this.weaponG.localToWorld(this.trailTip);
        this.trailBase.set(0.21, 0.82, 0); this.weaponG.localToWorld(this.trailBase);
        if (this.attackHeavy) this.trailColor.copy(this.warmColor).lerp(this.coolColor, 1 - clamp01(this.heavyPower));
        else this.trailColor.copy(this.coolColor).lerp(this.lightTrailColor, 0.55);
        this.trail.push(this.trailTip, this.trailBase, time);
      }
    } else if (st !== 'dead') {
      this.trailColor.copy(this.coolColor);
    }
    this.trail.update(time, life, this.trailColor, st === 'heavy' ? 1.05 : 0.82);
  }
}
