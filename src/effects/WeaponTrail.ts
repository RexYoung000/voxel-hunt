import * as THREE from 'three';
import { clamp01 } from '../core/Utils';

interface TrailSample {
  tip: THREE.Vector3;
  base: THREE.Vector3;
  t: number;
}

const TRAIL_VERT = `
  attribute float aAlpha;
  varying vec2 vUv;
  varying float vAlpha;
  void main() {
    vUv = uv;
    vAlpha = aAlpha;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`;

const TRAIL_FRAG = `
  precision highp float;
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uTime;
  varying vec2 vUv;
  varying float vAlpha;
  void main() {
    float along = clamp(vUv.x, 0.0, 1.0);
    float side = smoothstep(0.38, 1.0, vUv.y);
    float sheen = smoothstep(0.86, 0.985, vUv.y);
    float streak = 0.78 + 0.22 * sin(along * 118.0 + vUv.y * 17.0 + uTime * 9.0);
    float a = vAlpha * side * (0.36 + 0.64 * streak) * (0.52 + 0.48 * sheen) * uOpacity;
    vec3 col = mix(uColor, vec3(1.0, 0.97, 0.9) * 1.35, sheen * 0.36);
    gl_FragColor = vec4(col * (0.9 + side * 0.85 + sheen * 0.95), a);
  }`;

/**
 * A camera-facing ribbon sampled from the sword's edge while a swing is active.
 * Unlike a decal arc, this follows the actual animated weapon through 3D space,
 * accelerating with the blade and fading behind it.
 */
export class WeaponTrail {
  private scene: THREE.Scene;
  private mesh: THREE.Mesh;
  private geo: THREE.BufferGeometry;
  private mat: THREE.ShaderMaterial;
  private pos: Float32Array;
  private uv: Float32Array;
  private alpha: Float32Array;
  private samples: TrailSample[] = [];
  private max = 30;
  private color = new THREE.Color('#9ffff2');
  private intensity = 1;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.pos = new Float32Array(this.max * 2 * 3);
    this.uv = new Float32Array(this.max * 2 * 2);
    this.alpha = new Float32Array(this.max * 2);
    const indices: number[] = [];
    for (let i = 0; i < this.max - 1; i++) {
      const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
      indices.push(a, c, b, b, c, d);
    }
    this.geo = new THREE.BufferGeometry();
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('uv', new THREE.BufferAttribute(this.uv, 2).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('aAlpha', new THREE.BufferAttribute(this.alpha, 1).setUsage(THREE.DynamicDrawUsage));
    this.geo.setIndex(indices);
    this.geo.setDrawRange(0, 0);
    this.mat = new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: this.color },
        uOpacity: { value: 1 },
        uTime: { value: 0 },
      },
      vertexShader: TRAIL_VERT, fragmentShader: TRAIL_FRAG,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    });
    this.mesh = new THREE.Mesh(this.geo, this.mat);
    this.mesh.name = 'weapon-trail';
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 10;
    scene.add(this.mesh);
  }

  push(tip: THREE.Vector3, base: THREE.Vector3, time: number) {
    this.samples.push({ tip: tip.clone(), base: base.clone(), t: time });
    if (this.samples.length > this.max) this.samples.shift();
  }

  clear() {
    this.samples.length = 0;
    this.geo.setDrawRange(0, 0);
  }

  /** Remove samples older than `life`, rebuild the ribbon strip and fade its tail. */
  update(time: number, life: number, color: THREE.Color, intensity = 1) {
    while (this.samples.length && time - this.samples[0].t > life) this.samples.shift();
    this.color.copy(color);
    this.intensity = intensity;
    this.mat.uniforms.uTime.value = time;
    this.mat.uniforms.uOpacity.value = intensity;
    const n = this.samples.length;
    if (n < 2) { this.geo.setDrawRange(0, 0); return; }
    for (let i = 0; i < n; i++) {
      const s = this.samples[i];
      const age = clamp01((time - s.t) / life);
      const fade = Math.pow(1 - age, 1.15) * Math.min(1, 0.35 + age * 7);
      // newest samples sit at the end of the strip; uv.x grows toward the blade
      const u = 1 - age;
      const a = i * 2;
      this.pos[a * 3] = s.base.x; this.pos[a * 3 + 1] = s.base.y; this.pos[a * 3 + 2] = s.base.z;
      this.pos[(a + 1) * 3] = s.tip.x; this.pos[(a + 1) * 3 + 1] = s.tip.y; this.pos[(a + 1) * 3 + 2] = s.tip.z;
      this.uv[a * 2] = u; this.uv[a * 2 + 1] = 0;
      this.uv[(a + 1) * 2] = u; this.uv[(a + 1) * 2 + 1] = 1;
      this.alpha[a] = fade;
      this.alpha[a + 1] = fade;
    }
    this.geo.setDrawRange(0, (n - 1) * 6);
    (this.geo.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
    (this.geo.getAttribute('uv') as THREE.BufferAttribute).needsUpdate = true;
    (this.geo.getAttribute('aAlpha') as THREE.BufferAttribute).needsUpdate = true;
  }
}
