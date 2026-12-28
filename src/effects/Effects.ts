import * as THREE from 'three';
import { clamp01, easeOutCubic, lerp, RNG, TAU } from '../core/Utils';
import type { World } from '../world/World';

/** Small, soft, GPU-billboarded particles. Used for both additive embers and smoke/dust. */
class ParticlePool {
  readonly points: THREE.Points;
  private geo: THREE.BufferGeometry;
  private mat: THREE.ShaderMaterial;
  private particles: Particle[] = [];
  private max: number;
  private pos: Float32Array;
  private col: Float32Array;
  private size: Float32Array;
  private alpha: Float32Array;
  private scaleUniform = { value: 800 };

  constructor(scene: THREE.Scene, max: number, additive: boolean, name: string) {
    this.max = max;
    this.geo = new THREE.BufferGeometry();
    this.pos = new Float32Array(max * 3);
    this.col = new Float32Array(max * 3);
    this.size = new Float32Array(max);
    this.alpha = new Float32Array(max);
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('aColor', new THREE.BufferAttribute(this.col, 3).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('aAlpha', new THREE.BufferAttribute(this.alpha, 1).setUsage(THREE.DynamicDrawUsage));
    this.geo.setDrawRange(0, 0);
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uScale: this.scaleUniform, uSoft: { value: additive ? 0.25 : 0.55 } },
      vertexShader: `
        attribute float aSize;
        attribute float aAlpha;
        attribute vec3 aColor;
        varying float vAlpha;
        varying vec3 vColor;
        uniform float uScale;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(aSize * uScale / max(0.12, -mv.z), 1.0, 240.0);
          vColor = aColor;
          vAlpha = aAlpha;
        }`,
      fragmentShader: `
        precision highp float;
        varying float vAlpha;
        varying vec3 vColor;
        uniform float uSoft;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          if (d > 0.5) discard;
          float a = smoothstep(0.5, uSoft, d) * vAlpha;
          gl_FragColor = vec4(vColor, a);
        }`,
      transparent: true,
      depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    this.points = new THREE.Points(this.geo, this.mat);
    this.points.name = name;
    this.points.frustumCulled = false;
    this.points.renderOrder = additive ? 8 : 7;
    scene.add(this.points);
  }
  setScale(scale: number) { this.scaleUniform.value = scale; }
  emit(p: Particle) {
    if (this.particles.length >= this.max) this.particles.shift();
    this.particles.push(p);
  }
  update(dt: number) {
    const list = this.particles;
    let write = 0;
    for (let i = 0; i < list.length && write < this.max; i++) {
      const p = list[i];
      p.life -= dt;
      if (p.life <= 0) continue;
      p.vy -= p.gravity * dt;
      const drag = Math.max(0, 1 - p.drag * dt);
      p.vx *= drag; p.vz *= drag; p.vy *= drag;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      list[write++] = p;
      const u = 1 - p.life / p.maxLife;
      const o = write - 1;
      this.pos[o * 3] = p.x; this.pos[o * 3 + 1] = p.y; this.pos[o * 3 + 2] = p.z;
      const grow = lerp(1, p.grow, u);
      this.size[o] = p.size * grow;
      this.col[o * 3] = p.r; this.col[o * 3 + 1] = p.g; this.col[o * 3 + 2] = p.b;
      const fade = u < 0.12 ? u / 0.12 : Math.pow(1 - (u - 0.12) / 0.88, 1.35);
      this.alpha[o] = Math.max(0, fade) * p.alpha;
    }
    list.length = write;
    this.geo.setDrawRange(0, write);
    (this.geo.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
    (this.geo.getAttribute('aColor') as THREE.BufferAttribute).needsUpdate = true;
    (this.geo.getAttribute('aSize') as THREE.BufferAttribute).needsUpdate = true;
    (this.geo.getAttribute('aAlpha') as THREE.BufferAttribute).needsUpdate = true;
  }
}

interface Particle {
  x: number; y: number; z: number; vx: number; vy: number; vz: number;
  life: number; maxLife: number; size: number; grow: number;
  r: number; g: number; b: number; alpha: number; gravity: number; drag: number;
}

/** Additive line-segment sparks: sharp streaks instead of soft round motes. */
class StreakPool {
  readonly lines: THREE.LineSegments;
  private geo: THREE.BufferGeometry;
  private pos: Float32Array;
  private col: Float32Array;
  private parts: { x: number; y: number; z: number; vx: number; vy: number; vz: number; life: number; maxLife: number; stretch: number; r: number; g: number; b: number; gravity: number; drag: number }[] = [];
  private max: number;

  constructor(scene: THREE.Scene, max: number) {
    this.max = max;
    this.geo = new THREE.BufferGeometry();
    this.pos = new Float32Array(max * 6);
    this.col = new Float32Array(max * 6);
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('color', new THREE.BufferAttribute(this.col, 3).setUsage(THREE.DynamicDrawUsage));
    this.geo.setDrawRange(0, 0);
    const mat = new THREE.LineBasicMaterial({
      vertexColors: true, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: true,
    });
    this.lines = new THREE.LineSegments(this.geo, mat);
    this.lines.name = 'spark-streaks';
    this.lines.frustumCulled = false;
    this.lines.renderOrder = 8;
    scene.add(this.lines);
  }

  emit(x: number, y: number, z: number, vx: number, vy: number, vz: number, life: number, r: number, g: number, b: number, stretch: number, gravity = 6, drag = 0.5) {
    if (this.parts.length >= this.max) this.parts.shift();
    this.parts.push({ x, y, z, vx, vy, vz, life, maxLife: life, stretch, r, g, b, gravity, drag });
  }

  update(dt: number) {
    const list = this.parts;
    let n = 0;
    for (let i = 0; i < list.length && n < this.max; i++) {
      const p = list[i];
      p.life -= dt;
      if (p.life <= 0) continue;
      p.vy -= p.gravity * dt;
      const drag = Math.max(0, 1 - p.drag * dt);
      p.vx *= drag; p.vy *= drag; p.vz *= drag;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      list[n] = p;
      const fade = Math.min(1, p.life / p.maxLife * 1.8);
      const o = n * 6;
      this.pos[o] = p.x; this.pos[o + 1] = p.y; this.pos[o + 2] = p.z;
      this.pos[o + 3] = p.x - p.vx * p.stretch; this.pos[o + 4] = p.y - p.vy * p.stretch; this.pos[o + 5] = p.z - p.vz * p.stretch;
      this.col[o] = p.r * fade; this.col[o + 1] = p.g * fade; this.col[o + 2] = p.b * fade;
      this.col[o + 3] = p.r * fade * 0.15; this.col[o + 4] = p.g * fade * 0.15; this.col[o + 5] = p.b * fade * 0.15;
      n++;
    }
    list.length = n;
    this.geo.setDrawRange(0, n * 2);
    (this.geo.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
    (this.geo.getAttribute('color') as THREE.BufferAttribute).needsUpdate = true;
  }
}

export interface BurstOptions {
  count?: number;
  colors?: string[];
  speed?: [number, number];
  up?: number;
  size?: [number, number];
  life?: [number, number];
  gravity?: number;
  drag?: number;
  grow?: number;
  alpha?: number;
  spread?: number;
  variance?: number;
}

interface SlashFx {
  group: THREE.Group;
  mats: THREE.ShaderMaterial[];
  t: number; life: number; range: number; sweep: number; yaw: number; tilt: number;
}

interface ShockwaveFx {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  halo: THREE.Mesh;
  haloMat: THREE.MeshBasicMaterial;
  t: number; life: number; from: number; to: number; baseOpacity: number;
}

export interface TelegraphOptions {
  shape: 'circle' | 'cone';
  x: number; z: number; y: number;
  yaw?: number;
  radius?: number;
  length?: number;
  halfAngle?: number;
  color?: number;
}
export interface TelegraphHandle {
  mesh: THREE.Mesh;
  setProgress(p: number): void;
  remove(): void;
}

const SLASH_VERT = `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const SLASH_FRAG = `
  precision highp float;
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    float edge = sin(clamp(vUv.x, 0.0, 1.0) * 3.14159265);
    edge = pow(max(edge, 0.0), 0.78);
    float radial = smoothstep(0.0, 0.42, vUv.y) * smoothstep(1.0, 0.82, vUv.y);
    float hot = smoothstep(0.52, 0.88, vUv.y) * edge;
    float streaks = 0.82 + 0.18 * sin(vUv.x * 67.0 + sin(vUv.x * 23.0 + 1.7) * 2.2);
    float a = (radial * edge * 0.62 + hot * 0.74) * streaks * uOpacity;
    vec3 col = mix(uColor, vec3(1.0, 0.97, 0.9) * 1.65, hot * 0.62);
    gl_FragColor = vec4(col * (1.25 + hot * 0.95), a);
  }`;

function makeSlashGeometry(): THREE.BufferGeometry {
  const arc = 2.42, segs = 36;
  const pos: number[] = [], uv: number[] = [], idx: number[] = [];
  for (let i = 0; i <= segs; i++) {
    const u = i / segs;
    const phi = (u - 0.5) * arc;
    const inner = 0.7 + 0.11 * Math.pow(Math.abs(Math.cos(phi * 1.2)), 1.4) - 0.04 * Math.abs(Math.sin(phi));
    for (const r of [inner, 1]) {
      pos.push(Math.sin(phi) * r, 0, Math.cos(phi) * r);
      uv.push(u, r === inner ? 0 : 1);
    }
    if (i < segs) {
      const b = i * 2;
      idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function makeSectorGeometry(segs = 28): THREE.BufferGeometry {
  const pos: number[] = [0, 0, 0], rad: number[] = [0], side: number[] = [0], idx: number[] = [];
  for (let i = 0; i <= segs; i++) {
    const u = i / segs;
    const a = (u - 0.5) * 2; // -1..1
    pos.push(Math.sin(a) * 1.0, 0, Math.cos(a) * 1.0);
    rad.push(1); side.push(a);
  }
  for (let i = 1; i <= segs; i++) idx.push(0, i, i + 1);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('aRad', new THREE.Float32BufferAttribute(rad, 1));
  g.setAttribute('aSide', new THREE.Float32BufferAttribute(side, 1));
  g.setIndex(idx);
  return g;
}

const TELE_VERT = `
  attribute float aRad;
  attribute float aSide;
  varying float vRad;
  varying float vSide;
  varying vec2 vUv2;
  void main() {
    vRad = aRad; vSide = aSide; vUv2 = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`;
const TELE_FRAG = `
  precision highp float;
  uniform vec3 uColor;
  uniform float uProgress;
  uniform float uTime;
  uniform float uOpacity;
  varying float vRad;
  varying float vSide;
  varying vec2 vUv2;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  float circleAlpha(float r) {
    float edgeOuter = smoothstep(1.0, 0.955, r);
    float edge = smoothstep(0.915, 0.95, r) * edgeOuter;
    float inside = smoothstep(uProgress + 0.006, uProgress - 0.018, r);
    float outside = 1.0 - inside;
    float scanPhase = sin((r * 13.0 - uTime * 4.6) * 3.14159265);
    float scan = smoothstep(0.6, 1.0, scanPhase) * 0.1 * inside;
    float center = smoothstep(0.055, 0.035, r) * 0.8;
    return edge * 0.95 + inside * 0.2 + outside * 0.055 + scan + center;
  }
  float coneAlpha(float rad, float side) {
    float edgeSide = smoothstep(0.86, 0.965, abs(side));
    float edgeArc = smoothstep(0.93, 0.975, rad) * smoothstep(1.0, 0.992, rad);
    float inside = smoothstep(uProgress + 0.006, uProgress - 0.018, rad);
    float outside = 1.0 - inside;
    float wave = smoothstep(0.65, 1.0, sin((rad * 11.0 - uTime * 4.8) * 3.14159265)) * 0.1 * inside;
    float rootGlow = smoothstep(0.16, 0.0, rad) * 0.35;
    return inside * 0.18 + outside * 0.05 + edgeSide * (1.0 - smoothstep(0.9, 1.0, rad)) * 0.85 + edgeArc * 0.88 + wave + rootGlow;
  }
  void main() {
    float a;
    if (uOpacity < -0.5 || vUv2.x > 10.0) discard;
    #ifdef CONE_MODE
      a = coneAlpha(clamp(vRad, 0.0, 1.0), clamp(vSide, -1.0, 1.0));
    #else
      float r = length(vUv2 - 0.5) * 2.0;
      if (r > 1.0) discard;
      a = circleAlpha(r);
    #endif
    if (a < 0.004) discard;
    gl_FragColor = vec4(uColor * (1.0 + a * 0.8), a * uOpacity);
  }`;

/** World-space combat effects + telegraphed attack markers. */
export class Effects {
  private scene: THREE.Scene;
  private hot: ParticlePool;
  private soft: ParticlePool;
  private streak: StreakPool;
  private rng = new RNG('combat-fx-3');
  private slashGeo = makeSlashGeometry();
  private sectorGeos: Record<string, THREE.BufferGeometry> = {};
  private circleGeo = (() => {
    const g = new THREE.PlaneGeometry(2, 2); g.rotateX(-Math.PI / 2);
    g.setAttribute('aRad', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count), 1));
    g.setAttribute('aSide', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count), 1));
    return g;
  })();
  private slashes: SlashFx[] = [];
  private travels: { group: THREE.Group; mats: THREE.ShaderMaterial[]; t: number; life: number; speed: number; dirX: number; dirZ: number }[] = [];
  private waves: ShockwaveFx[] = [];
  private teleHandles = new Set<TelegraphHandle>();
  private ambientClock = 0;
  private smokeClock = 0;
  private leafClock = 0;
  private worldRef: World | null = null;
  private scale = 800;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.hot = new ParticlePool(scene, 1000, true, 'hot-particles');
    this.soft = new ParticlePool(scene, 520, false, 'soft-particles');
    this.streak = new StreakPool(scene, 320);
  }

  resize(drawingBufferHeight: number, fovDeg: number) {
    this.scale = drawingBufferHeight * 0.5 / Math.tan((fovDeg * Math.PI / 180) / 2);
    this.hot.setScale(this.scale); this.soft.setScale(this.scale);
  }

  burst(pos: THREE.Vector3, opts: BurstOptions = {}) {
    const {
      count = 16, colors = ['#ffb347', '#ff7a2e', '#ffe2a0'], speed = [2, 7], up = 2.5,
      size = [0.12, 0.32], life = [0.35, 0.8], gravity = 5, drag = 1.2, grow = 0.5,
      alpha = 1, spread = 0.3, variance = 0.55,
    } = opts;
    const tints = colors.map((c) => new THREE.Color(c));
    for (let i = 0; i < count; i++) {
      const a = this.rng.range(0, TAU), elev = this.rng.range(-0.3, 1.2);
      const sp = this.rng.range(speed[0], speed[1]);
      const col = tints[i % tints.length];
      const mul = 1 + this.rng.range(0, variance);
      this.hot.emit({
        x: pos.x + this.rng.range(-spread, spread), y: pos.y + this.rng.range(-spread * 0.5, spread), z: pos.z + this.rng.range(-spread, spread),
        vx: Math.cos(a) * Math.cos(elev) * sp, vy: Math.sin(elev) * sp + up * 0.35, vz: Math.sin(a) * Math.cos(elev) * sp,
        life: this.rng.range(life[0], life[1]), maxLife: life[1], size: this.rng.range(size[0], size[1]),
        grow, r: col.r * mul, g: col.g * mul, b: col.b * mul, alpha, gravity, drag,
      });
    }
  }

  dust(pos: THREE.Vector3, count = 10, radius = 2.5, color = '#b6a17f') {
    const c = new THREE.Color(color);
    for (let i = 0; i < count; i++) {
      const a = this.rng.range(0, TAU), r = this.rng.range(0, radius);
      const l = this.rng.range(0.8, 1.7);
      this.soft.emit({
        x: pos.x + Math.cos(a) * r, y: pos.y + this.rng.range(0.1, 0.7), z: pos.z + Math.sin(a) * r,
        vx: Math.cos(a) * this.rng.range(0.4, 1.5), vy: this.rng.range(0.5, 1.6), vz: Math.sin(a) * this.rng.range(0.4, 1.5),
        life: l, maxLife: l, size: this.rng.range(0.7, 1.45), grow: 1.8, r: c.r, g: c.g, b: c.b,
        alpha: this.rng.range(0.2, 0.4), gravity: -0.15, drag: 1.3,
      });
    }
  }

  /** Outward ring of ground dust, used by rolls, slams and charged releases. */
  dustRing(center: THREE.Vector3, radius: number, count = 18, color = '#bca585') {
    const c = new THREE.Color(color);
    for (let i = 0; i < count; i++) {
      const a = (i / count) * TAU + this.rng.range(-0.22, 0.22);
      const rr = radius * this.rng.range(0.72, 1.04);
      const sp = this.rng.range(0.9, 2.7);
      const l = this.rng.range(0.65, 1.25);
      this.soft.emit({
        x: center.x + Math.cos(a) * rr, y: center.y + this.rng.range(0.05, 0.32), z: center.z + Math.sin(a) * rr,
        vx: Math.cos(a) * sp, vy: this.rng.range(0.25, 1.05), vz: Math.sin(a) * sp,
        life: l, maxLife: l, size: this.rng.range(0.55, 1.05), grow: 2.1, r: c.r, g: c.g, b: c.b,
        alpha: this.rng.range(0.24, 0.42), gravity: -0.08, drag: 1.4,
      });
    }
  }

  /** Directional hot sparks drawn as thin additive streaks. */
  streaks(pos: THREE.Vector3, dir: THREE.Vector3, count = 12, opts: {
    colors?: string[]; speed?: [number, number]; life?: [number, number]; stretch?: number;
    spread?: number; gravity?: number; drag?: number; spreadRadius?: number;
  } = {}) {
    const {
      colors = ['#ffd38f', '#ff9a48', '#fff2d8'], speed = [5, 14], life = [0.18, 0.45], stretch = 0.032,
      spread = 0.6, gravity = 6, drag = 0.45, spreadRadius = 0.22,
    } = opts;
    const d = dir.clone().normalize();
    const helper = Math.abs(d.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    const u = new THREE.Vector3().crossVectors(d, helper).normalize();
    const w = new THREE.Vector3().crossVectors(d, u);
    const tints = colors.map((c) => new THREE.Color(c));
    for (let i = 0; i < count; i++) {
      const theta = Math.sqrt(this.rng.next()) * spread;
      const phi = this.rng.range(0, TAU);
      const vx = d.x * Math.cos(theta) + (u.x * Math.cos(phi) + w.x * Math.sin(phi)) * Math.sin(theta);
      const vy = d.y * Math.cos(theta) + (u.y * Math.cos(phi) + w.y * Math.sin(phi)) * Math.sin(theta);
      const vz = d.z * Math.cos(theta) + (u.z * Math.cos(phi) + w.z * Math.sin(phi)) * Math.sin(theta);
      const sp = this.rng.range(speed[0], speed[1]);
      const col = tints[i % tints.length];
      const mul = this.rng.range(1.25, 2.3);
      this.streak.emit(
        pos.x + this.rng.range(-spreadRadius, spreadRadius), pos.y + this.rng.range(-spreadRadius, spreadRadius), pos.z + this.rng.range(-spreadRadius, spreadRadius),
        vx * sp, vy * sp, vz * sp, this.rng.range(life[0], life[1]), col.r * mul, col.g * mul, col.b * mul,
        stretch * this.rng.range(0.75, 1.25), gravity, drag,
      );
    }
  }

  /** Charged-energy motes pulled inward toward the hunter's blade. */
  gather(center: THREE.Vector3, radius: number, colors = ['#9ffff0', '#ffe2a1', '#ffffff'], count = 3) {
    const tints = colors.map((c) => new THREE.Color(c));
    for (let i = 0; i < count; i++) {
      const a = this.rng.range(0, TAU);
      const r = this.rng.range(radius * 0.7, radius);
      const y = center.y + this.rng.range(-0.5, 1.15);
      const swirl = this.rng.range(-1.4, 1.4);
      const col = tints[i % tints.length];
      const mul = this.rng.range(1.2, 2.0);
      const l = this.rng.range(0.28, 0.5);
      this.hot.emit({
        x: center.x + Math.cos(a) * r, y, z: center.z + Math.sin(a) * r,
        vx: -Math.cos(a) * r * 3.5 - Math.sin(a) * swirl, vy: this.rng.range(0.35, 1.7), vz: -Math.sin(a) * r * 3.5 + Math.cos(a) * swirl,
        life: l, maxLife: l, size: this.rng.range(0.065, 0.16), grow: 0.55, r: col.r * mul, g: col.g * mul, b: col.b * mul,
        alpha: 0.95, gravity: -0.35, drag: 1.6,
      });
    }
  }

  /** A compact HDR flare that sells impact frames without lighting the whole scene. */
  impactFlash(pos: THREE.Vector3, color = '#ffe2a6', scale = 1) {
    const c = new THREE.Color(color);
    const life = 0.13;
    this.hot.emit({
      x: pos.x, y: pos.y, z: pos.z, vx: 0, vy: 0, vz: 0, life, maxLife: life, size: 0.5 * scale, grow: 2.8,
      r: c.r * 2.5, g: c.g * 2.5, b: c.b * 2.5, alpha: 1, gravity: 0, drag: 0,
    });
  }

  smoke(pos: THREE.Vector3, color = '#8d8580', strength = 1) {
    const c = new THREE.Color(color);
    const l = this.rng.range(2.2, 3.6);
    this.soft.emit({
      x: pos.x + this.rng.range(-0.25, 0.25), y: pos.y, z: pos.z + this.rng.range(-0.25, 0.25),
      vx: this.rng.range(-0.25, 0.25) + 0.25, vy: this.rng.range(0.65, 1.15) * strength, vz: this.rng.range(-0.2, 0.3),
      life: l, maxLife: l, size: this.rng.range(0.5, 0.8), grow: 2.7, r: c.r, g: c.g, b: c.b,
      alpha: this.rng.range(0.14, 0.26), gravity: -0.12, drag: 0.4,
    });
  }

  fireBurst(pos: THREE.Vector3, dir: THREE.Vector3, spread = 0.38, count = 6) {
    for (let i = 0; i < count; i++) {
      const a = this.rng.range(-spread, spread);
      const sp = this.rng.range(5.5, 9.5);
      const x = dir.x * Math.cos(a) - dir.z * Math.sin(a);
      const z = dir.x * Math.sin(a) + dir.z * Math.cos(a);
      const l = this.rng.range(0.3, 0.62);
      const hot = this.rng.chance(0.4);
      this.hot.emit({
        x: pos.x + this.rng.range(-0.3, 0.3), y: pos.y + this.rng.range(-0.2, 0.5), z: pos.z + this.rng.range(-0.3, 0.3),
        vx: x * sp, vy: this.rng.range(0.2, 1.4), vz: z * sp,
        life: l, maxLife: l, size: this.rng.range(0.3, hot ? 0.72 : 0.5), grow: 1.7,
        r: hot ? 2.1 : 1.7, g: hot ? 1.05 : 0.42, b: hot ? 0.36 : 0.1, alpha: 0.95, gravity: -0.9, drag: 1.0,
      });
    }
  }

  /** Crescent sword trail. `dir` alternates the sweep direction (1 or -1). */
  spawnSlash(pos: THREE.Vector3, yaw: number, opts: { range?: number; heavy?: boolean; dir?: number; color?: string; tilt?: number } = {}) {
    const { range = 3.4, heavy = false, dir = 1, color = heavy ? '#89fff0' : '#c9fff3', tilt = -0.2 } = opts;
    const group = new THREE.Group();
    const mats: THREE.ShaderMaterial[] = [];
    const layers = heavy ? 2 : 1;
    for (let l = 0; l < layers; l++) {
      const mat = new THREE.ShaderMaterial({
        uniforms: { uColor: { value: new THREE.Color(color) }, uOpacity: { value: 0.9 } },
        vertexShader: SLASH_VERT, fragmentShader: SLASH_FRAG,
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(this.slashGeo, mat);
      mesh.scale.setScalar(l === 0 ? 1 : 0.72);
      mesh.rotation.x = l === 0 ? -0.08 : 0.1;
      mesh.position.y = l === 0 ? 0 : 0.12;
      mesh.renderOrder = 9;
      group.add(mesh); mats.push(mat);
    }
    group.position.set(pos.x, pos.y, pos.z);
    group.rotation.y = yaw + dir * 0.55;
    group.rotation.x = tilt;
    group.scale.setScalar(range * 0.82);
    this.scene.add(group);
    this.slashes.push({ group, mats, t: 0, life: heavy ? 0.42 : 0.27, range, sweep: dir * -1.5, yaw: yaw + dir * 0.55, tilt });
    // a few loose motes peel off the leading edge so the arc feels like a swung blade, not a flat decal
    const tint = new THREE.Color(color);
    for (let i = 0; i < (heavy ? 12 : 6); i++) {
      const a = yaw + dir * (this.rng.range(-0.75, 0.95));
      const rr = range * this.rng.range(0.62, 0.96);
      const l = this.rng.range(0.18, 0.36);
      const m = this.rng.range(1.4, 2.4);
      this.hot.emit({
        x: pos.x + Math.sin(a) * rr, y: pos.y + this.rng.range(-0.15, 0.32), z: pos.z + Math.cos(a) * rr,
        vx: Math.cos(a) * this.rng.range(0.8, 2.6) * dir, vy: this.rng.range(0.2, 1.6), vz: -Math.sin(a) * this.rng.range(0.8, 2.6) * dir,
        life: l, maxLife: l, size: this.rng.range(0.045, 0.12), grow: 0.45, r: tint.r * m, g: tint.g * m, b: tint.b * m,
        alpha: 0.9, gravity: 1.6, drag: 1.4,
      });
    }
  }

  spawnShockwave(pos: THREE.Vector3, toRadius: number, color = '#ff9145', life = 0.55, from = 0.6, thickness = 0.16) {
    const geo = new THREE.RingGeometry(1 - thickness, 1, 72, 1);
    const mat = new THREE.MeshBasicMaterial({
      color, transparent: true, opacity: 0.86, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.copy(pos); mesh.position.y += 0.12;
    mesh.scale.setScalar(from);
    mesh.renderOrder = 6;
    this.scene.add(mesh);
    // a wider, softer halo behind the crisp ring gives the wave more air and scale
    const haloGeo = new THREE.RingGeometry(0.38, 1, 72, 1);
    const haloMat = new THREE.MeshBasicMaterial({
      color, transparent: true, opacity: 0.24, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    });
    const halo = new THREE.Mesh(haloGeo, haloMat);
    halo.rotation.x = -Math.PI / 2;
    halo.position.copy(mesh.position); halo.position.y -= 0.012;
    halo.scale.setScalar(from * 1.02);
    halo.renderOrder = 5;
    this.scene.add(halo);
    this.waves.push({ mesh, mat, halo, haloMat, t: 0, life, from, to: toRadius, baseOpacity: 0.86 });
  }

  /** A crescent sword-wave that flies forward, used by a fully charged heavy cleave. */
  spawnTravelingSlash(pos: THREE.Vector3, yaw: number, range = 13.5, speed = 30, color = '#8ffff0') {
    const group = new THREE.Group();
    const mats: THREE.ShaderMaterial[] = [];
    const layerColors = [color, '#ffe2a1', '#fff4d6'];
    for (let l = 0; l < 3; l++) {
      const mat = new THREE.ShaderMaterial({
        uniforms: { uColor: { value: new THREE.Color(layerColors[l]) }, uOpacity: { value: 0.92 } },
        vertexShader: SLASH_VERT, fragmentShader: SLASH_FRAG,
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(this.slashGeo, mat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.scale.setScalar(l === 0 ? 1 : l === 1 ? 0.72 : 0.46);
      mesh.position.y = l === 0 ? 0 : l === 1 ? 0.32 : 0.55;
      mesh.renderOrder = 9;
      group.add(mesh); mats.push(mat);
    }
    group.position.set(pos.x, pos.y + 0.75, pos.z);
    group.rotation.y = yaw;
    group.scale.set(2.3, 2.8, 2.3);
    this.scene.add(group);
    this.travels.push({ group, mats, t: 0, life: range / speed, speed, dirX: Math.sin(yaw), dirZ: Math.cos(yaw) });
  }

  // ---- ground telegraphs ------------------------------------------------
  spawnTelegraph(opts: TelegraphOptions): TelegraphHandle {
    const color = opts.color ?? 0xff6b2d;
    const uniforms = {
      uColor: { value: new THREE.Color(color) },
      uProgress: { value: 0 },
      uTime: { value: 0 },
      uOpacity: { value: 0.9 },
    };
    let mesh: THREE.Mesh;
    if (opts.shape === 'circle') {
      const mat = new THREE.ShaderMaterial({
        uniforms, vertexShader: TELE_VERT, fragmentShader: TELE_FRAG,
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      });
      mesh = new THREE.Mesh(this.circleGeo, mat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.set(opts.x, opts.y + 0.085, opts.z);
      mesh.scale.set(opts.radius ?? 4.5, 1, opts.radius ?? 4.5);
    } else {
      const mat = new THREE.ShaderMaterial({
        uniforms, vertexShader: TELE_VERT, fragmentShader: TELE_FRAG,
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      });
      mat.defines = { CONE_MODE: 1 };
      mesh = new THREE.Mesh(this.sectorGeos.sector ?? (this.sectorGeos.sector = makeSectorGeometry(30)), mat);
      mesh.position.set(opts.x, opts.y + 0.09, opts.z);
      mesh.rotation.y = opts.yaw ?? 0;
      mesh.scale.set(opts.length ?? 10, 1, opts.length ?? 10);
      mesh.userData.halfAngle = opts.halfAngle ?? 0.35;
      // sector geometry opens ±1 rad; scale angular width by a shear in the shader is complex,
      // so narrow cones simply use a geometry rebuilt for the requested half-angle.
      if (opts.halfAngle !== undefined) {
        const key = opts.halfAngle.toFixed(3);
        if (!this.sectorGeos[key]) this.sectorGeos[key] = makeSectorGeometryNarrow(opts.halfAngle);
        (mesh as THREE.Mesh).geometry = this.sectorGeos[key];
      }
    }
    mesh.renderOrder = 4;
    mesh.frustumCulled = false;
    this.scene.add(mesh);
    const handle: TelegraphHandle = {
      mesh,
      setProgress: (p: number) => { uniforms.uProgress.value = clamp01(p); },
      remove: () => {
        this.scene.remove(mesh);
        (mesh.material as THREE.Material).dispose();
        this.teleHandles.delete(handle);
      },
    };
    this.teleHandles.add(handle);
    return handle;
  }

  update(dt: number, time: number, camera: THREE.Camera, playerPos: THREE.Vector3) {
    for (const h of this.teleHandles) {
      const u = (h.mesh.material as THREE.ShaderMaterial).uniforms;
      u.uTime.value = time;
    }
    // slashes
    for (let i = this.slashes.length - 1; i >= 0; i--) {
      const s = this.slashes[i];
      s.t += dt;
      const u = clamp01(s.t / s.life);
      const scale = s.range * (0.82 + easeOutCubic(u) * 0.36);
      s.group.scale.setScalar(scale);
      s.group.rotation.y = s.yaw + s.sweep * easeOutCubic(u);
      const op = Math.pow(1 - u, 1.35);
      for (let l = 0; l < s.mats.length; l++) s.mats[l].uniforms.uOpacity.value = op * (l === 0 ? 0.92 : 0.55);
      if (u >= 1) {
        this.scene.remove(s.group);
        for (const m of s.mats) m.dispose();
        this.slashes.splice(i, 1);
      }
    }
    // shockwaves
    for (let i = this.waves.length - 1; i >= 0; i--) {
      const w = this.waves[i];
      w.t += dt;
      const u = clamp01(w.t / w.life);
      const r = lerp(w.from, w.to, easeOutCubic(u));
      w.mesh.scale.set(r, r, 1);
      w.mat.opacity = w.baseOpacity * Math.pow(1 - u, 1.6);
      w.halo.scale.set(r * 1.08, r * 1.08, 1);
      w.haloMat.opacity = 0.24 * Math.pow(1 - u, 1.25);
      if (u >= 1) {
        this.scene.remove(w.mesh); w.mesh.geometry.dispose(); w.mat.dispose();
        this.scene.remove(w.halo); w.halo.geometry.dispose(); w.haloMat.dispose();
        this.waves.splice(i, 1);
      }
    }
    // flying sword waves
    for (let i = this.travels.length - 1; i >= 0; i--) {
      const w = this.travels[i];
      w.t += dt;
      const u = clamp01(w.t / w.life);
      w.group.position.x += w.dirX * w.speed * dt;
      w.group.position.z += w.dirZ * w.speed * dt;
      const op = (1 - Math.pow(u, 2.5)) * 0.96;
      const layerWeight = [0.98, 0.56, 0.3];
      for (let l = 0; l < w.mats.length; l++) w.mats[l].uniforms.uOpacity.value = op * (layerWeight[l] ?? 0.3);
      w.group.scale.set(2.3 + u * 0.3, 2.8 + u * 0.2, 2.3 + u * 0.3);
      // trailing motes along the flying crescent
      const baseCol = this.rng.chance(0.55) ? [1.1, 2.1, 1.9] : [2.2, 1.65, 0.85];
      for (let q = 0; q < 2; q++) {
        const l = this.rng.range(0.2, 0.42);
        this.hot.emit({
          x: w.group.position.x - w.dirX * this.rng.range(0.2, 2.8) + this.rng.range(-1.1, 1.1),
          y: w.group.position.y + this.rng.range(0.25, 2.35),
          z: w.group.position.z - w.dirZ * this.rng.range(0.2, 2.8) + this.rng.range(-0.8, 0.8),
          vx: -w.dirX * this.rng.range(0.6, 2.0) + this.rng.range(-0.5, 0.5), vy: this.rng.range(0.1, 0.9), vz: -w.dirZ * this.rng.range(0.6, 2.0) + this.rng.range(-0.5, 0.5),
          life: l, maxLife: l, size: this.rng.range(0.05, 0.15), grow: 0.45,
          r: baseCol[0] * (0.5 + 0.45 * u), g: baseCol[1] * (0.5 + 0.45 * u), b: baseCol[2] * (0.5 + 0.45 * u),
          alpha: 0.85, gravity: 0.6, drag: 0.8,
        });
      }
      if (u >= 1) {
        this.scene.remove(w.group);
        for (const m of w.mats) m.dispose();
        this.travels.splice(i, 1);
      }
    }
    this.hot.update(dt);
    this.soft.update(dt);
    this.streak.update(dt);
  }

  updateAmbient(dt: number, time: number, world: World, playerPos: THREE.Vector3, allowAmbient: boolean) {
    this.worldRef = world;
    if (!allowAmbient) return;
    // drifting golden motes around the hunter
    this.ambientClock += dt;
    if (this.ambientClock > 0.16) {
      this.ambientClock = 0;
      const a = this.rng.range(0, TAU), r = this.rng.range(3, 15);
      const x = playerPos.x + Math.cos(a) * r, z = playerPos.z + Math.sin(a) * r;
      const y = playerPos.y + this.rng.range(0.8, 4.5);
      const l = this.rng.range(2.2, 4.0);
      const warm = this.rng.chance(0.55);
      this.hot.emit({
        x, y, z, vx: this.rng.range(-0.25, 0.25), vy: this.rng.range(0.05, 0.3), vz: this.rng.range(-0.25, 0.25),
        life: l, maxLife: l, size: this.rng.range(0.035, 0.08), grow: 0.7,
        r: warm ? 1.5 : 0.72, g: warm ? 1.05 : 1.25, b: warm ? 0.52 : 1.0,
        alpha: this.rng.range(0.25, 0.6), gravity: -0.02, drag: 0.2,
      });
    }
    // campfire smoke whenever the player is in the camp area
    const cf = world.campfire;
    if (cf) {
      const d = Math.hypot(playerPos.x - cf.pos.x, playerPos.z - cf.pos.z);
      if (d < 55) {
        this.smokeClock += dt;
        if (this.smokeClock > 0.16) {
          this.smokeClock = 0;
          this.smoke(new THREE.Vector3(cf.pos.x, cf.pos.y + 1.3, cf.pos.z), '#786f6c', 1);
          for (let k = 0; k < 2; k++) {
            const l = this.rng.range(0.7, 1.5);
            this.hot.emit({
              x: cf.pos.x + this.rng.range(-0.28, 0.28), y: cf.pos.y + this.rng.range(0.85, 1.3), z: cf.pos.z + this.rng.range(-0.28, 0.28),
              vx: this.rng.range(-0.45, 0.55), vy: this.rng.range(0.9, 2.1), vz: this.rng.range(-0.35, 0.4),
              life: l, maxLife: l, size: this.rng.range(0.035, 0.085), grow: 0.45, r: 2.4, g: 1.15, b: 0.38,
              alpha: 0.9, gravity: -0.25, drag: 0.3,
            });
          }
        }
      }
    }
    // maple leaves in the red valley
    const da = Math.hypot(playerPos.x - world.arena.x, playerPos.z - world.arena.z);
    if (da < 64) {
      this.leafClock += dt;
      if (this.leafClock > 0.11) {
        this.leafClock = 0;
        const a = this.rng.range(0, TAU), r = this.rng.range(4, 17);
        const c = this.rng.pick(['#a94b25', '#c36a33', '#d99048', '#89361f']);
        const col = new THREE.Color(c);
        const l = this.rng.range(3.2, 5.5);
        this.soft.emit({
          x: playerPos.x + Math.cos(a) * r, y: playerPos.y + this.rng.range(4, 8), z: playerPos.z + Math.sin(a) * r,
          vx: this.rng.range(-0.6, 0.3), vy: this.rng.range(-0.65, -0.35), vz: this.rng.range(0.2, 0.8),
          life: l, maxLife: l, size: this.rng.range(0.13, 0.26), grow: 1.0,
          r: col.r * 1.15, g: col.g * 1.15, b: col.b * 1.15, alpha: 0.85, gravity: 0.05, drag: 0.1,
        });
      }
    }
  }
}

/** Sector mesh with a custom half-angle. Attributes match the telegraph shader: rad 0..1, side -1..1. */
function makeSectorGeometryNarrow(halfAngle: number, segs = 20): THREE.BufferGeometry {
  const pos: number[] = [0, 0, 0], rad: number[] = [0], side: number[] = [0], idx: number[] = [];
  for (let i = 0; i <= segs; i++) {
    const a = (i / segs - 0.5) * 2;
    const theta = a * halfAngle;
    pos.push(Math.sin(theta) * 1.0, 0, Math.cos(theta) * 1.0);
    rad.push(1); side.push(a);
  }
  for (let i = 1; i <= segs; i++) idx.push(0, i, i + 1);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('aRad', new THREE.Float32BufferAttribute(rad, 1));
  g.setAttribute('aSide', new THREE.Float32BufferAttribute(side, 1));
  g.setIndex(idx);
  return g;
}
