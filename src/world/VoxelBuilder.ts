import * as THREE from 'three';
import { BLOCKS, makeBlockGeometry } from './TextureAtlas';

export type BlockMaterialSet = {
  atlas: THREE.MeshStandardMaterial;
  cyan: THREE.MeshStandardMaterial;
  ember: THREE.MeshStandardMaterial;
  lantern: THREE.MeshStandardMaterial;
  pale: THREE.MeshStandardMaterial;
  cyanCrystal: THREE.MeshStandardMaterial;
  emberCrystal: THREE.MeshStandardMaterial;
};

interface Bucket {
  defKey: string;
  matrices: THREE.Matrix4[];
  colors: THREE.Color[];
}

const _pos = new THREE.Vector3();
const _scale = new THREE.Vector3();
const _quat = new THREE.Quaternion();
const _euler = new THREE.Euler();
const _mat = new THREE.Matrix4();

/**
 * Collects thousands of boxes and turns them into a small number of InstancedMeshes
 * grouped by chunk + block type. One builder is used for terrain, a second for
 * trees/structures, keeping culling effective without hundreds of draw calls.
 */
export class VoxelBuilder {
  private buckets = new Map<string, Bucket>();
  private geoCache = new Map<string, THREE.BoxGeometry>();
  private white = new THREE.Color(1, 1, 1);

  add(
    defKey: string,
    x: number, y: number, z: number,
    sx: number, sy: number, sz: number,
    rotX = 0, rotY = 0, rotZ = 0,
    color?: THREE.ColorRepresentation,
    chunk = 'main',
  ) {
    if (!BLOCKS[defKey]) throw new Error(`Unknown block: ${defKey}`);
    const key = `${chunk}|${defKey}`;
    let bucket = this.buckets.get(key);
    if (!bucket) {
      bucket = { defKey, matrices: [], colors: [] };
      this.buckets.set(key, bucket);
    }
    _pos.set(x, y, z);
    _euler.set(rotX, rotY, rotZ, 'YXZ');
    _quat.setFromEuler(_euler);
    _scale.set(sx, sy, sz);
    _mat.compose(_pos, _quat, _scale);
    bucket.matrices.push(_mat.clone());
    bucket.colors.push(color === undefined ? this.white : new THREE.Color(color));
  }

  /** Convenience for adding a box using a bottom-centre anchor (y is the bottom). */
  addBottom(
    defKey: string, x: number, bottomY: number, z: number,
    sx: number, sy: number, sz: number,
    rotX = 0, rotY = 0, rotZ = 0, color?: THREE.ColorRepresentation, chunk = 'main',
  ) {
    this.add(defKey, x, bottomY + sy / 2, z, sx, sy, sz, rotX, rotY, rotZ, color, chunk);
  }

  private geometry(defKey: string) {
    let geo = this.geoCache.get(defKey);
    if (!geo) {
      const d = BLOCKS[defKey];
      geo = makeBlockGeometry(d.top, d.side, d.bottom);
      this.geoCache.set(defKey, geo);
    }
    return geo;
  }

  build(parent: THREE.Object3D, materials: BlockMaterialSet): { instances: number; meshes: number } {
    let instances = 0, meshes = 0;
    for (const [, bucket] of this.buckets) {
      const def = BLOCKS[bucket.defKey];
      const count = bucket.matrices.length;
      if (count === 0) continue;
      const material = materials[def.material] || materials.atlas;
      const mesh = new THREE.InstancedMesh(this.geometry(bucket.defKey), material, count);
      mesh.name = `vx-${bucket.defKey}`;
      for (let i = 0; i < count; i++) {
        mesh.setMatrixAt(i, bucket.matrices[i]);
        mesh.setColorAt(i, bucket.colors[i]);
      }
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      mesh.castShadow = def.material === 'atlas' && def.shadow !== false;
      mesh.receiveShadow = def.material === 'atlas';
      mesh.matrixAutoUpdate = false;
      mesh.computeBoundingSphere();
      parent.add(mesh);
      instances += count;
      meshes++;
    }
    return { instances, meshes };
  }
}

export function createBlockMaterials(atlasTex: THREE.Texture): BlockMaterialSet {
  const atlas = new THREE.MeshStandardMaterial({
    map: atlasTex,
    roughness: 0.94,
    metalness: 0.015,
  });
  atlas.name = 'block-atlas';
  const glow = (color: number, emissive: number, intensity: number) =>
    new THREE.MeshStandardMaterial({
      color,
      emissive,
      emissiveIntensity: intensity,
      roughness: 0.34,
      metalness: 0.12,
    });
  return {
    atlas,
    cyan: glow(0x8fffe4, 0x58ffe0, 2.7),
    ember: glow(0xff8a3a, 0xff5514, 3.4),
    lantern: glow(0xffd894, 0xffa54b, 2.8),
    pale: glow(0xf1ead6, 0x9e9b83, 0.28),
    cyanCrystal: glow(0x9bf5e2, 0x3dd7c1, 1.15),
    emberCrystal: glow(0xffa255, 0xff6020, 1.1),
  };
}
