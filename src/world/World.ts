import * as THREE from 'three';
import { createNoise2D } from 'simplex-noise';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { createAtlas, makeCrossGeometry, TILE, type Atlas } from './TextureAtlas';
import { createBlockMaterials, VoxelBuilder, type BlockMaterialSet } from './VoxelBuilder';
import { RNG, clamp, clamp01, lerp, smoothstep, TAU } from '../core/Utils';

export const GRID = 112;
export const BLOCK = 1.6;
export const HALF_MAP = ((GRID - 1) / 2) * BLOCK;
export const WATER_Y = 5.65;

export interface PathSample {
  x: number; z: number; y: number; level: number; t: number;
}
export interface Landmark {
  name: string; sub: string; x: number; z: number; r: number;
}
export interface Pickup {
  kind: 'flower';
  name: string;
  pos: THREE.Vector3;
  group: THREE.Group;
  collected: boolean;
  phase: number;
}
interface Bridge {
  x: number; z: number; dirX: number; dirZ: number; length: number; deckY: number; halfWidth: number;
}
interface Scoutfly {
  t: number; offset: number; lift: number; speed: number; phase: number;
}

const WAYPOINTS: [number, number][] = [
  [52, 62], [42, 54], [31, 46], [24, 41], [20, 36], [11, 28], [2, 17],
  [-7, 7], [-17, -7], [-29, -23], [-39, -35], [-46, -46],
];

const GRASS_COLOR = new THREE.Color('#ffffff');

function riverXAt(z: number) {
  return 6 + 16 * Math.sin(z * 0.033 + 0.6) + 4 * Math.sin(z * 0.09 + 0.2);
}
function riverWidthAt(z: number) {
  return 5.1 + 0.8 * Math.sin(z * 0.07 + 0.4);
}

export class World {
  readonly scene: THREE.Scene;
  readonly atlas: Atlas;
  readonly materials: BlockMaterialSet;
  readonly sunDir = new THREE.Vector3(-0.58, 0.36, 0.43).normalize();
  readonly camp = new THREE.Vector3(52, 0, 62);
  readonly arena = new THREE.Vector3(-46, 0, -46);
  readonly ancientTree = new THREE.Vector3(-3, 0, -12);
  readonly arenaRadius = 20;
  readonly campY: number;
  readonly arenaY: number;
  readonly startPos = new THREE.Vector3(58, 0, 67.5);
  readonly bossSpawn = new THREE.Vector3(-46, 0, -49);
  readonly landmarks: Landmark[] = [
    { name: '雾隐营地', sub: 'HUNTERS’ REST', x: 52, z: 62, r: 16 },
    { name: '翠风原', sub: 'THE EMERALD DOWNS', x: 26, z: 45, r: 20 },
    { name: '镜溪古桥', sub: 'MIRROR CREEK BRIDGE', x: 20, z: 35, r: 14 },
    { name: '古树岭', sub: 'ELDERWOOD RISE', x: -6, z: -5, r: 21 },
    { name: '赤枫谷', sub: 'EMBER MAPLE VALE', x: -29, z: -24, r: 23 },
    { name: '烬角王庭', sub: 'COURT OF THE EMBERHORN', x: -46, z: -46, r: 31 },
  ];

  levels = new Int16Array(GRID * GRID);
  topKeys: string[] = new Array(GRID * GRID).fill('grass');
  pathDist = new Float32Array(GRID * GRID);
  riverDist = new Float32Array(GRID * GRID);
  path: PathSample[] = [];
  bridge: Bridge | null = null;
  landmarksReady = false;

  terrainBuilder = new VoxelBuilder();
  decorBuilder = new VoxelBuilder();

  sun!: THREE.DirectionalLight;
  fill!: THREE.DirectionalLight;
  hemi!: THREE.HemisphereLight;
  sky!: THREE.Mesh;
  skyMat!: THREE.ShaderMaterial;
  sunSprite!: THREE.Sprite;
  water!: THREE.Mesh;
  waterMat!: THREE.ShaderMaterial;
  cloudMesh!: THREE.InstancedMesh;
  farGroup = new THREE.Group();
  grassMat!: THREE.MeshStandardMaterial;
  windUniform = { value: 0 };
  birds: { group: THREE.Group; wingL: THREE.Group; wingR: THREE.Group; a: number; r: number; y: number; speed: number; phase: number }[] = [];
  fireflies!: THREE.Points;
  fireflyData: { x0: number; z0: number; y0: number; r: number; speed: number; phase: number }[] = [];
  scoutflies!: THREE.Points;
  scoutflyData: Scoutfly[] = [];
  runeMats: THREE.MeshBasicMaterial[] = [];
  runeRings: THREE.Mesh[] = [];
  campfire!: { pos: THREE.Vector3; flames: THREE.Mesh[]; light: THREE.PointLight; baseY: number };
  pickups: Pickup[] = [];
  readonly colliders: { x: number; z: number; r: number }[] = [];
  grassCount = 0;
  treeCount = 0;
  instanceCount = 0;
  drawCallsBefore = 0;
  minimapBase!: HTMLCanvasElement;
  scoutTexture!: THREE.CanvasTexture;
  arenaGlow!: THREE.PointLight;
  arenaGlowBase = 75;
  arenaHeat = 0;
  gate: { x: number; z: number; y: number; yaw: number; dirX: number; dirZ: number } | null = null;
  pathCurve!: THREE.CatmullRomCurve3;
  private noise2D: (x: number, y: number) => number;
  private rng = new RNG('cang-ling-2026');
  private timeAcc = 0;
  private decorFinalized = false;
  private lastPlayerPos = new THREE.Vector3();

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.atlas = createAtlas();
    this.materials = createBlockMaterials(this.atlas.texture);
    const nr = new RNG('height-field-77');
    this.noise2D = createNoise2D(() => nr.next());
    this.campY = (12 + 1) * BLOCK;
    this.arenaY = (7 + 1) * BLOCK;
    this.startPos.y = this.campY;
    this.bossSpawn.y = this.arenaY;
    this.camp.y = this.campY;
    this.arena.y = this.arenaY;
    this.scene.fog = new THREE.FogExp2(0xc8c9b6, 0.0034);
    this.scoutTexture = this.makeGlowTexture();
    this.ensureWindMaterial();
  }

  async build(progress: (p: number, label: string) => Promise<void>) {
    await progress(0.08, '勘测苍岭地貌');
    this.generatePath();
    this.generateHeights();
    await progress(0.2, '铺开河谷与山脊');
    this.classifyTerrain();
    this.buildTerrain();
    await progress(0.4, '种下赤枫与千年古树');
    this.buildFeatures();
    await progress(0.58, '搭起雾隐营地与镜溪古桥');
    this.buildCamp();
    this.buildBridge();
    await progress(0.7, '点亮烬角王庭');
    this.buildArena();
    this.buildSigns();
    this.buildPickups();
    await progress(0.8, '卷起流云与风');
    this.buildEnvironment();
    await progress(0.9, '校准引路萤与猎人地图');
    this.finalizeDecor();
    this.buildMinimap();
    this.landmarksReady = true;
    await progress(0.97, '唤醒烬角兽');
  }

  // -------------------------------------------------------------------------
  // Height field
  // -------------------------------------------------------------------------
  private fbm(x: number, z: number, octaves = 4, lacunarity = 2, gain = 0.5) {
    let amp = 1, freq = 1, sum = 0, norm = 0;
    for (let i = 0; i < octaves; i++) {
      sum += this.noise2D(x * freq, z * freq) * amp;
      norm += amp; amp *= gain; freq *= lacunarity;
    }
    return sum / norm;
  }
  private ridged(x: number, z: number, octaves = 3) {
    let amp = 1, freq = 1, sum = 0, norm = 0;
    for (let i = 0; i < octaves; i++) {
      const v = 1 - Math.abs(this.noise2D(x * freq + 31.4, z * freq - 17.2));
      sum += v * v * amp; norm += amp; amp *= 0.5; freq *= 2.1;
    }
    return sum / norm;
  }
  private worldX(i: number) { return (i - (GRID - 1) / 2) * BLOCK; }
  private worldZ(j: number) { return (j - (GRID - 1) / 2) * BLOCK; }
  private cellIndex(x: number, z: number) {
    const i = clamp(Math.round(x / BLOCK + (GRID - 1) / 2), 0, GRID - 1);
    const j = clamp(Math.round(z / BLOCK + (GRID - 1) / 2), 0, GRID - 1);
    return j * GRID + i;
  }
  private hash(i: number, j: number, k = 0) {
    let n = Math.imul(i + 101, 374761393) + Math.imul(j + 53, 668265263) + Math.imul(k + 7, 1447);
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
  }

  private generatePath() {
    const pts = WAYPOINTS.map(([x, z]) => new THREE.Vector3(x, 0, z));
    this.pathCurve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.5);
    const samples = this.pathCurve.getSpacedPoints(208);
    this.path = samples.map((p, i) => {
      const t = i / (samples.length - 1);
      const wobble = 0.8 * Math.sin(t * Math.PI * 2.1 + 0.3) + 0.32 * Math.sin(t * Math.PI * 5.2);
      const level = clamp(Math.round(12 - 5 * t + wobble), 7, 12);
      return { x: p.x, z: p.z, level, y: (level + 1) * BLOCK, t };
    });
    // Bridge spans the river corridor. Pick up the path segment around the river.
    let first = -1, last = -1;
    for (let i = 0; i < this.path.length; i++) {
      const s = this.path[i];
      const width = riverWidthAt(s.z);
      const near = Math.abs(s.x - riverXAt(s.z)) < width + 5.3;
      if (near) { if (first < 0) first = i; last = i; }
      else if (first >= 0 && last >= 0 && i - last > 5) break;
    }
    if (first >= 0) {
      const a = this.path[Math.max(0, first - 2)];
      const b = this.path[Math.min(this.path.length - 1, last + 2)];
      let deckLevel = 7;
      for (let i = Math.max(0, first - 2); i <= Math.min(this.path.length - 1, last + 2); i++) deckLevel = Math.max(deckLevel, this.path[i].level);
      const dx = b.x - a.x, dz = b.z - a.z;
      const len = Math.hypot(dx, dz);
      this.bridge = {
        x: a.x, z: a.z, dirX: dx / len, dirZ: dz / len, length: len,
        deckY: (deckLevel + 1) * BLOCK + 0.28, halfWidth: 2.7,
      };
    }
  }

  private generateHeights() {
    const cx = this.camp.x, cz = this.camp.z, ax = this.arena.x, az = this.arena.z;
    for (let j = 0; j < GRID; j++) {
      for (let i = 0; i < GRID; i++) {
        const x = this.worldX(i), z = this.worldZ(j);
        // gentle central valley
        let h = 8.4 + this.fbm(x * 0.014, z * 0.014, 4) * 4.9 + (1 - Math.abs(this.fbm(x * 0.0055 + 7.3, z * 0.0055 - 2.1, 3))) * 2.0;
        // mountain belt on the west and north (the back of the vista)
        const mw = smoothstep(51, 86, -x);
        h += mw * (8 + 10 * this.ridged(x * 0.016, z * 0.016, 3));
        const mn = smoothstep(52, 86, -z);
        h += mn * (7 + 9 * this.ridged(x * 0.015 + 11.1, z * 0.015 - 3.2, 3));
        h += smoothstep(78, 94, x) * 4.5;
        h += smoothstep(78, 94, z) * 4.5;
        h = clamp(h, 4.6, 37.5);

        // river carve (flat bed at level 2, stepped banks)
        const dR = Math.abs(x - riverXAt(z));
        const rw = riverWidthAt(z);
        const rm = 1 - smoothstep(rw, rw + 6.2, dR);
        h = lerp(h, 2, rm);
        this.riverDist[j * GRID + i] = dR;

        // flatten and lower the trail toward the arena
        let minD = Infinity, nearest: PathSample = this.path[0];
        for (let k = 0; k < this.path.length; k++) {
          const s = this.path[k];
          const d = (s.x - x) * (s.x - x) + (s.z - z) * (s.z - z);
          if (d < minD) { minD = d; nearest = s; }
        }
        const pd = Math.sqrt(minD);
        this.pathDist[j * GRID + i] = pd;
        const flatten = (1 - smoothstep(3.3, 9.5, pd)) * (1 - rm);
        h = lerp(h, nearest.level, flatten);

        const dc = Math.hypot(x - cx, z - cz);
        const cw = 1 - smoothstep(11.5, 19, dc);
        h = lerp(h, 12, cw);

        const da = Math.hypot(x - ax, z - az);
        const aw = 1 - smoothstep(20, 33, da);
        h = lerp(h, 7, aw);

        this.levels[j * GRID + i] = clamp(Math.round(h), 2, 38);
      }
    }
  }

  private classifyTerrain() {
    const ax = this.arena.x, az = this.arena.z, cx = this.camp.x, cz = this.camp.z;
    for (let j = 0; j < GRID; j++) {
      for (let i = 0; i < GRID; i++) {
        const idx = j * GRID + i;
        const x = this.worldX(i), z = this.worldZ(j);
        const lvl = this.levels[idx];
        const pd = this.pathDist[idx];
        const rd = this.riverDist[idx];
        const rw = riverWidthAt(z);
        const da = Math.hypot(x - ax, z - az);
        const dc = Math.hypot(x - cx, z - cz);
        const r = this.hash(i, j, 2);
        let key: string;
        if (rd < rw + 0.2 || lvl <= 2) {
          key = 'riverbed';
        } else if (da < 19.8) {
          if (da < 3.8) key = 'rune';
          else if (da > 9.6 && da < 11.0 && r > 0.32) key = 'rune';
          else if (r < 0.16) key = 'moss';
          else if (r < 0.27) key = 'ember';
          else key = 'arena';
        } else if (dc < 11.2) {
          if (dc < 2.7 || r < 0.2) key = 'path';
          else if (r > 0.82) key = 'moss';
          else key = 'grass';
        } else if (pd < 3.25) {
          key = r > 0.88 ? 'gravel' : 'path';
        } else if (rd < rw + 2.3 && lvl <= 5) {
          key = r > 0.55 ? 'sand' : 'gravel';
        } else {
          const valleyValue = smoothstep(60, 41, da + this.fbm(x * 0.05, z * 0.05, 2) * 9);
          if (lvl >= 25) key = 'snow';
          else if (lvl >= 20 || ((x < -63 || z < -61) && lvl >= 14)) key = 'stone';
          else if (valleyValue > 0.42) key = r > 0.9 ? 'moss' : 'autumn';
          else if (r > 0.9) key = 'moss';
          else key = 'grass';
        }
        this.topKeys[idx] = key;
      }
    }
  }

  private subKey(top: string, depth: number) {
    if (depth === 0) return top;
    if (top === 'riverbed') return depth === 1 ? 'mud' : 'gravel';
    if (top === 'sand' || top === 'gravel') return depth === 1 ? 'sand' : 'stone';
    if (top === 'grass' || top === 'autumn' || top === 'moss' || top === 'path') return depth <= 2 ? 'dirt' : 'stone';
    if (top === 'arena' || top === 'rune' || top === 'ember') return depth <= 2 ? 'stone_dark' : 'stone';
    return 'stone';
  }

  private buildTerrain() {
    const b = this.terrainBuilder;
    const tint = new THREE.Color();
    for (let j = 0; j < GRID; j++) {
      for (let i = 0; i < GRID; i++) {
        const idx = j * GRID + i;
        const h = this.levels[idx];
        let minNeighbor = h;
        if (i > 0) minNeighbor = Math.min(minNeighbor, this.levels[idx - 1]);
        if (i < GRID - 1) minNeighbor = Math.min(minNeighbor, this.levels[idx + 1]);
        if (j > 0) minNeighbor = Math.min(minNeighbor, this.levels[idx - GRID]);
        if (j < GRID - 1) minNeighbor = Math.min(minNeighbor, this.levels[idx + GRID]);
        const startK = Math.max(0, Math.min(h, minNeighbor) - 1);
        const x = this.worldX(i), z = this.worldZ(j);
        const top = this.topKeys[idx];
        const chunk = `t${Math.floor(i / 38)}_${Math.floor(j / 38)}`;
        for (let k = startK; k <= h; k++) {
          const key = k === h ? top : this.subKey(top, h - k);
          const v = 0.9 + this.hash(i, j, k + 11) * 0.16;
          // autumn and arena blocks get a warm, slightly darker patina
          tint.setRGB(v, v, v * 0.97);
          b.add(key, x, (k + 0.5) * BLOCK, z, BLOCK, BLOCK, BLOCK, 0, 0, 0, tint, chunk);
        }
      }
    }
  }

  // -------------------------------------------------------------------------
  // Sampling API
  // -------------------------------------------------------------------------
  private cellTop(i: number, j: number) {
    return (this.levels[j * GRID + i] + 1) * BLOCK;
  }
  private rawHeight(x: number, z: number) {
    const fi = clamp(x / BLOCK + (GRID - 1) / 2, 0, GRID - 1.001);
    const fj = clamp(z / BLOCK + (GRID - 1) / 2, 0, GRID - 1.001);
    const i0 = Math.floor(fi), j0 = Math.floor(fj);
    const tx = fi - i0, tz = fj - j0;
    const y00 = this.cellTop(i0, j0), y10 = this.cellTop(i0 + 1, j0);
    const y01 = this.cellTop(i0, j0 + 1), y11 = this.cellTop(i0 + 1, j0 + 1);
    return lerp(lerp(y00, y10, tx), lerp(y01, y11, tx), tz);
  }
  /** Returns terrain / bridge top height at world x,z (smooth bilinear ground). */
  getHeight(x: number, z: number) {
    const raw = this.rawHeight(x, z);
    const br = this.bridge;
    if (br) {
      const dx = x - br.x, dz = z - br.z;
      const along = dx * br.dirX + dz * br.dirZ;
      const lat = -dx * br.dirZ + dz * br.dirX;
      if (Math.abs(lat) <= br.halfWidth + 0.15) {
        if (along >= 0 && along <= br.length) return br.deckY;
        if (along >= -1.7 && along < 0) return lerp(raw, br.deckY, smoothstep(0, 1, (along + 1.7) / 1.7));
        if (along > br.length && along <= br.length + 1.7) {
          return lerp(br.deckY, Math.max(br.deckY, raw), (along - br.length) / 1.7);
        }
      }
      if (along > -1.7 && along < br.length + 1.7 && Math.abs(lat) < br.halfWidth) return Math.max(raw, br.deckY);
    }
    return raw;
  }
  isOnBridge(x: number, z: number) {
    const br = this.bridge; if (!br) return false;
    const dx = x - br.x, dz = z - br.z;
    const along = dx * br.dirX + dz * br.dirZ;
    const lat = -dx * br.dirZ + dz * br.dirX;
    return along >= -0.2 && along <= br.length + 0.2 && Math.abs(lat) <= br.halfWidth;
  }
  isWaterAt(x: number, z: number) {
    if (this.isOnBridge(x, z)) return false;
    return this.rawHeight(x, z) < WATER_Y - 0.15;
  }
  surfaceAt(x: number, z: number) {
    return this.topKeys[this.cellIndex(x, z)];
  }
  clampToWorld(pos: THREE.Vector3) {
    const lim = 81;
    pos.x = clamp(pos.x, -lim, lim);
    pos.z = clamp(pos.z, -lim, lim);
  }
  pathPointAt(t: number) {
    const f = clamp01(t) * (this.path.length - 1);
    const i = Math.min(this.path.length - 1, Math.floor(f));
    return this.path[i];
  }
  bridgeCenter() {
    if (!this.bridge) return new THREE.Vector3(20, 15, 36);
    const br = this.bridge;
    return new THREE.Vector3(br.x + br.dirX * br.length * 0.5, br.deckY + 2.2, br.z + br.dirZ * br.length * 0.5);
  }

  // -------------------------------------------------------------------------
  // Minimap
  // -------------------------------------------------------------------------
  private buildMinimap() {
    const size = 320;
    const c = document.createElement('canvas'); c.width = c.height = size;
    const ctx = c.getContext('2d')!;
    const img = ctx.createImageData(size, size);
    const palette: Record<string, [number, number, number]> = {
      grass: [93, 125, 65], moss: [81, 111, 72], autumn: [147, 80, 46], stone: [112, 118, 114],
      snow: [212, 220, 215], sand: [178, 157, 111], gravel: [125, 126, 113], path: [160, 139, 100],
      dirt: [106, 76, 52], mud: [72, 58, 44], riverbed: [41, 84, 86], arena: [87, 89, 83],
      rune: [129, 104, 66], ember: [78, 65, 60], brick: [95, 99, 96], basalt: [49, 52, 57],
      planks: [141, 107, 71], gravel2: [120, 120, 110],
    };
    const clampI = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
    for (let py = 0; py < size; py++) {
      for (let px = 0; px < size; px++) {
        const x = (px / (size - 1) * 2 - 1) * HALF_MAP;
        const z = (py / (size - 1) * 2 - 1) * HALF_MAP;
        const i = clampI(Math.round(x / BLOCK + (GRID - 1) / 2), 0, GRID - 1);
        const j = clampI(Math.round(z / BLOCK + (GRID - 1) / 2), 0, GRID - 1);
        const key = this.topKeys[j * GRID + i];
        let col = palette[key] || [84, 108, 65];
        // shade using a northwest hillshade
        const l = this.levels[j * GRID + i];
        const lw = this.levels[j * GRID + clampI(i - 1, 0, GRID - 1)];
        const ln = this.levels[clampI(j - 1, 0, GRID - 1) * GRID + i];
        const slope = clampI(((l - lw) + (l - ln)) * 16, -38, 45);
        let r = col[0] + slope, g = col[1] + slope, bcol = col[2] + slope;
        if (key === 'riverbed') { r = 44; g = 104 + (l === 2 ? 18 : 0); bcol = 113; }
        // rim darkening outside the playable square
        if (Math.max(Math.abs(x), Math.abs(z)) > 83) { r *= 0.68; g *= 0.68; bcol *= 0.68; }
        const n = this.hash(i, j, 31) * 12 - 6;
        const o = (py * size + px) * 4;
        img.data[o] = clampI(r + n, 0, 255);
        img.data[o + 1] = clampI(g + n, 0, 255);
        img.data[o + 2] = clampI(bcol + n, 0, 255);
        img.data[o + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    // draw the trail as a soft dashed dirt-gold line
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.strokeStyle = 'rgba(245, 218, 159, 0.82)'; ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let k = 0; k < this.path.length; k += 2) {
      const s = this.path[k];
      const mx = (s.x / HALF_MAP * 0.5 + 0.5) * size;
      const my = (s.z / HALF_MAP * 0.5 + 0.5) * size;
      if (k === 0) ctx.moveTo(mx, my); else ctx.lineTo(mx, my);
    }
    ctx.stroke();
    ctx.strokeStyle = 'rgba(30, 25, 20, 0.45)'; ctx.lineWidth = 4.5;
    ctx.globalCompositeOperation = 'destination-over';
    ctx.stroke();
    ctx.globalCompositeOperation = 'source-over';
    // arena ring
    const amx = (this.arena.x / HALF_MAP * 0.5 + 0.5) * size;
    const amy = (this.arena.z / HALF_MAP * 0.5 + 0.5) * size;
    ctx.strokeStyle = 'rgba(255, 168, 87, 0.7)'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(amx, amy, this.arenaRadius / HALF_MAP * 0.5 * size, 0, TAU); ctx.stroke();
    this.minimapBase = c;
  }

  // -------------------------------------------------------------------------
  // Shared visual / placement helpers
  // -------------------------------------------------------------------------
  private makeGlowTexture() {
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const ctx = c.getContext('2d')!;
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.18, 'rgba(255,255,255,0.95)');
    g.addColorStop(0.45, 'rgba(255,255,255,0.32)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  private ensureWindMaterial() {
    const mat = this.materials.atlas.clone();
    mat.alphaTest = 0.46;
    mat.side = THREE.DoubleSide;
    mat.name = 'windy-foliage-cards';
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uWindTime = this.windUniform;
      shader.vertexShader = 'uniform float uWindTime;\n' + shader.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec3 windOrigin = instanceMatrix[3].xyz;
          float windSway = sin(uWindTime * 1.65 + windOrigin.x * 0.37 + windOrigin.z * 0.29)
            + 0.35 * sin(uWindTime * 3.3 + windOrigin.x * 0.81);
          transformed.x += windSway * 0.085 * uv.y * uv.y;
          transformed.z += windSway * 0.032 * uv.y * uv.y;
        #endif`,
      );
    };
    mat.customProgramCacheKey = () => 'voxel-wind-cards';
    this.grassMat = mat;
  }

  private localPoint(ox: number, oz: number, yaw: number, lx: number, lz: number) {
    const c = Math.cos(yaw), s = Math.sin(yaw);
    return [ox + lx * c + lz * s, oz - lx * s + lz * c];
  }
  private addLocal(
    builder: VoxelBuilder, def: string,
    ox: number, oy: number, oz: number, yaw: number,
    lx: number, ly: number, lz: number,
    sx: number, sy: number, sz: number,
    rx = 0, ry = 0, rz = 0,
    color?: THREE.ColorRepresentation, chunk = 'structures',
  ) {
    const [wx, wz] = this.localPoint(ox, oz, yaw, lx, lz);
    builder.add(def, wx, oy + ly, wz, sx, sy, sz, rx, yaw + ry, rz, color, chunk);
  }
  private addCollider(x: number, z: number, r: number) { this.colliders.push({ x, z, r }); }
  /** Push a circle (the hunter, a monster) out of trunks, columns and other solid landmarks. */
  resolveCollisions(pos: { x: number; z: number }, radius: number, skipArena = false) {
    for (let pass = 0; pass < 2; pass++) {
      for (const c of this.colliders) {
        if (skipArena && Math.hypot(c.x - this.arena.x, c.z - this.arena.z) < 19) continue;
        const dx = pos.x - c.x, dz = pos.z - c.z;
        const rr = radius + c.r;
        const d2 = dx * dx + dz * dz;
        if (d2 < rr * rr && d2 > 1e-6) {
          const d = Math.sqrt(d2);
          const push = rr - d;
          pos.x += (dx / d) * push;
          pos.z += (dz / d) * push;
        }
      }
    }
  }
  private cellCenter(x: number, z: number) {
    const i = clamp(Math.round(x / BLOCK + (GRID - 1) / 2), 0, GRID - 1);
    const j = clamp(Math.round(z / BLOCK + (GRID - 1) / 2), 0, GRID - 1);
    const idx = j * GRID + i;
    return { i, j, idx, x: this.worldX(i), z: this.worldZ(j), level: this.levels[idx], top: this.cellTop(i, j), key: this.topKeys[idx] };
  }
  private validNature(x: number, z: number, pathMin = 5.5, arenaMin = 27, campMin = 14, riverPad = 3.0) {
    const c = this.cellCenter(x, z);
    if (c.key === 'path' || c.key === 'riverbed' || c.key === 'arena' || c.key === 'rune' || c.key === 'ember') return null;
    if (this.pathDist[c.idx] < pathMin) return null;
    if (this.riverDist[c.idx] < riverWidthAt(c.z) + riverPad) return null;
    if (Math.hypot(c.x - this.camp.x, c.z - this.camp.z) < campMin) return null;
    if (Math.hypot(c.x - this.arena.x, c.z - this.arena.z) < arenaMin) return null;
    if (Math.hypot(c.x - this.ancientTree.x, c.z - this.ancientTree.z) < 12) return null;
    if (this.isOnBridge(c.x, c.z)) return null;
    if (Math.abs(c.x) > 81 || Math.abs(c.z) > 81) return null;
    return c;
  }

  // -------------------------------------------------------------------------
  // Flora & fauna of the block world
  // -------------------------------------------------------------------------
  private buildFeatures() {
    const b = this.decorBuilder;
    const rng = new RNG('cang-ling-flora-52');

    // --- the colossal Elderwood -------------------------------------------
    this.buildAncientTree();

    // --- individual voxel trees with Poisson-ish spacing -------------------
    const taken = new Map<string, [number, number][]>();
    const gridSize = 5.5;
    const keyOf = (x: number, z: number) => `${Math.floor((x + 100) / gridSize)}_${Math.floor((z + 100) / gridSize)}`;
    const fits = (x: number, z: number, minD: number) => {
      const gx = Math.floor((x + 100) / gridSize), gz = Math.floor((z + 100) / gridSize);
      for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) {
        const arr = taken.get(`${gx + a}_${gz + c}`);
        if (!arr) continue;
        for (const [px, pz] of arr) if ((px - x) ** 2 + (pz - z) ** 2 < minD * minD) return false;
      }
      return true;
    };
    const maxTrees = 238;
    for (let attempt = 0; attempt < 4200 && this.treeCount < maxTrees; attempt++) {
      const rx = rng.range(-81, 81), rz = rng.range(-81, 81);
      const c = this.cellCenter(rx, rz);
      const x = c.x, z = c.z;
      const isSnow = c.key === 'snow';
      if (!['grass', 'moss', 'autumn', 'snow', 'stone'].includes(c.key) || isSnow === false && c.level >= 25) continue;
      if (this.pathDist[c.idx] < 6.2 || this.riverDist[c.idx] < riverWidthAt(z) + 3.5) continue;
      if (Math.hypot(x - this.camp.x, z - this.camp.z) < 17 || Math.hypot(x - this.arena.x, z - this.arena.z) < 28.5) continue;
      if (Math.hypot(x - this.ancientTree.x, z - this.ancientTree.z) < 13) continue;
      if (Math.abs(x) > 82 || Math.abs(z) > 82) continue;
      const slope = Math.max(
        Math.abs(c.level - this.levels[c.idx - 1]), Math.abs(c.level - this.levels[c.idx + 1]),
        Math.abs(c.level - this.levels[c.idx - GRID]), Math.abs(c.level - this.levels[c.idx + GRID]),
      );
      if (slope > 3) continue;
      const minDist = isSnow ? 3.6 : 4.3;
      if (!fits(x, z, minDist)) continue;
      const valleyVal = smoothstep(61, 41, Math.hypot(x - this.arena.x, z - this.arena.z) + this.fbm(x * 0.05, z * 0.05, 2) * 9);
      let type: 'oak' | 'maple' | 'gold' | 'pine' | 'pineSnow';
      if (isSnow || (c.level >= 19 && rng.chance(0.8))) type = 'pineSnow';
      else if (valleyVal > 0.4) type = rng.chance(0.72) ? 'maple' : rng.chance(0.55) ? 'gold' : 'maple';
      else if (c.level >= 15 || (z < -26 && rng.chance(0.62))) type = 'pine';
      else type = rng.chance(0.16) ? 'maple' : rng.chance(0.08) ? 'gold' : 'oak';
      const scale = rng.range(0.84, 1.22) * (type === 'oak' || type === 'maple' ? 1.05 : 1.0);
      const chunk = `f${Math.floor((x + 100) / 45)}_${Math.floor((z + 100) / 45)}`;
      this.buildTree(type, x, c.top, z, scale, rng, chunk);
      const arr = taken.get(keyOf(x, z)); if (arr) arr.push([x, z]); else taken.set(keyOf(x, z), [[x, z]]);
      this.addCollider(x, z, 0.72 * scale);
      this.treeCount++;
    }

    // --- bushes, boulders, fallen logs ------------------------------------
    for (let n = 0; n < 260; n++) {
      const x = rng.range(-78, 78), z = rng.range(-78, 78);
      const c = this.validNature(x, z, 4.6, 27, 12, 2.6);
      if (!c || !['grass', 'moss', 'autumn'].includes(c.key)) continue;
      const valley = smoothstep(58, 42, Math.hypot(x - this.arena.x, z - this.arena.z));
      const defs = valley > 0.35 ? ['leaf_red', 'leaf_gold', 'leaf_dark_red'] : ['leaf_green', 'leaf_green', 'leaf_gold'];
      const count = rng.int(3, 6);
      for (let k = 0; k < count; k++) {
        const s = rng.range(0.75, 1.25);
        const v = rng.range(0.84, 1.06);
        b.add(rng.pick(defs), c.x + rng.range(-0.8, 0.8), c.top + s * 0.36 + rng.range(0, 0.5), c.z + rng.range(-0.8, 0.8),
          s, s * 0.8, s, 0, rng.range(0, TAU), 0, new THREE.Color(v, v, v * 0.94), 'bushes');
      }
    }
    for (let n = 0; n < 170; n++) {
      const x = rng.range(-78, 78), z = rng.range(-78, 78);
      const c = this.validNature(x, z, 4.2, 27, 12, 2.2);
      if (!c) continue;
      const count = rng.int(3, 7);
      let radius = 0;
      for (let k = 0; k < count; k++) {
        const s = rng.range(0.9, 2.1);
        const ox = rng.range(-1.3, 1.3), oz = rng.range(-1.3, 1.3);
        radius = Math.max(radius, Math.hypot(ox, oz) + s * 0.4);
        const colors = ['stone', 'stone_dark', 'moss', 'stone', 'basalt'];
        b.add(rng.pick(colors), c.x + ox, c.top + s * 0.38 + rng.range(0, 0.45), c.z + oz,
          s * rng.range(0.85, 1.1), s * 0.8, s * rng.range(0.85, 1.1), 0, rng.range(0, TAU), 0,
          new THREE.Color().setScalar(rng.range(0.82, 1.04)), 'rocks');
      }
      if (radius > 1.8) this.addCollider(c.x, c.z, radius * 0.72);
    }
    for (let n = 0; n < 80; n++) {
      const x = rng.range(-78, 78), z = rng.range(-78, 78);
      const c = this.validNature(x, z, 4.6, 27, 12, 3.0);
      if (!c || !['grass', 'moss', 'autumn'].includes(c.key)) continue;
      const yaw = rng.range(0, TAU);
      const len = rng.range(2.6, 4.2);
      b.add('log', c.x, c.top + 0.42, c.z, 0.72, 0.72, len, 0, yaw, 0, new THREE.Color(0.82, 0.8, 0.76), 'fallenlogs');
      for (let k = 0; k < 3; k++) {
        const s = rng.range(0.16, 0.3);
        b.add(rng.chance(0.5) ? 'moss' : 'leaf_green', c.x + rng.range(-1.2, 1.2), c.top + 0.74, c.z + rng.range(-1.4, 1.4),
          s, 0.3, s, 0, rng.range(0, TAU), 0, new THREE.Color(0.8, 1, 0.8), 'fallenlogs');
      }
      this.addCollider(c.x, c.z, 0.65);
    }

    // --- ember & spirit crystal outcrops ----------------------------------
    for (let n = 0; n < 80; n++) {
      const a = rng.range(0, TAU), r = rng.range(22, 35);
      const x = this.arena.x + Math.cos(a) * r, z = this.arena.z + Math.sin(a) * r;
      const c = this.validNature(x, z, 4.2, 20.5, 14, 2.4);
      if (!c || c.level < 4) continue;
      if (!rng.chance(0.6)) continue;
      const shards = rng.int(2, 3);
      for (let k = 0; k < shards; k++) {
        const h = rng.range(0.45, 1.15);
        b.add('ember_crystal', c.x + rng.range(-0.8, 0.8), c.top + h * 0.44, c.z + rng.range(-0.8, 0.8),
          rng.range(0.19, 0.31), h, rng.range(0.19, 0.31), rng.range(-0.28, 0.28), rng.range(0, TAU), rng.range(-0.3, 0.3),
          new THREE.Color(1, 0.85 + k * 0.03, 0.72), 'crystals');
      }
      this.addCollider(c.x, c.z, 0.62);
    }
    for (let n = 0; n < 40; n++) {
      const a = rng.range(0, TAU), r = rng.range(7.3, 11.5);
      const x = this.ancientTree.x + Math.cos(a) * r, z = this.ancientTree.z + Math.sin(a) * r;
      const c = this.validNature(x, z, 4.5, 27, 14, 2.4);
      if (!c) continue;
      for (let k = 0; k < rng.int(3, 4); k++) {
        const h = rng.range(0.55, 1.4);
        b.add('cyan_crystal', c.x + rng.range(-0.6, 0.6), c.top + h * 0.44, c.z + rng.range(-0.6, 0.6),
          rng.range(0.18, 0.3), h, rng.range(0.18, 0.3), rng.range(-0.3, 0.3), rng.range(0, TAU), rng.range(-0.3, 0.3),
          new THREE.Color(0.82, 1, 0.94), 'crystals');
      }
    }

    this.buildGroundCards();
  }

  private buildTree(type: 'oak' | 'maple' | 'gold' | 'pine' | 'pineSnow', x: number, top: number, z: number, scale: number, rng: RNG, chunk: string) {
    const b = this.decorBuilder;
    const pine = type === 'pine' || type === 'pineSnow';
    const trunkBlocks = pine ? rng.int(8, 11) : rng.int(5, 7);
    const blockH = BLOCK * scale;
    const trunkW = BLOCK * (pine ? 0.48 : 0.62) * scale;
    const bark = new THREE.Color(0.82 + rng.range(-0.05, 0.08), 0.8, 0.78);
    for (let k = 0; k < trunkBlocks; k++) {
      b.add('log', x, top - 0.05 + k * blockH + blockH * 0.5, z, trunkW, blockH * 1.01, trunkW, 0, rng.range(-0.08, 0.08), 0, bark, chunk);
    }
    // chunky buttress roots
    const roots = pine ? 3 : 4;
    for (let k = 0; k < roots; k++) {
      const a = (k / roots) * TAU + rng.range(-0.4, 0.4);
      const len = rng.range(0.9, 1.3) * scale;
      b.add('log', x + Math.cos(a) * len * 0.55, top + 0.27, z + Math.sin(a) * len * 0.55,
        trunkW * 0.72, 0.3, len, 0, -a, 0, bark, chunk);
    }
    const canopyBase = top + trunkBlocks * blockH - 0.2;
    let defs: string[];
    if (type === 'maple') defs = ['leaf_red', 'leaf_red', 'leaf_red', 'leaf_gold', 'leaf_dark_red'];
    else if (type === 'gold') defs = ['leaf_gold', 'leaf_gold', 'leaf_red', 'leaf_gold', 'leaf_dark_red'];
    else if (type === 'pine') defs = ['pine', 'pine', 'pine', 'pine_snow'];
    else if (type === 'pineSnow') defs = ['pine_snow', 'pine_snow', 'pine', 'pine_snow'];
    else defs = ['leaf_green', 'leaf_green', 'leaf_green', 'leaf_green', 'leaf_gold'];

    if (pine) {
      const layers = 5;
      for (let i = 0; i < layers; i++) {
        const radius = (2.55 - i * 0.45) * scale * (0.92 + rng.next() * 0.16);
        const y = canopyBase + (0.2 + i * 1.45) * scale;
        const step = 1.25 * scale;
        for (let dx = -radius; dx <= radius + 0.01; dx += step) {
          for (let dz = -radius; dz <= radius + 0.01; dz += step) {
            const dist = Math.hypot(dx, dz);
            if (dist > radius + 0.2) continue;
            if (dist > radius * 0.65 && ((Math.round(dx / step) + Math.round(dz / step)) & 1) !== 0) continue;
            if (rng.chance(0.08)) continue;
            const cs = rng.range(1.35, 1.7) * scale;
            const v = rng.range(0.82, 1.05);
            b.add(rng.pick(defs), x + dx + rng.range(-0.12, 0.12), y + rng.range(-0.2, 0.2), z + dz + rng.range(-0.12, 0.12),
              cs, cs * 0.8, cs, 0, rng.range(0, TAU), 0, new THREE.Color(v, v, v * 0.96), chunk);
          }
        }
      }
      const cs = 1.15 * scale;
      b.add(defs[0], x, canopyBase + (0.2 + layers * 1.45) * scale, z, cs, cs * 1.35, cs, 0, 0, 0, undefined, chunk);
      return;
    }

    // broadleaf crown: overlapping, slightly rotated cuboid leaf clusters
    const layers = [
      { dy: 0.65, r: 2.45 }, { dy: 2.15, r: 3.06 }, { dy: 3.65, r: 2.75 }, { dy: 4.95, r: 1.65 },
    ];
    for (let li = 0; li < layers.length; li++) {
      const layer = layers[li];
      const radius = layer.r * scale;
      const step = 1.52 * scale;
      const y = canopyBase + layer.dy * scale + 0.7;
      for (let dx = -radius; dx <= radius + 0.01; dx += step) {
        for (let dz = -radius; dz <= radius + 0.01; dz += step) {
          const dist = Math.hypot(dx, dz);
          if (dist > radius + 0.15) continue;
          const cornerSkip = dist > radius * 0.74 && rng.chance(0.42);
          if (cornerSkip || rng.chance(0.1 + li * 0.025)) continue;
          const cs = rng.range(1.5, 2.0) * scale;
          const v = rng.range(0.8, 1.08);
          b.add(rng.pick(defs), x + dx + rng.range(-0.18, 0.18), y + rng.range(-0.22, 0.22), z + dz + rng.range(-0.18, 0.18),
            cs, cs * rng.range(0.72, 0.9), cs, 0, rng.range(0, TAU), 0, new THREE.Color(v, v, v * 0.93), chunk);
        }
      }
    }
    const topSize = 1.55 * scale;
    b.add(defs[0], x, canopyBase + 6.1 * scale + 0.6, z, topSize, topSize * 0.9, topSize, 0, rng.range(0, TAU), 0, undefined, chunk);
  }

  private buildAncientTree() {
    const b = this.decorBuilder;
    const rng = new RNG('elderwood-heart-1');
    const c = this.cellCenter(this.ancientTree.x, this.ancientTree.z);
    const cx = c.x, cz = c.z, base = c.top;
    this.ancientTree.set(cx, base, cz);
    this.addCollider(cx, cz, 3.1);
    const chunk = 'elderwood';
    const bark = new THREE.Color(0.9, 0.88, 0.83);
    // massive braided 2×2 trunk
    for (let k = 0; k < 15; k++) {
      for (const dx of [-0.86, 0.86]) for (const dz of [-0.86, 0.86]) {
        b.add('ancient_log', cx + dx, base - 0.2 + k * BLOCK + BLOCK * 0.5, cz + dz, 1.78, BLOCK * 1.015, 1.78,
          0, (k % 3) * 0.05, 0, bark, chunk);
      }
    }
    // spreading roots
    for (let k = 0; k < 10; k++) {
      const a = (k / 10) * TAU + rng.range(-0.25, 0.25);
      for (let s = 0; s < 3; s++) {
        const rr = 2.4 + s * 1.5;
        const h = 1.5 - s * 0.35;
        const rx = cx + Math.cos(a) * rr, rz = cz + Math.sin(a) * rr;
        const gy = this.rawHeight(rx, rz);
        b.add('ancient_log', rx, gy + h * 0.35, rz, 2.1 - s * 0.25, h, 1.9 - s * 0.2, 0, -a, 0.12,
          new THREE.Color(0.84, 0.86, 0.78), chunk);
      }
    }
    // swollen burls & glowing seams
    for (let k = 0; k < 12; k++) {
      const a = rng.range(0, TAU), y = base + rng.range(3.5, 18);
      const rr = 2.15;
      b.add('ancient_log', cx + Math.cos(a) * rr, y, cz + Math.sin(a) * rr, rng.range(1.3, 2.2), rng.range(1.4, 2.6), rng.range(1.2, 1.9),
        rng.range(-0.2, 0.2), a, 0, bark, chunk);
      if (k % 2 === 0) {
        b.add('cyan_crystal', cx + Math.cos(a) * 2.9, y + 0.2, cz + Math.sin(a) * 2.9, 0.3, rng.range(0.8, 1.6), 0.3,
          0, a, rng.range(-0.3, 0.3), new THREE.Color(0.8, 1, 0.95), chunk);
      }
    }
    // canopy layers
    const crown = [
      { dy: 20.0, r: 7.0 }, { dy: 23.3, r: 9.2 }, { dy: 26.8, r: 8.4 }, { dy: 30.0, r: 6.2 }, { dy: 32.8, r: 3.6 },
    ];
    const defs = ['ancient_leaf', 'ancient_leaf', 'leaf_green', 'ancient_leaf', 'leaf_green'];
    for (let li = 0; li < crown.length; li++) {
      const layer = crown[li];
      const step = 2.55;
      for (let dx = -layer.r; dx <= layer.r + 0.01; dx += step) {
        for (let dz = -layer.r; dz <= layer.r + 0.01; dz += step) {
          const dist = Math.hypot(dx, dz);
          if (dist > layer.r + 0.4) continue;
          if (dist > layer.r * 0.72 && rng.chance(0.4)) continue;
          if (rng.chance(0.12)) continue;
          const cs = rng.range(2.6, 3.5) * (0.9 + ((layer.r - dist) / layer.r) * 0.22);
          const v = rng.range(0.82, 1.06);
          b.add(rng.pick(defs), cx + dx + rng.range(-0.45, 0.45), base + layer.dy + rng.range(-0.55, 0.55), cz + dz + rng.range(-0.45, 0.45),
            cs, cs * rng.range(0.55, 0.75), cs, 0, rng.range(0, TAU), 0, new THREE.Color(v, v * 1.02, v * 0.96), chunk);
        }
      }
    }
    // hanging vines, some luminous
    for (let k = 0; k < 34; k++) {
      const a = rng.range(0, TAU), rr = rng.range(4.0, 8.4);
      const vx = cx + Math.cos(a) * rr, vz = cz + Math.sin(a) * rr;
      const topY = base + rng.range(21.0, 26.5);
      const pieces = rng.int(2, 5);
      const glow = k % 3 === 0;
      for (let s = 0; s < pieces; s++) {
        if (glow) {
          b.add('cyan_crystal', vx + rng.range(-0.15, 0.15), topY - s * 0.65, vz + rng.range(-0.15, 0.15), 0.16, 0.62, 0.16, 0, 0, 0,
            new THREE.Color(0.72, 1, 0.92), chunk);
        } else {
          b.add('leaf_green', vx, topY - s * 0.72, vz, 0.42, 0.68, 0.42, 0, rng.range(0, TAU), 0,
            new THREE.Color(0.62, 0.92, 0.78), chunk);
        }
      }
    }
    // luminous blossoms around the roots
    for (let k = 0; k < 26; k++) {
      const a = rng.range(0, TAU), rr = rng.range(3.8, 7.2);
      const gx = cx + Math.cos(a) * rr, gz = cz + Math.sin(a) * rr;
      const gy = this.rawHeight(gx, gz);
      if (k % 3 === 0) {
        b.add('cyan_crystal', gx, gy + rng.range(0.45, 0.9), gz, 0.24, rng.range(0.5, 1.2), 0.24, 0, rng.range(0, TAU), rng.range(-0.2, 0.2),
          new THREE.Color(0.8, 1, 0.95), chunk);
      } else {
        b.add('moss', gx, gy + 0.07, gz, rng.range(1.0, 1.7), 0.11, rng.range(1.0, 1.7), 0, rng.range(0, TAU), 0,
          new THREE.Color(0.78, 0.98, 0.88), chunk);
      }
    }
  }

  private buildGroundCards() {
    const rng = new RNG('meadow-cards-9');
    interface Card { x: number; y: number; z: number; s: number; h: number; ry: number; col: THREE.Color; }
    const cards = new Map<number, Card[]>();
    const add = (tile: number, card: Card) => {
      let a = cards.get(tile); if (!a) { a = []; cards.set(tile, a); } a.push(card);
    };
    const palette = {
      green: [new THREE.Color(0.86, 1.0, 0.76), new THREE.Color(0.96, 0.98, 0.78), new THREE.Color(0.74, 0.93, 0.72)],
      autumn: [new THREE.Color(1.02, 0.8, 0.55), new THREE.Color(0.92, 0.7, 0.48), new THREE.Color(1.04, 0.9, 0.63)],
      reed: [new THREE.Color(0.9, 0.95, 0.68), new THREE.Color(0.82, 0.84, 0.62), new THREE.Color(1.0, 0.9, 0.68)],
    };
    let grassN = 0, autumnN = 0, reedN = 0, flowerN = 0;
    // grass tufts: 6400 attempts
    for (let n = 0; n < 10000 && grassN + autumnN < 3900; n++) {
      const rx = rng.range(-81, 81), rz = rng.range(-81, 81);
      const i = clamp(Math.round(rx / BLOCK + (GRID - 1) / 2), 0, GRID - 1);
      const j = clamp(Math.round(rz / BLOCK + (GRID - 1) / 2), 0, GRID - 1);
      const idx = j * GRID + i;
      const key = this.topKeys[idx];
      if (key !== 'grass' && key !== 'moss' && key !== 'autumn') continue;
      if (this.pathDist[idx] < 2.25) continue;
      const top = this.cellTop(i, j);
      const x = this.worldX(i) + rng.range(-0.62, 0.62), z = this.worldZ(j) + rng.range(-0.62, 0.62);
      if (Math.hypot(x - this.arena.x, z - this.arena.z) < 21.5 || Math.hypot(x - this.camp.x, z - this.camp.z) < 7.5) continue;
      if (this.isOnBridge(x, z)) continue;
      const autumn = key === 'autumn';
      const s = rng.range(0.75, 1.35);
      add(TILE.GRASS_BLADE, { x, y: top, z, s, h: rng.range(0.75, 1.45), ry: rng.range(0, TAU), col: rng.pick(autumn ? palette.autumn : palette.green).clone().multiplyScalar(rng.range(0.86, 1.05)) });
      if (autumn) autumnN++; else grassN++;
    }
    // reeds follow the creek
    for (let n = 0; n < 4200 && reedN < 360; n++) {
      const rz = rng.range(-80, 80), rx = rng.range(-80, 80);
      const i = clamp(Math.round(rx / BLOCK + (GRID - 1) / 2), 0, GRID - 1);
      const j = clamp(Math.round(rz / BLOCK + (GRID - 1) / 2), 0, GRID - 1);
      const idx = j * GRID + i;
      const rw = riverWidthAt(this.worldZ(j));
      if (this.riverDist[idx] < rw + 0.3 || this.riverDist[idx] > rw + 2.9) continue;
      if (this.pathDist[idx] < 4.2) continue;
      const x = this.worldX(i) + rng.range(-0.6, 0.6), z = this.worldZ(j) + rng.range(-0.6, 0.6);
      if (this.isOnBridge(x, z)) continue;
      add(TILE.REED, { x, y: this.cellTop(i, j), z, s: rng.range(0.8, 1.25), h: rng.range(1.0, 1.65), ry: rng.range(0, TAU), col: rng.pick(palette.reed).clone().multiplyScalar(rng.range(0.85, 1.05)) });
      reedN++;
    }
    // wildflowers
    const flowerTiles = [TILE.FLOWER_GOLD, TILE.FLOWER_CYAN, TILE.FLOWER_RED];
    for (let n = 0; n < 5000 && flowerN < 470; n++) {
      const rx = rng.range(-80, 80), rz = rng.range(-80, 80);
      const i = clamp(Math.round(rx / BLOCK + (GRID - 1) / 2), 0, GRID - 1);
      const j = clamp(Math.round(rz / BLOCK + (GRID - 1) / 2), 0, GRID - 1);
      const idx = j * GRID + i;
      const key = this.topKeys[idx];
      if (key !== 'grass' && key !== 'moss' && key !== 'autumn') continue;
      if (this.pathDist[idx] < 2.7) continue;
      const x = this.worldX(i) + rng.range(-0.55, 0.55), z = this.worldZ(j) + rng.range(-0.55, 0.55);
      if (Math.hypot(x - this.arena.x, z - this.arena.z) < 22 || Math.hypot(x - this.camp.x, z - this.camp.z) < 8.5) continue;
      const tile = rng.chance(0.62) ? TILE.FLOWER_CYAN : rng.chance(0.5) ? TILE.FLOWER_GOLD : TILE.FLOWER_RED;
      add(tile, { x, y: this.cellTop(i, j), z, s: rng.range(0.72, 1.15), h: rng.range(0.8, 1.2), ry: rng.range(0, TAU), col: new THREE.Color(1, 1, 1) });
      flowerN++;
    }
    const sizes: Record<number, [number, number]> = {
      [TILE.GRASS_BLADE]: [0.46, 0.82], [TILE.REED]: [0.57, 1.22],
      [TILE.FLOWER_GOLD]: [0.5, 0.62], [TILE.FLOWER_CYAN]: [0.5, 0.62], [TILE.FLOWER_RED]: [0.5, 0.62],
    };
    const dummy = new THREE.Object3D();
    for (const [tile, list] of cards) {
      const [w, h] = sizes[tile];
      const geo = makeCrossGeometry(tile, w, h);
      const mesh = new THREE.InstancedMesh(geo, this.grassMat, list.length);
      mesh.name = `cards-${tile}`;
      for (let k = 0; k < list.length; k++) {
        const c = list[k];
        dummy.position.set(c.x, c.y + 0.01, c.z);
        dummy.rotation.set(0, c.ry, 0);
        dummy.scale.set(c.s, c.s * c.h, c.s);
        dummy.updateMatrix();
        mesh.setMatrixAt(k, dummy.matrix);
        mesh.setColorAt(k, c.col);
      }
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      mesh.castShadow = false; mesh.receiveShadow = false;
      mesh.computeBoundingSphere();
      this.scene.add(mesh);
      this.grassCount += list.length;
    }
  }

  // -------------------------------------------------------------------------
  // Camp & bridge
  // -------------------------------------------------------------------------
  private buildCamp() {
    const b = this.decorBuilder;
    const rng = new RNG('mist-camp-31');
    const cy = this.campY;
    const chunk = 'camp';
    const darkWood = new THREE.Color(0.76, 0.72, 0.66);
    const warmCloth = new THREE.Color(1.02, 0.9, 0.8);

    // ---- A-frame expedition tent -----------------------------------------
    const tx = 45.5, tz = 66.0;
    const tyaw = Math.atan2(55.2 - tx, 60.8 - tz);
    const ty = cy;
    this.addLocal(b, 'planks', tx, ty, tz, tyaw, 0, 0.09, 0, 7.2, 0.14, 7.0, 0, 0, 0, warmCloth, chunk);
    this.addLocal(b, 'cloth', tx, ty, tz, tyaw, 0, 1.65, -3.55, 6.7, 3.2, 0.2, 0, 0, 0, warmCloth, chunk);
    this.addLocal(b, 'roof', tx, ty, tz, tyaw, 1.86, 2.08, 0, 4.75, 0.24, 7.5, 0, 0, -0.75, warmCloth, chunk);
    this.addLocal(b, 'roof', tx, ty, tz, tyaw, -1.86, 2.08, 0, 4.75, 0.24, 7.5, 0, 0, 0.75, warmCloth, chunk);
    // pale woven stripes across the roof
    for (const lz of [-2.35, 0, 2.35]) {
      this.addLocal(b, 'cloth', tx, ty, tz, tyaw, 1.77, 2.14, lz, 4.65, 0.27, 0.34, 0, 0, -0.75, warmCloth, chunk);
      this.addLocal(b, 'cloth', tx, ty, tz, tyaw, -1.77, 2.14, lz, 4.65, 0.27, 0.34, 0, 0, 0.75, warmCloth, chunk);
    }
    this.addLocal(b, 'log', tx, ty, tz, tyaw, 0, 3.78, 0, 0.26, 0.26, 7.85, 0, 0, 0, darkWood, chunk);
    for (const lx of [-3.25, 3.25]) for (const lz of [-3.35, 3.35]) {
      this.addLocal(b, 'log', tx, ty, tz, tyaw, lx, 1.62, lz, 0.28, 3.3, 0.28, 0, 0, 0, darkWood, chunk);
    }
    // open front flaps framing the entrance
    this.addLocal(b, 'cloth', tx, ty, tz, tyaw, -2.45, 1.72, 3.48, 1.85, 2.7, 0.16, 0, 0, 0.12, warmCloth, chunk);
    this.addLocal(b, 'cloth', tx, ty, tz, tyaw, 2.45, 1.72, 3.48, 1.85, 2.7, 0.16, 0, 0, -0.12, warmCloth, chunk);
    // bedroll, blanket and field chest glimpsed through the opening
    this.addLocal(b, 'cloth', tx, ty, tz, tyaw, 1.25, 0.34, -1.45, 1.6, 0.26, 3.1, 0, 0, 0, new THREE.Color(0.86, 0.86, 0.88), chunk);
    this.addLocal(b, 'roof', tx, ty, tz, tyaw, 1.3, 0.53, -0.2, 1.55, 0.16, 1.45, 0, 0, 0, warmCloth, chunk);
    this.addLocal(b, 'gold', tx, ty, tz, tyaw, 1.35, 0.66, -2.55, 0.75, 0.2, 0.48, 0, 0, 0, undefined, chunk);
    this.addLocal(b, 'planks', tx, ty, tz, tyaw, -1.55, 0.58, -2.2, 1.45, 0.9, 0.9, 0, 0, 0, darkWood, chunk);
    this.addLocal(b, 'gold', tx, ty, tz, tyaw, -1.55, 1.06, -2.2, 1.5, 0.08, 0.95, 0, 0, 0, undefined, chunk);
    this.addLocal(b, 'lantern', tx, ty, tz, tyaw, 0, 2.95, 2.6, 0.32, 0.44, 0.32, 0, 0, 0, undefined, chunk);
    this.addLocal(b, 'log', tx, ty, tz, tyaw, 0, 3.2, 2.6, 0.06, 0.55, 0.06, 0, 0, 0, darkWood, chunk);
    this.addCollider(tx, tz, 3.55);

    // ---- campfire ---------------------------------------------------------
    const fx = 55.2, fz = 60.8;
    const fy = this.getHeight(fx, fz);
    for (let k = 0; k < 9; k++) {
      const a = (k / 9) * TAU;
      b.add('stone', fx + Math.cos(a) * 1.22, fy + 0.25, fz + Math.sin(a) * 1.22, 0.62, 0.44, 0.56,
        rng.range(-0.1, 0.1), a, 0, new THREE.Color().setScalar(rng.range(0.8, 1.02)), chunk);
    }
    b.add('log', fx, fy + 0.36, fz, 0.28, 0.28, 1.65, 0.5, 0.6, 0, darkWood, chunk);
    b.add('log', fx, fy + 0.4, fz, 0.28, 0.28, 1.65, -0.5, 2.2, 0, darkWood, chunk);
    for (let k = 0; k < 4; k++) {
      b.add('ember', fx + rng.range(-0.4, 0.4), fy + 0.36, fz + rng.range(-0.4, 0.4), 0.42, 0.24, 0.4, 0, rng.range(0, TAU), 0, undefined, chunk);
    }
    const flameGroup = new THREE.Group();
    flameGroup.position.set(fx, fy + 0.5, fz);
    this.scene.add(flameGroup);
    const flames: THREE.Mesh[] = [];
    const fgeo = new THREE.BoxGeometry(1, 1, 1);
    for (let k = 0; k < 7; k++) {
      const m = new THREE.Mesh(fgeo, k % 3 === 0 ? this.materials.lantern : this.materials.ember);
      m.position.set(rng.range(-0.3, 0.3), 0.12 + k * 0.05, rng.range(-0.3, 0.3));
      m.scale.setScalar(rng.range(0.16, 0.34));
      m.userData.base = m.scale.x;
      m.userData.phase = rng.range(0, TAU);
      m.castShadow = false;
      flameGroup.add(m); flames.push(m);
    }
    const fireLight = new THREE.PointLight(0xff9b52, 54, 25, 2);
    fireLight.position.set(fx, fy + 1.65, fz);
    this.scene.add(fireLight);
    this.campfire = { pos: new THREE.Vector3(fx, fy, fz), flames, light: fireLight, baseY: fy };
    this.addCollider(fx, fz, 1.0);
    // log seats
    for (const [ox, oz, ang] of [[-2.7, 0.8, 0.5], [2.4, 2.1, -0.3], [-0.4, -3.0, 1.2]] as const) {
      const sx = fx + ox, sz = fz + oz;
      b.add('log', sx, this.getHeight(sx, sz) + 0.42, sz, 0.55, 0.55, 2.25, 0, ang, 0, darkWood, chunk);
    }

    // ---- supply crates and field chest -----------------------------------
    const sx = 57.7, sz = 64.5, sy = this.getHeight(sx, sz);
    b.add('planks', sx, sy + 0.68, sz, 1.38, 1.36, 1.38, 0, 0.12, 0, warmCloth, chunk);
    b.add('planks', sx + 0.35, sy + 1.68, sz - 0.15, 0.94, 0.94, 0.94, 0, 0.5, 0, darkWood, chunk);
    b.add('planks', sx - 1.35, sy + 0.46, sz + 0.25, 0.9, 0.92, 0.9, 0, -0.2, 0, warmCloth, chunk);
    b.add('gold', sx - 1.35, sy + 0.95, sz + 0.25, 0.92, 0.08, 0.92, 0, -0.2, 0, undefined, chunk);
    b.add('log', sx + 0.02, sy + 0.68, sz + 0.71, 1.38, 0.18, 0.1, 0, 0.12, 0, darkWood, chunk);
    b.add('gold', sx + 0.06, sy + 0.66, sz + 0.79, 0.25, 0.3, 0.1, 0, 0.12, 0, undefined, chunk);
    this.addCollider(sx, sz, 1.25);
    // a small cookpot beside the fire
    b.add('basalt', fx + 1.9, fy + 0.55, fz - 0.8, 0.8, 0.8, 0.8, 0, 0.3, 0, new THREE.Color(0.8, 0.8, 0.85), chunk);
    b.add('gold', fx + 1.9, fy + 0.99, fz - 0.8, 0.86, 0.1, 0.86, 0, 0.3, 0, undefined, chunk);

    // ---- field weapon rack ------------------------------------------------
    const wx = 48.4, wz = 58.6, wy = this.getHeight(wx, wz);
    const wyaw = Math.atan2(55.2 - wx, 60.8 - wz);
    for (const lx of [-1.15, 1.15]) this.addLocal(b, 'log', wx, wy, wz, wyaw, lx, 1.15, 0, 0.26, 2.3, 0.26, 0, 0, 0, darkWood, chunk);
    this.addLocal(b, 'log', wx, wy, wz, wyaw, 0, 2.2, 0, 2.8, 0.22, 0.22, 0, 0, 0, darkWood, chunk);
    for (let k = -1; k <= 1; k++) {
      this.addLocal(b, 'stone_dark', wx, wy, wz, wyaw, k * 0.78, 1.42, 0.14, 0.2, 1.45, 0.1, 0, 0, 0.05, new THREE.Color(0.86, 0.9, 0.95), chunk);
      this.addLocal(b, 'gold', wx, wy, wz, wyaw, k * 0.78, 0.72, 0.14, 0.54, 0.12, 0.16, 0, 0, 0.05, undefined, chunk);
      this.addLocal(b, 'log', wx, wy, wz, wyaw, k * 0.78, 0.42, 0.14, 0.13, 0.52, 0.13, 0, 0, 0.05, darkWood, chunk);
    }
    this.addCollider(wx, wz, 1.2);

    // ---- tall chapter banners --------------------------------------------
    const banners: [number, number, number][] = [[60.1, 62.9, -0.4], [48.1, 54.5, 0.35], [42.3, 68.8, -0.6]];
    for (const [bx, bz, yaw] of banners) {
      const by = this.getHeight(bx, bz);
      b.add('log', bx, by + 3.2, bz, 0.24, 6.4, 0.24, 0, 0, 0, darkWood, chunk);
      b.add('gold', bx, by + 6.52, bz, 0.42, 0.3, 0.42, 0, 0, 0, undefined, chunk);
      b.add('gold', bx, by + 6.2, bz, 2.1, 0.14, 0.14, 0, yaw, 0, undefined, chunk);
      const c = Math.cos(yaw), s = Math.sin(yaw);
      const flagX = bx + 0.88 * c, flagZ = bz - 0.88 * s;
      b.add('banner', flagX, by + 5.0, flagZ, 1.65, 2.25, 0.1, 0, yaw, 0, warmCloth, chunk);
      this.addCollider(bx, bz, 0.35);
    }
  }

  private buildBridge() {
    const br = this.bridge;
    if (!br) return;
    const b = this.decorBuilder;
    const rng = new RNG('mirror-bridge-11');
    const yaw = Math.atan2(br.dirX, br.dirZ);
    const chunk = 'bridge';
    const dark = new THREE.Color(0.74, 0.68, 0.6);
    const count = Math.ceil(br.length / 0.98);
    const plankLen = br.length / count;
    for (let k = 0; k < count; k++) {
      const s = (k + 0.5) * plankLen;
      const x = br.x + br.dirX * s, z = br.z + br.dirZ * s;
      const v = rng.range(0.82, 1.04);
      b.add(k % 6 === 3 ? 'log' : 'planks', x, br.deckY - 0.11, z, br.halfWidth * 2 + rng.range(-0.1, 0.12), 0.22, plankLen + 0.06,
        0, yaw + rng.range(-0.012, 0.012), 0, new THREE.Color(v, v * 0.96, v * 0.88), chunk);
    }
    // longitudinal bearers
    for (const side of [-1, 1]) {
      this.addLocal(b, 'log', br.x, br.deckY, br.z, yaw, side * (br.halfWidth - 0.42), -0.35, br.length / 2, 0.34, 0.42, br.length, 0, 0, 0, dark, chunk);
    }
    // rail posts and rails (also act as gentle invisible guard rails)
    const postS = [0.35, br.length * 0.34, br.length * 0.67, br.length - 0.35];
    for (const side of [-1, 1]) {
      for (const s of postS) {
        const lx = side * (br.halfWidth - 0.18);
        const [x, z] = this.localPoint(br.x, br.z, yaw, lx, s);
        const top = br.deckY + 1.55;
        const bottom = Math.min(this.rawHeight(x, z) - 0.2, br.deckY - 0.25);
        const segs = Math.ceil((top - bottom) / 1.5);
        const segH = (top - bottom) / segs;
        for (let q = 0; q < segs; q++) b.add('log', x, bottom + (q + 0.5) * segH, z, 0.23, segH + 0.02, 0.23, 0, 0, 0, dark, chunk);
        b.add('lantern', x, top + 0.25, z, 0.36, 0.44, 0.36, 0, 0, 0, undefined, chunk);
        this.addCollider(x, z, 0.34);
      }
      // upper & lower rails in two spans, split into short blocks to avoid stretched texture
      for (let span = 0; span < postS.length - 1; span++) {
        const s0 = postS[span], s1 = postS[span + 1];
        const steps = Math.ceil((s1 - s0) / 1.4);
        for (let q = 0; q < steps; q++) {
          const s = s0 + (q + 0.5) * (s1 - s0) / steps;
          const lx = side * (br.halfWidth - 0.18);
          const [x, z] = this.localPoint(br.x, br.z, yaw, lx, s);
          b.add('log', x, br.deckY + 1.25, z, 0.17, 0.17, (s1 - s0) / steps + 0.05, 0, yaw, 0, dark, chunk);
          if (q % 2 === 0) b.add('log', x, br.deckY + 0.55, z, 0.16, 0.16, (s1 - s0) / steps + 0.05, 0, yaw, 0, dark, chunk);
          if (q % 2 === 0) this.addCollider(x, z, 0.3);
        }
      }
    }
    // worn steps/landings at either end
    for (const s of [-1.25, br.length + 1.25]) {
      for (const side of [-1, 0, 1]) {
        const [x, z] = this.localPoint(br.x, br.z, yaw, side * 1.45, s);
        const gy = this.getHeight(x, z);
        b.add('brick', x, gy + 0.07, z, 1.36, 0.16, 1.2, 0, yaw, 0, new THREE.Color(0.88, 0.88, 0.8), chunk);
      }
    }
    // little glow posts at the approach
    for (const s of [-2.9, br.length + 2.9]) {
      for (const side of [-1, 1]) {
        const [x, z] = this.localPoint(br.x, br.z, yaw, side * 3.15, s);
        const gy = this.getHeight(x, z);
        b.add('log', x, gy + 1.0, z, 0.24, 2.0, 0.24, 0, 0, 0, dark, chunk);
        b.add('lantern', x, gy + 2.2, z, 0.42, 0.5, 0.42, 0, 0, 0, undefined, chunk);
        this.addCollider(x, z, 0.3);
      }
    }
  }

  // -------------------------------------------------------------------------
  // Court of the Emberhorn
  // -------------------------------------------------------------------------
  private addRuneRing(radiusIn: number, radiusOut: number, color: number, opacity: number, yOff = 0.07) {
    const geo = new THREE.RingGeometry(radiusIn, radiusOut, 96, 1);
    const mat = new THREE.MeshBasicMaterial({
      color, transparent: true, opacity, blending: THREE.AdditiveBlending,
      depthWrite: false, side: THREE.DoubleSide, toneMapped: true,
    });
    const ring = new THREE.Mesh(geo, mat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(this.arena.x, this.arenaY + yOff, this.arena.z);
    ring.renderOrder = 3;
    ring.userData.baseOpacity = opacity;
    this.scene.add(ring);
    this.runeMats.push(mat); this.runeRings.push(ring);
    return ring;
  }

  private buildArena() {
    const b = this.decorBuilder;
    const rng = new RNG('emberhorn-court-88');
    const ax = this.arena.x, az = this.arena.z, ay = this.arenaY;
    const rock = new THREE.Color(0.9, 0.9, 0.86);
    const dark = new THREE.Color(0.8, 0.82, 0.85);
    const chunk = 'court';

    // rune floor inlays and concentric ritual rings
    this.addRuneRing(8.25, 8.72, 0xff8f42, 0.62);
    this.addRuneRing(13.2, 13.44, 0xff7d3a, 0.32);
    this.addRuneRing(2.25, 2.5, 0xffa050, 0.4);
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * TAU + Math.PI / 8;
      b.add('lantern', ax + Math.cos(a) * 10.55, ay + 0.07, az + Math.sin(a) * 10.55, 0.88, 0.06, 0.88,
        0, a + Math.PI / 4, 0, new THREE.Color(1, 0.5, 0.28), chunk);
    }
    for (let k = 0; k < 18; k++) {
      const a = rng.range(0, TAU), r = rng.range(6.0, 19.0);
      const x = ax + Math.cos(a) * r, z = az + Math.sin(a) * r;
      const s = rng.range(0.28, 0.9);
      b.add(rng.chance(0.5) ? 'stone_dark' : 'basalt', x, ay + s * 0.25, z, s * rng.range(0.8, 1.6), s * 0.55, s,
        rng.range(-0.3, 0.3), rng.range(0, TAU), rng.range(-0.25, 0.25), new THREE.Color().setScalar(rng.range(0.78, 1.02)), chunk);
    }
    this.arenaGlow = new THREE.PointLight(0xff7f3a, this.arenaGlowBase, 40, 2);
    this.arenaGlow.position.set(ax, ay + 4.2, az);
    this.scene.add(this.arenaGlow);

    // ---- the great gate, aligned to the approach path ---------------------
    const endSample = this.path[this.path.length - 1];
    let gateIndex = this.path.length - 1;
    for (let i = this.path.length - 1; i >= 0; i--) {
      const s = this.path[i];
      if (Math.hypot(s.x - ax, s.z - az) >= 16.2) { gateIndex = i; break; }
    }
    const gs = this.path[gateIndex];
    const gdx = ax - gs.x, gdz = az - gs.z;
    const gd = Math.hypot(gdx, gdz) || 1;
    const dirX = gdx / gd, dirZ = gdz / gd;
    const gyaw = Math.atan2(dirX, dirZ);
    const gy = ay;
    const gx = gs.x, gz = gs.z;
    this.gate = { x: gx, z: gz, y: gy, yaw: gyaw, dirX, dirZ };
    const pillarX = 5.0;
    for (const side of [-1, 1]) {
      const lx = side * pillarX;
      this.addLocal(b, 'stone_dark', gx, gy, gz, gyaw, lx, 0.62, 0, 3.25, 1.24, 3.4, 0, 0, 0, rock, chunk);
      for (let k = 0; k < 4; k++) {
        const yc = 1.24 + (k + 0.5) * 3.35;
        this.addLocal(b, k === 2 ? 'brick' : 'stone_dark', gx, gy, gz, gyaw, lx, yc, 0, 2.18, 3.36, 2.72, 0, 0, 0, rock, chunk);
      }
      // vertical rune fretwork
      this.addLocal(b, 'rune', gx, gy, gz, gyaw, lx, 5.65, 0, 2.28, 0.95, 2.84, 0, 0, 0, undefined, chunk);
      this.addLocal(b, 'rune', gx, gy, gz, gyaw, lx, 12.15, 0, 2.28, 0.85, 2.84, 0, 0, 0, undefined, chunk);
      // outer buttress
      this.addLocal(b, 'stone_dark', gx, gy, gz, gyaw, lx + side * 1.3, 1.4, 0, 1.3, 2.8, 3.25, 0, 0, 0, dark, chunk);
      this.addLocal(b, 'stone_dark', gx, gy, gz, gyaw, lx + side * 1.15, 3.7, 0, 0.9, 1.8, 2.95, 0, 0, 0, dark, chunk);
      // crown cap and living embers
      this.addLocal(b, 'brick', gx, gy, gz, gyaw, lx, 14.86, 0, 2.9, 0.88, 3.35, 0, 0, 0, rock, chunk);
      this.addLocal(b, 'gold', gx, gy, gz, gyaw, lx, 15.48, 0, 0.72, 0.35, 0.72, 0, 0, 0, undefined, chunk);
      const [px, pz] = this.localPoint(gx, gz, gyaw, lx, 0);
      this.addCollider(px, pz, 1.75);
      const [bx, bz] = this.localPoint(gx, gz, gyaw, lx + side * 1.2, 0);
      this.addCollider(bx, bz, 1.2);
    }
    this.addLocal(b, 'stone_dark', gx, gy, gz, gyaw, 0, 17.42, 0, 12.3, 2.1, 2.95, 0, 0, 0, rock, chunk);
    this.addLocal(b, 'brick', gx, gy, gz, gyaw, 0, 18.65, 0, 13.7, 0.56, 3.4, 0, 0, 0, rock, chunk);
    this.addLocal(b, 'stone_dark', gx, gy, gz, gyaw, 4.9, 19.48, 0, 1.9, 1.2, 2.6, 0, 0, 0.1, dark, chunk);
    this.addLocal(b, 'stone_dark', gx, gy, gz, gyaw, -5.9, 19.25, 0.2, 1.25, 0.65, 2.1, 0.2, 0, -0.25, dark, chunk);
    this.addLocal(b, 'gold', gx, gy, gz, gyaw, 0, 19.05, 0, 5.4, 0.26, 3.0, 0, 0, 0, undefined, chunk);
    this.addLocal(b, 'rune', gx, gy, gz, gyaw, 0, 17.42, 1.55, 3.8, 1.25, 0.16, 0, 0, 0, undefined, chunk);
    this.addLocal(b, 'rune', gx, gy, gz, gyaw, 0, 17.42, -1.55, 3.8, 1.25, 0.16, 0, 0, 0, undefined, chunk);
    for (const side of [-1, 1]) {
      this.addLocal(b, 'gold', gx, gy, gz, gyaw, side * 3.55, 16.42, 0.2, 1.4, 0.14, 0.14, 0, 0, 0, undefined, chunk);
      this.addLocal(b, 'banner', gx, gy, gz, gyaw, side * 3.55, 14.8, 0.18, 1.22, 3.1, 0.12, 0, 0, 0, undefined, chunk);
      this.addLocal(b, 'banner', gx, gy, gz, gyaw, side * 3.55, 14.8, -0.18, 1.22, 3.1, 0.12, 0, 0, 0, undefined, chunk);
    }
    // twin fire bowls beside the approach
    for (const side of [-1, 1]) {
      for (const depth of [2.0, -1.6]) {
        const [bx, bz] = this.localPoint(gx, gz, gyaw, side * 7.6, depth);
        const by = this.getHeight(bx, bz);
        b.add('stone_dark', bx, by + 0.55, bz, 0.9, 1.1, 0.9, 0, 0.2, 0, rock, chunk);
        b.add('basalt', bx, by + 1.3, bz, 1.25, 0.5, 1.25, 0, 0.2, 0, dark, chunk);
        b.add('ember', bx, by + 1.62, bz, 0.75, 0.25, 0.75, 0, 0.2, 0, undefined, chunk);
        this.addCollider(bx, bz, 0.65);
      }
    }

    // ---- ring of weathered monoliths -------------------------------------
    const gateAngle = Math.atan2(gz - az, gx - ax);
    const heights = [11.8, 8.4, 13.6, 6.6, 10.4, 9.0, 12.8, 7.3];
    for (let k = 0; k < 8; k++) {
      const ang = gateAngle + Math.PI / 8 + (k / 8) * TAU;
      const r = 17.9;
      const x = ax + Math.cos(ang) * r, z = az + Math.sin(ang) * r;
      const h = heights[k];
      const yaw = ang + Math.PI / 4;
      b.add('stone_dark', x, ay + 0.65, z, 3.0, 1.3, 3.0, 0, yaw, 0, rock, chunk);
      const shaftH = h - 1.6;
      const segs = Math.max(2, Math.round(shaftH / 2.6));
      const segH = shaftH / segs;
      for (let q = 0; q < segs; q++) {
        const yc = 1.3 + (q + 0.5) * segH;
        const taper = 1 - q * 0.035;
        const isRune = q === Math.floor(segs * 0.55);
        b.add(isRune ? 'rune' : (q === segs - 1 && h > 9 ? 'stone_dark' : 'basalt'),
          x, ay + yc, z, 1.92 * taper, segH + 0.02, 2.12 * taper, 0, yaw, 0, rock, chunk);
      }
      if (h > 9) {
        b.add('gold', x, ay + h + 0.16, z, 1.35, 0.26, 1.5, 0, yaw, 0, undefined, chunk);
        b.add('lantern', x, ay + h + 0.66, z, 0.45, 0.62, 0.45, 0, yaw, 0, new THREE.Color(1, 0.58, 0.32), chunk);
      } else {
        // broken crown: tilt a chunk and scatter blocks
        b.add('basalt', x + 0.5, ay + h + 0.25, z - 0.35, 1.25, 0.95, 1.4, 0.26, yaw, 0.34, dark, chunk);
        for (let q = 0; q < 3; q++) {
          const sx = x + 1.6 + q * 0.35, sz = z + 0.5 - q * 0.55;
          b.add('basalt', sx, ay + 0.28, sz, 0.8 - q * 0.15, 0.55, 0.75 - q * 0.12, 0.2, yaw + q, 0.2, dark, chunk);
        }
      }
      this.addCollider(x, z, 1.45);
    }

    // ---- ancient dragon graveyard beyond the western stones --------------
    this.buildDragonGraveyard(ax - 20.5, az + 9.5, 0.72);
  }

  private buildDragonGraveyard(cx: number, cz: number, yaw: number) {
    const b = this.decorBuilder;
    const chunk = 'graveyard';
    const gy = this.getHeight(cx, cz);
    const boneCol = new THREE.Color(0.98, 0.93, 0.82);
    const dark = new THREE.Color(0.22, 0.2, 0.18);
    const R = 4.6;
    const spineY = gy + 1.25;
    // ribs along local z
    for (let i = 0; i < 6; i++) {
      const lz = -5.6 + i * 2.05;
      const scale = 0.86 + Math.sin((i / 5) * Math.PI) * 0.25;
      const rr = R * scale;
      this.addLocal(b, 'bone', cx, spineY, cz, yaw, 0, rr, lz, 1.7, 0.46, 0.52, 0, 0, 0, boneCol, chunk);
      for (const side of [-1, 1]) {
        for (let k = 0; k < 4; k++) {
          const phi = (k + 0.5) * 0.41;
          const lx = side * rr * Math.sin(phi);
          const ly = rr * Math.cos(phi);
          this.addLocal(b, 'bone', cx, spineY, cz, yaw, lx, ly, lz, rr * 0.43, 0.44, 0.5, 0, 0, -side * phi, boneCol, chunk);
        }
      }
      // calcified spikes along the spine
      this.addLocal(b, 'bone', cx, spineY, cz, yaw, 0, rr + 0.6, lz + 0.8, 0.55, 1.1, 0.62, 0.2, 0, 0, boneCol, chunk);
    }
    for (let i = 0; i < 8; i++) {
      this.addLocal(b, 'bone', cx, spineY, cz, yaw, 0, 0.1, -6.2 + i * 1.7, 0.7, 0.66, 1.8, 0, 0, 0, boneCol, chunk);
    }
    // horned skull at the head of the skeleton
    const hz = 7.2;
    this.addLocal(b, 'bone', cx, spineY, cz, yaw, 0, 1.0, hz, 3.4, 2.3, 3.1, 0.05, 0, 0, boneCol, chunk);
    this.addLocal(b, 'bone', cx, spineY, cz, yaw, 0, 0.35, hz + 2.15, 2.2, 1.15, 2.3, 0.1, 0, 0, boneCol, chunk);
    this.addLocal(b, 'stone_dark', cx, spineY, cz, yaw, 0, 0.32, hz + 2.3, 2.35, 0.3, 1.9, 0, 0, 0, dark, chunk);
    for (const side of [-1, 1]) {
      this.addLocal(b, 'basalt', cx, spineY, cz, yaw, side * 0.88, 1.42, hz + 1.55, 0.62, 0.4, 0.26, 0, 0, 0, dark, chunk);
      this.addLocal(b, 'bone', cx, spineY, cz, yaw, side * 1.65, 2.35, hz - 0.4, 0.64, 2.2, 0.64, 0, 0, side * 0.72, boneCol, chunk);
      this.addLocal(b, 'bone', cx, spineY, cz, yaw, side * 2.4, 3.6, hz - 0.9, 0.46, 2.0, 0.46, 0.2, 0, side * 0.2, boneCol, chunk);
      this.addLocal(b, 'bone', cx, spineY, cz, yaw, side * 2.8, 4.75, hz - 1.35, 0.3, 1.3, 0.3, 0.3, 0, -side * 0.45, boneCol, chunk);
    }
    // rubble and dust around the bones
    for (let k = 0; k < 9; k++) {
      const a = (k / 9) * TAU;
      const rr = 6.4 + (k % 3) * 0.8;
      const x = cx + Math.cos(a) * rr, z = cz + Math.sin(a) * rr;
      const yy = this.getHeight(x, z);
      b.add(k % 2 ? 'stone_dark' : 'bone', x, yy + 0.2, z, 0.7 + (k % 3) * 0.22, 0.42, 0.8, 0.2, a, 0.2, k % 2 ? dark : boneCol, chunk);
    }
  }

  // -------------------------------------------------------------------------
  // Signboards & text plates
  // -------------------------------------------------------------------------
  private makeSignTexture(title: string, subtitle: string) {
    const c = document.createElement('canvas');
    c.width = 1024; c.height = 300;
    const ctx = c.getContext('2d')!;
    ctx.clearRect(0, 0, 1024, 300);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    // warm ink-washed backing for readability
    const g = ctx.createLinearGradient(0, 0, 0, 300);
    g.addColorStop(0, 'rgba(14, 17, 18, 0.86)'); g.addColorStop(1, 'rgba(10, 12, 13, 0.92)');
    ctx.fillStyle = g;
    ctx.fillRect(18, 22, 988, 256);
    ctx.strokeStyle = 'rgba(215, 177, 108, 0.82)'; ctx.lineWidth = 3;
    ctx.strokeRect(28, 32, 968, 236);
    ctx.strokeStyle = 'rgba(215, 177, 108, 0.35)'; ctx.lineWidth = 1;
    ctx.strokeRect(38, 42, 948, 216);
    // corner notches
    ctx.fillStyle = '#d7b16c';
    for (const [x, y] of [[28, 32], [996, 32], [28, 268], [996, 268]]) {
      ctx.beginPath(); ctx.arc(x, y, 5, 0, TAU); ctx.fill();
    }
    ctx.font = '900 124px "Songti SC", "STSong", "Noto Serif SC", "SimSun", serif';
    (ctx as unknown as { letterSpacing: string }).letterSpacing = '12px';
    ctx.shadowColor = 'rgba(0,0,0,0.75)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 5;
    ctx.fillStyle = '#f5e9d2';
    ctx.fillText(title, 512, 137);
    ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
    ctx.font = '600 30px "Cinzel", "Times New Roman", serif';
    (ctx as unknown as { letterSpacing: string }).letterSpacing = '6px';
    ctx.fillStyle = '#d2ab6a';
    ctx.fillText(subtitle.toUpperCase(), 512, 228);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  private placeSign(title: string, subtitle: string, x: number, z: number, yaw: number, boardY: number, width = 4.6, withPosts = true) {
    const b = this.decorBuilder;
    const h = width / 3.4;
    const chunk = 'signs';
    const dark = new THREE.Color(0.72, 0.67, 0.58);
    b.add('log', x, boardY, z, width + 0.55, h + 0.34, 0.32, 0, yaw, 0, dark, chunk);
    b.add('gold', x, boardY + h / 2 + 0.27, z, width + 0.76, 0.14, 0.42, 0, yaw, 0, undefined, chunk);
    b.add('gold', x, boardY - h / 2 - 0.27, z, width + 0.76, 0.14, 0.42, 0, yaw, 0, undefined, chunk);
    for (const side of withPosts ? [-1, 1] : []) {
      const [px, pz] = this.localPoint(x, z, yaw, side * width * 0.34, 0);
      const gy = this.getHeight(px, pz);
      const top = boardY + h * 0.28;
      const segs = Math.max(1, Math.ceil((top - gy) / 1.55));
      for (let q = 0; q < segs; q++) {
        const sy = (top - gy) / segs;
        b.add('log', px, gy + (q + 0.5) * sy, pz, 0.28, sy + 0.03, 0.28, 0, 0, 0, dark, chunk);
      }
      this.addCollider(px, pz, 0.32);
    }
    const mat = new THREE.MeshBasicMaterial({
      map: this.makeSignTexture(title, subtitle), transparent: true, side: THREE.DoubleSide,
      toneMapped: false, depthWrite: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width * 0.98, width * 0.98 / 1024 * 300), mat);
    const fxv = Math.sin(yaw), fzv = Math.cos(yaw);
    mesh.position.set(x + fxv * 0.19, boardY, z + fzv * 0.19);
    mesh.rotation.y = yaw;
    mesh.renderOrder = 2;
    this.scene.add(mesh);
  }

  private buildSigns() {
    // signboards along the trail, angled toward the approaching hunter
    const signs: [string, string, number, number, number][] = [
      ['赤枫谷', 'Ember Maple Vale', 0.7, -4.3, 4.4],
      ['古树岭', 'Elderwood Rise', 0.48, 4.3, 4.6],
      ['雾隐营地', 'Hunters’ Rest', 0.045, -4.7, 4.4],
    ];
    for (const [title, sub, t, lateral, width] of signs) {
      const i = clamp(Math.round(t * (this.path.length - 1)), 2, this.path.length - 3);
      const s = this.path[i];
      const prev = this.path[i - 2], next = this.path[i + 2];
      let dx = next.x - prev.x, dz = next.z - prev.z;
      const dl = Math.hypot(dx, dz) || 1; dx /= dl; dz /= dl;
      // right-hand perpendicular (matches localPoint's +X after yaw = atan2(dx,dz))
      const rx = dz, rz = -dx;
      const x = s.x + rx * lateral, z = s.z + rz * lateral;
      const boardY = this.getHeight(x, z) + 3.55;
      const yaw = Math.atan2(s.x - x, s.z - z);
      this.placeSign(title, sub, x, z, yaw, boardY, width);
    }
    // the carved lintel plate on the court gate (faces outward)
    if (this.gate) {
      const g = this.gate;
      const back = 1.62;
      const px = g.x - g.dirX * back, pz = g.z - g.dirZ * back;
      this.placeSign('烬角王庭', 'Court of the Emberhorn', px, pz, g.yaw + Math.PI, g.y + 17.42, 6.6, false);
    }
  }

  private buildPickups() {
    const stemMat = new THREE.MeshStandardMaterial({ color: 0x4f7d41, roughness: 0.85 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x6fa052, roughness: 0.85 });
    const petalMat = new THREE.MeshStandardMaterial({ color: 0xffb05c, emissive: 0xb84a16, emissiveIntensity: 0.65, roughness: 0.42, metalness: 0.05 });
    const coreMat = new THREE.MeshStandardMaterial({ color: 0xffdf9c, emissive: 0xffa23e, emissiveIntensity: 1.35, roughness: 0.3, metalness: 0.05 });
    const haloMat = new THREE.SpriteMaterial({
      map: this.scoutTexture, color: 0xffb25b, transparent: true, opacity: 0.2,
      blending: THREE.AdditiveBlending, depthWrite: false, fog: false,
    });
    const geo = new THREE.BoxGeometry(1, 1, 1);
    const ts = [0.235, 0.47, 0.655, 0.815];
    for (let k = 0; k < ts.length; k++) {
      let t = ts[k];
      let s = this.pathPointAt(t), side = k % 2 === 0 ? 1 : -1;
      let x = 0, z = 0, gy = 0;
      for (let attempt = 0; attempt < 8; attempt++) {
        const i = clamp(Math.round(t * (this.path.length - 1)), 3, this.path.length - 4);
        s = this.path[i];
        const dx = this.path[i + 2].x - this.path[i - 2].x, dz = this.path[i + 2].z - this.path[i - 2].z;
        const dl = Math.hypot(dx, dz) || 1;
        x = s.x + (dz / dl) * 3.9 * side; z = s.z + (-dx / dl) * 3.9 * side;
        gy = this.getHeight(x, z);
        if (gy > WATER_Y + 0.8 && !this.isOnBridge(x, z)) break;
        t += 0.025; side = -side;
      }
      const group = new THREE.Group();
      group.position.set(x, gy, z);
      group.userData.baseY = gy;
      const stem = new THREE.Mesh(geo, stemMat); stem.scale.set(0.13, 1.05, 0.13); stem.position.y = 0.54; group.add(stem);
      for (const [lx, ly, lz, rz, ry] of [[-0.3, 0.45, 0, 0.85, 0.2], [0.3, 0.58, 0.05, -0.85, 0.4], [0.05, 0.36, -0.28, 0.6, 1.5]] as const) {
        const leaf = new THREE.Mesh(geo, leafMat); leaf.scale.set(0.62, 0.11, 0.24); leaf.position.set(lx, ly, lz); leaf.rotation.set(0, ry, rz); group.add(leaf);
      }
      for (let q = 0; q < 6; q++) {
        const a = (q / 6) * TAU;
        const petal = new THREE.Mesh(geo, petalMat);
        petal.scale.set(0.2, 0.36, 0.18); petal.position.set(Math.cos(a) * 0.3, 1.04 + 0.06 * Math.cos(q * 2), Math.sin(a) * 0.3);
        petal.rotation.set(0.42 * Math.sin(a), a, 0.62 * Math.cos(a));
        group.add(petal);
      }
      const core = new THREE.Mesh(geo, coreMat); core.scale.setScalar(0.22); core.position.y = 1.12; group.add(core);
      const halo = new THREE.Sprite(haloMat); halo.scale.set(1.35, 1.35, 1); halo.position.y = 1.05; group.add(halo);
      for (let q = 0; q < 5; q++) {
        const a = (q / 5) * TAU;
        const dot = new THREE.Mesh(geo, coreMat); dot.scale.set(0.1, 0.07, 0.1);
        dot.position.set(Math.cos(a) * 0.82, 0.1, Math.sin(a) * 0.82); group.add(dot);
      }
      this.scene.add(group);
      this.pickups.push({
        kind: 'flower', name: '炎晶花', pos: new THREE.Vector3(x, gy + 1.2, z),
        group, collected: false, phase: k * 1.7,
      });
    }
  }

  // -------------------------------------------------------------------------
  // Sky, water, weather & distance layers
  // -------------------------------------------------------------------------
  private buildEnvironment() {
    // ---- lighting rig ----------------------------------------------------
    this.hemi = new THREE.HemisphereLight(0xc6e2f2, 0x54523f, 1.12);
    this.scene.add(this.hemi);
    this.sun = new THREE.DirectionalLight(0xffd2a2, 3.6);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.camera.left = -58;
    this.sun.shadow.camera.right = 58;
    this.sun.shadow.camera.top = 58;
    this.sun.shadow.camera.bottom = -58;
    this.sun.shadow.camera.near = 1;
    this.sun.shadow.camera.far = 230;
    this.sun.shadow.bias = -0.00035;
    this.sun.shadow.normalBias = 0.045;
    this.scene.add(this.sun);
    this.scene.add(this.sun.target);
    // cool sky bounce from the opposite side so shadowed blocks keep readable form
    this.fill = new THREE.DirectionalLight(0x86add6, 0.68);
    this.fill.position.set(55, 38, -42);
    this.scene.add(this.fill);

    // ---- sky dome --------------------------------------------------------
    const skyVert = `
      varying vec3 vDir;
      void main() {
        vDir = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`;
    const skyFrag = `
      precision highp float;
      uniform vec3 uZenith;
      uniform vec3 uMid;
      uniform vec3 uHorizon;
      uniform vec3 uGround;
      uniform vec3 uSunColor;
      uniform vec3 uSunDir;
      uniform float uTime;
      varying vec3 vDir;
      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }
      float vnoise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash21(i), b = hash21(i + vec2(1.0, 0.0));
        float c = hash21(i + vec2(0.0, 1.0)), d = hash21(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }
      float fbm(vec2 p) {
        float s = 0.0, a = 0.5;
        for (int i = 0; i < 4; i++) {
          s += a * vnoise(p);
          p = p * 2.03 + vec2(17.3, 9.1);
          a *= 0.5;
        }
        return s;
      }
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 col = mix(uHorizon, uMid, smoothstep(-0.02, 0.24, h));
        col = mix(col, uZenith, smoothstep(0.16, 0.86, h));
        col = mix(col, uGround, smoothstep(0.0, -0.28, h));
        col += uHorizon * 0.16 * exp(-abs(h) * 11.0);
        float sd = max(dot(d, normalize(uSunDir)), 0.0);
        col += uSunColor * (pow(sd, 1600.0) * 17.0 + pow(sd, 90.0) * 0.52 + pow(sd, 9.0) * 0.19);
        float band = smoothstep(-0.015, 0.15, h) * (1.0 - smoothstep(0.62, 0.97, h));
        vec2 uv = d.xz / (abs(h) + 0.22) * 0.85 + vec2(uTime * 0.006, uTime * 0.0035);
        float n = fbm(uv + fbm(uv * 0.5 + vec2(4.1, 2.7)) * 0.85);
        float cloud = smoothstep(0.57, 0.8, n) * band;
        vec3 ccol = mix(vec3(0.31, 0.33, 0.44), vec3(1.0, 0.72, 0.54), 0.3 + 0.7 * pow(sd, 2.0));
        ccol = mix(ccol, vec3(1.0, 0.93, 0.82), smoothstep(0.68, 0.9, n) * 0.6);
        col = mix(col, ccol, cloud * 0.58);
        gl_FragColor = vec4(col, 1.0);
      }`;
    this.skyMat = new THREE.ShaderMaterial({
      uniforms: {
        uZenith: { value: new THREE.Color('#17486f') },
        uMid: { value: new THREE.Color('#4f8aa8') },
        uHorizon: { value: new THREE.Color('#ffb172') },
        uGround: { value: new THREE.Color('#66776d') },
        uSunColor: { value: new THREE.Color('#ffd79a') },
        uSunDir: { value: this.sunDir.clone() },
        uTime: { value: 0 },
      },
      vertexShader: skyVert, fragmentShader: skyFrag,
      side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false,
    });
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 24), this.skyMat);
    this.sky.frustumCulled = false;
    this.sky.renderOrder = -1000;
    this.scene.add(this.sky);
    const sunMat = new THREE.SpriteMaterial({
      map: this.scoutTexture, color: 0xffc383, transparent: true, opacity: 0.62,
      blending: THREE.AdditiveBlending, depthWrite: false, depthTest: true, fog: false,
    });
    this.sunSprite = new THREE.Sprite(sunMat);
    this.sunSprite.scale.set(120, 120, 1);
    this.scene.add(this.sunSprite);

    // ---- mirror creek water ---------------------------------------------
    const waterVert = `
      varying vec3 vWorld;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`;
    const waterFrag = `
      precision highp float;
      uniform float uTime;
      uniform vec3 uDeep;
      uniform vec3 uShallow;
      uniform vec3 uSkyLow;
      uniform vec3 uSkyHigh;
      uniform vec3 uSunColor;
      uniform vec3 uSunDir;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      varying vec3 vWorld;
      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y);
      }
      float vnoise(vec2 p) {
        vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
                   mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      void main() {
        vec2 p = vWorld.xz;
        float t = uTime;
        float w1 = sin(p.x * 0.55 + t * 0.9) + sin(p.z * 0.47 - t * 0.7) + sin((p.x + p.z) * 0.31 + t * 0.45);
        float w2 = cos(p.x * 0.32 - t * 0.6 + p.z * 0.18) + cos(p.z * 0.66 + t * 0.8 - p.x * 0.11);
        vec3 n = normalize(vec3(w1 * 0.07 + w2 * 0.025, 1.0, w2 * 0.07 - w1 * 0.02));
        vec3 v = normalize(cameraPosition - vWorld);
        float fres = pow(1.0 - max(dot(v, n), 0.0), 3.2);
        float ndl = max(dot(n, uSunDir), 0.0);
        vec3 base = mix(uDeep, uShallow, clamp(0.34 + 0.08 * (w1 + w2) + 0.2 * ndl, 0.0, 1.0));
        vec3 r = reflect(-v, n);
        vec3 sky = mix(uSkyLow, uSkyHigh, clamp(r.y * 1.25, 0.0, 1.0));
        vec3 col = mix(base, sky, clamp(fres * 0.92 + 0.12, 0.0, 0.86));
        col += pow(max(dot(r, uSunDir), 0.0), 110.0) * vec3(1.0, 0.72, 0.42) * 2.2;
        col += pow(max(dot(r, uSunDir), 0.0), 9.0) * vec3(0.2, 0.11, 0.05);
        float spark = pow(vnoise(p * 1.7 + vec2(t * 0.35, -t * 0.28)), 6.0) * smoothstep(0.08, 0.55, fres);
        col += vec3(1.0, 0.84, 0.62) * spark * 0.8;
        float foam = smoothstep(0.88, 0.98, sin(p.x * 1.35 + sin(p.z * 0.8 + t * 0.4) * 2.2 + t * 0.45) * 0.5 + 0.5);
        col += vec3(0.42, 0.52, 0.48) * foam * 0.11;
        float alpha = clamp(mix(0.81, 0.96, fres), 0.0, 1.0);
        float dist = length(cameraPosition - vWorld);
        float fog = 1.0 - exp(-dist * dist * uFogDensity * uFogDensity);
        col = mix(col, uFogColor, fog);
        gl_FragColor = vec4(col, alpha);
      }`;
    this.waterMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uDeep: { value: new THREE.Color('#0b3741') },
        uShallow: { value: new THREE.Color('#23868b') },
        uSkyLow: { value: new THREE.Color('#f3b480') },
        uSkyHigh: { value: new THREE.Color('#5b93b4') },
        uSunColor: { value: new THREE.Color('#ffd59a') },
        uSunDir: { value: this.sunDir.clone() },
        uFogColor: { value: (this.scene.fog as THREE.FogExp2).color.clone() },
        uFogDensity: { value: (this.scene.fog as THREE.FogExp2).density },
      },
      vertexShader: waterVert, fragmentShader: waterFrag,
      transparent: true, depthWrite: false, side: THREE.DoubleSide,
    });
    this.water = new THREE.Mesh(new THREE.PlaneGeometry(440, 440, 1, 1), this.waterMat);
    this.water.rotation.x = -Math.PI / 2;
    this.water.position.set(0, WATER_Y, 0);
    this.water.renderOrder = 1;
    this.water.frustumCulled = false;
    this.scene.add(this.water);

    this.buildFarMountains();
    this.buildClouds();
    this.buildBirds();
    this.buildAtmosphere();
  }

  private buildFarMountains() {
    const rng = new RNG('far-ridges-14');
    const geos: THREE.BufferGeometry[] = [];
    const colLow = new THREE.Color('#496870'), colMid = new THREE.Color('#668286'), colHigh = new THREE.Color('#8b9f9c');
    const colSnow = new THREE.Color('#e4e7dc');
    const count = 21;
    for (let m = 0; m < count; m++) {
      const ang = (m / count) * TAU + rng.range(-0.12, 0.12);
      const rad = rng.range(142, 215);
      const cx = Math.cos(ang) * rad, cz = Math.sin(ang) * rad;
      const back = Math.max(0, Math.cos(ang) * -0.7 + Math.sin(ang) * -0.7);
      const h = rng.range(46, 86) + back * 32;
      const baseR = h * rng.range(0.52, 0.72);
      const layers = 5;
      const parts = [0.3, 0.25, 0.2, 0.15, 0.1];
      let y = -12;
      let r = baseR;
      for (let l = 0; l < layers; l++) {
        const layerH = h * parts[l];
        const rTop = r * (l === layers - 1 ? 0.12 : 0.76);
        const g = new THREE.CylinderGeometry(rTop, r, layerH, 4, 1, false);
        g.rotateY(Math.PI / 4 + rng.range(-0.16, 0.16));
        g.translate(cx + rng.range(-3.5, 3.5), y + layerH / 2, cz + rng.range(-3.5, 3.5));
        const pos = g.getAttribute('position');
        const colors = new Float32Array(pos.count * 3);
        const base = l < 2 ? colLow : l < 4 ? colMid : (h > 92 ? colSnow : colHigh);
        for (let i = 0; i < pos.count; i++) {
          const vy = (pos.getY(i) - y) / layerH;
          const c = base.clone().lerp(l >= 3 && h > 100 ? colSnow : colHigh, clamp01(vy * 0.35 + l * 0.09));
          colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
        }
        g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        geos.push(g);
        y += layerH; r = rTop;
      }
    }
    const merged = mergeGeometries(geos, false);
    for (const g of geos) g.dispose();
    if (!merged) return;
    const mat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
    const mesh = new THREE.Mesh(merged, mat);
    mesh.name = 'far-mountains';
    mesh.frustumCulled = false;
    this.farGroup.add(mesh);
    this.scene.add(this.farGroup);
  }

  private buildClouds() {
    const rng = new RNG('chunky-clouds-3');
    const max = 220;
    const geo = new THREE.BoxGeometry(1, 1, 1);
    const mat = new THREE.MeshLambertMaterial({
      color: 0xffffff, emissive: 0x75614e, emissiveIntensity: 0.4,
      transparent: true, opacity: 0.9, depthWrite: false, fog: false,
    });
    const mesh = new THREE.InstancedMesh(geo, mat, max);
    mesh.name = 'voxel-clouds';
    mesh.frustumCulled = false;
    mesh.renderOrder = -30;
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    let idx = 0;
    for (let c = 0; c < 32 && idx < max - 6; c++) {
      const ang = rng.range(0, TAU), rad = rng.range(110, 270);
      const bx = Math.cos(ang) * rad, bz = Math.sin(ang) * rad, by = rng.range(62, 105) + rad * 0.08;
      const pieces = rng.int(4, 6);
      for (let k = 0; k < pieces && idx < max; k++) {
        const sx = rng.range(13, 26), sy = rng.range(2.4, 4.8), sz = rng.range(8, 17);
        dummy.position.set(bx + rng.range(-18, 18), by + rng.range(-2.4, 2.4), bz + rng.range(-10, 10));
        dummy.scale.set(sx, sy, sz);
        dummy.rotation.set(0, rng.range(-0.4, 0.4), 0);
        dummy.updateMatrix();
        mesh.setMatrixAt(idx, dummy.matrix);
        const warm = 0.9 + Math.sin(ang - 2.3) * 0.06 + rng.range(-0.03, 0.03);
        color.setRGB(warm, warm * 0.9, warm * 0.8);
        mesh.setColorAt(idx, color);
        idx++;
      }
    }
    mesh.count = idx;
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    this.cloudMesh = mesh;
    this.scene.add(mesh);
  }

  private buildBirds() {
    const rng = new RNG('crag-birds-2');
    const mat = new THREE.MeshBasicMaterial({ color: 0x27342f, side: THREE.DoubleSide });
    const geo = new THREE.BoxGeometry(1, 1, 1);
    for (let i = 0; i < 8; i++) {
      const group = new THREE.Group();
      const wingL = new THREE.Group(), wingR = new THREE.Group();
      const l = new THREE.Mesh(geo, mat), r = new THREE.Mesh(geo, mat);
      l.scale.set(1.25, 0.055, 0.34); l.position.x = -0.625;
      r.scale.set(1.25, 0.055, 0.34); r.position.x = 0.625;
      wingL.add(l); wingR.add(r); group.add(wingL, wingR);
      group.scale.setScalar(rng.range(0.75, 1.3));
      this.scene.add(group);
      this.birds.push({
        group, wingL, wingR, a: rng.range(0, TAU), r: rng.range(36, 86),
        y: rng.range(32, 58), speed: rng.range(0.055, 0.1) * (rng.chance(0.5) ? 1 : -1), phase: rng.range(0, TAU),
      });
    }
  }

  private buildAtmosphere() {
    const rng = new RNG('spirit-lights-77');
    // fireflies: elderwood, creek, meadow, arena rim
    interface Fly { x0: number; y0: number; z0: number; r: number; speed: number; phase: number; }
    const flies: Fly[] = [];
    const addFlies = (x0: number, z0: number, y0: number, count: number, rMin: number, rMax: number) => {
      for (let i = 0; i < count; i++) {
        const a = rng.range(0, TAU), rr = rng.range(rMin, rMax);
        flies.push({ x0: x0 + Math.cos(a) * rr, z0: z0 + Math.sin(a) * rr, y0: y0 + rng.range(0.8, 6.0), r: rng.range(0.5, 2.6), speed: rng.range(0.3, 1.0), phase: rng.range(0, TAU) });
      }
    };
    addFlies(this.ancientTree.x, this.ancientTree.z, this.ancientTree.y, 44, 4, 12);
    addFlies(this.arena.x, this.arena.z, this.arenaY, 34, 8, 25);
    addFlies(this.camp.x, this.camp.z, this.campY, 12, 3, 10);
    for (let i = 0; i < 38; i++) {
      const z = rng.range(-78, 78);
      const x = riverXAt(z) + rng.range(-9, 9);
      flies.push({ x0: x, z0: z, y0: Math.max(WATER_Y + 0.4, this.rawHeight(x, z) + 0.7), r: rng.range(0.5, 2.3), speed: rng.range(0.25, 0.8), phase: rng.range(0, TAU) });
    }
    for (let i = 0; i < 44; i++) {
      const x = rng.range(-75, 75), z = rng.range(-75, 75);
      flies.push({ x0: x, z0: z, y0: this.rawHeight(x, z) + rng.range(0.8, 3.4), r: rng.range(0.5, 2.2), speed: rng.range(0.25, 0.75), phase: rng.range(0, TAU) });
    }
    const pos = new Float32Array(flies.length * 3), cols = new Float32Array(flies.length * 3);
    const tints = [new THREE.Color('#ffe6a4'), new THREE.Color('#bfffc6'), new THREE.Color('#9df5e1'), new THREE.Color('#ffd07a')];
    for (let i = 0; i < flies.length; i++) {
      pos[i * 3] = flies[i].x0; pos[i * 3 + 1] = flies[i].y0; pos[i * 3 + 2] = flies[i].z0;
      const c = tints[i % tints.length];
      cols[i * 3] = c.r; cols[i * 3 + 1] = c.g; cols[i * 3 + 2] = c.b;
    }
    const flyGeo = new THREE.BufferGeometry();
    flyGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    flyGeo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
    const flyMat = new THREE.PointsMaterial({
      size: 0.48, map: this.scoutTexture, transparent: true, opacity: 0.82,
      blending: THREE.AdditiveBlending, depthWrite: false, vertexColors: true, sizeAttenuation: true, fog: false,
    });
    this.fireflies = new THREE.Points(flyGeo, flyMat);
    this.fireflies.frustumCulled = false;
    this.fireflies.renderOrder = 5;
    this.scene.add(this.fireflies);
    this.fireflyData = flies;

    // Scoutflies trace the trail toward the hunt
    const scoutCount = 34;
    this.scoutflyData = [];
    for (let i = 0; i < scoutCount; i++) {
      this.scoutflyData.push({
        t: 0.045 + (i / scoutCount) * 0.92,
        offset: (i % 2 === 0 ? 1 : -1) * (0.9 + (i % 5) * 0.38),
        lift: 2.1 + (i % 4) * 0.38,
        speed: 0.007 + (i % 3) * 0.002,
        phase: rng.range(0, TAU),
      });
    }
    const sp = new Float32Array(scoutCount * 3), sc = new Float32Array(scoutCount * 3);
    const cGold = new THREE.Color('#ffe096'), cTeal = new THREE.Color('#8cf4df');
    for (let i = 0; i < scoutCount; i++) {
      const c = i % 3 === 0 ? cTeal : cGold;
      sc[i * 3] = c.r; sc[i * 3 + 1] = c.g; sc[i * 3 + 2] = c.b;
    }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
    sg.setAttribute('color', new THREE.BufferAttribute(sc, 3));
    const sm = new THREE.PointsMaterial({
      size: 0.62, map: this.scoutTexture, transparent: true, opacity: 0.9,
      blending: THREE.AdditiveBlending, depthWrite: false, vertexColors: true, sizeAttenuation: true, fog: false,
    });
    this.scoutflies = new THREE.Points(sg, sm);
    this.scoutflies.frustumCulled = false;
    this.scoutflies.renderOrder = 5;
    this.scene.add(this.scoutflies);
  }

  private finalizeDecor() {
    if (this.decorFinalized) return;
    const t = this.terrainBuilder.build(this.scene, this.materials);
    const d = this.decorBuilder.build(this.scene, this.materials);
    this.instanceCount = t.instances + d.instances + this.grassCount;
    this.drawCallsBefore = t.meshes + d.meshes;
    this.decorFinalized = true;
  }

  // -------------------------------------------------------------------------
  // Per-frame world animation
  // -------------------------------------------------------------------------
  update(dt: number, time: number, playerPos: THREE.Vector3, cameraPos: THREE.Vector3) {
    this.timeAcc = time;
    this.lastPlayerPos.copy(playerPos);
    this.windUniform.value = time;
    if (this.skyMat) {
      this.skyMat.uniforms.uTime.value = time;
      this.sky.position.copy(cameraPos);
      this.sunSprite.position.copy(cameraPos).addScaledVector(this.sunDir, 520);
      this.waterMat.uniforms.uTime.value = time;
      if (this.cloudMesh) this.cloudMesh.rotation.y = time * 0.0022;
    }
    if (this.sun) {
      // keep the shadow frustum centred on the hunter, snapped to reduce shimmer
      const px = Math.round(playerPos.x / 2) * 2, pz = Math.round(playerPos.z / 2) * 2;
      this.sun.position.set(px + this.sunDir.x * 95, this.sunDir.y * 95, pz + this.sunDir.z * 95);
      this.sun.target.position.set(px, 0, pz);
      this.sun.target.updateMatrixWorld();
    }
    if (this.campfire) {
      const cf = this.campfire;
      cf.light.intensity = 50 + Math.sin(time * 11.3) * 8 + Math.sin(time * 19.7) * 4;
      for (let i = 0; i < cf.flames.length; i++) {
        const f = cf.flames[i];
        const ph = f.userData.phase as number, base = f.userData.base as number;
        f.position.y = 0.18 + Math.abs(Math.sin(time * 5.2 + ph)) * 0.62 + i * 0.045;
        f.scale.set(base * (0.6 + 0.35 * Math.sin(time * 7.5 + ph)), base * (0.8 + 1.15 * Math.abs(Math.sin(time * 5.5 + ph))), base * (0.6 + 0.35 * Math.cos(time * 6.1 + ph)));
        f.rotation.y = time * 1.2 + ph;
      }
    }
    if (this.arenaGlow) {
      this.arenaGlow.intensity = this.arenaGlowBase * (0.82 + 0.18 * Math.sin(time * 2.1)) + this.arenaHeat * 95;
    }
    for (let i = 0; i < this.runeMats.length; i++) {
      const m = this.runeMats[i];
      const base = (m.userData as { baseOpacity?: number }).baseOpacity ?? m.opacity;
      if (m.userData.baseOpacity === undefined) m.userData.baseOpacity = m.opacity;
      m.opacity = base * (0.76 + 0.24 * Math.sin(time * 1.8 + i * 1.3)) + this.arenaHeat * 0.18;
    }
    // birds wheel lazily over the valley
    for (const b of this.birds) {
      b.a += b.speed * dt;
      b.group.position.set(Math.cos(b.a) * b.r, b.y + Math.sin(b.a * 2 + b.phase) * 3.2, -8 + Math.sin(b.a) * b.r);
      b.group.rotation.y = -b.a + (b.speed < 0 ? Math.PI : 0);
      const flap = Math.sin(time * 4.6 + b.phase) * 0.42;
      b.wingL.rotation.z = 0.16 + flap;
      b.wingR.rotation.z = -0.16 - flap;
    }
    // fireflies
    if (this.fireflies) {
      const attr = this.fireflies.geometry.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < this.fireflyData.length; i++) {
        const f = this.fireflyData[i];
        attr.setXYZ(i,
          f.x0 + Math.cos(time * f.speed + f.phase) * f.r + Math.sin(time * 0.7 + f.phase) * 0.7,
          f.y0 + Math.sin(time * 1.15 + f.phase * 2) * 0.62,
          f.z0 + Math.sin(time * f.speed * 0.83 + f.phase) * f.r);
      }
      attr.needsUpdate = true;
    }
    // scoutflies drifting along the path
    if (this.scoutflies) {
      const attr = this.scoutflies.geometry.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < this.scoutflyData.length; i++) {
        const s = this.scoutflyData[i];
        const t = 0.035 + ((s.t - 0.035 + time * s.speed) % 0.94 + 0.94) % 0.94;
        const fi = t * (this.path.length - 1);
        const i0 = Math.floor(fi), i1 = Math.min(this.path.length - 1, i0 + 1);
        const a = this.path[i0], b = this.path[i1], f = fi - i0;
        const px = lerp(a.x, b.x, f), pz = lerp(a.z, b.z, f);
        const dx = b.x - a.x, dz = b.z - a.z, dl = Math.hypot(dx, dz) || 1;
        const lateral = s.offset + Math.sin(time * 0.8 + s.phase) * 0.5;
        attr.setXYZ(i,
          px + (dz / dl) * lateral + Math.cos(time * 0.5 + s.phase) * 0.35,
          lerp(a.y, b.y, f) + s.lift + Math.sin(time * 1.6 + s.phase) * 0.42,
          pz + (-dx / dl) * lateral + Math.sin(time * 0.45 + s.phase) * 0.35);
      }
      attr.needsUpdate = true;
    }
    // collectible blossoms breathe gently on their pedestals
    for (const p of this.pickups) {
      if (p.collected) continue;
      const baseY = (p.group.userData.baseY as number | undefined) ?? p.group.position.y;
      if (p.group.userData.baseY === undefined) p.group.userData.baseY = baseY;
      p.group.position.y = baseY + Math.sin(time * 1.5 + p.phase) * 0.07;
      p.group.rotation.y += dt * 0.35;
    }
  }
}

export { riverXAt, riverWidthAt };
