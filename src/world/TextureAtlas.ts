import * as THREE from 'three';
import { RNG } from '../core/Utils';

/** Tile indices inside the 8 × 8 procedural texture atlas. */
export const TILE = {
  GRASS_TOP: 0, GRASS_SIDE: 1, DIRT: 2, STONE: 3, SNOW: 4, SNOW_SIDE: 5,
  AUTUMN_TOP: 6, AUTUMN_SIDE: 7, SAND: 8, GRAVEL: 9, PATH: 10, MUD: 11,
  ARENA: 12, MOSS: 13, BASALT: 14, RIVERBED: 15,
  LOG_SIDE: 16, LOG_TOP: 17, LEAF_GREEN: 18, LEAF_RED: 19, LEAF_GOLD: 20,
  LEAF_PINE: 21, LEAF_PINE_SNOW: 22, PLANKS: 23, BRICK: 24, BLANK: 25,
  CLOTH: 26, ROOF: 27, BONE: 28, BARK_ANCIENT: 29, LEAF_ANCIENT: 30, RUNE: 31,
  GRASS_BLADE: 32, REED: 33, FLOWER_GOLD: 34, FLOWER_CYAN: 35, FLOWER_RED: 36,
  VINE: 37, EMBER_BASALT: 38, BANNER: 39, GOLD: 40, STONE_DARK: 41, LEAF_AUTUMN_DARK: 42,
} as const;

export interface BlockDef {
  top: number;
  side: number;
  bottom: number;
  material: 'atlas' | 'cyan' | 'ember' | 'lantern' | 'pale' | 'cyanCrystal' | 'emberCrystal';
  tint?: number;
  shadow?: boolean;
}

const atlasDef = (top: number, side: number, bottom: number, tint?: number): BlockDef =>
  ({ top, side, bottom, material: 'atlas', tint });

export const BLOCKS: Record<string, BlockDef> = {
  grass: atlasDef(TILE.GRASS_TOP, TILE.GRASS_SIDE, TILE.DIRT),
  dirt: atlasDef(TILE.DIRT, TILE.DIRT, TILE.DIRT),
  stone: atlasDef(TILE.STONE, TILE.STONE, TILE.STONE),
  stone_dark: atlasDef(TILE.STONE_DARK, TILE.STONE_DARK, TILE.STONE_DARK),
  snow: atlasDef(TILE.SNOW, TILE.SNOW_SIDE, TILE.STONE),
  sand: atlasDef(TILE.SAND, TILE.SAND, TILE.SAND),
  path: atlasDef(TILE.PATH, TILE.DIRT, TILE.DIRT),
  gravel: atlasDef(TILE.GRAVEL, TILE.GRAVEL, TILE.GRAVEL),
  mud: atlasDef(TILE.MUD, TILE.MUD, TILE.MUD),
  riverbed: atlasDef(TILE.RIVERBED, TILE.RIVERBED, TILE.RIVERBED),
  autumn: atlasDef(TILE.AUTUMN_TOP, TILE.AUTUMN_SIDE, TILE.DIRT),
  arena: atlasDef(TILE.ARENA, TILE.BRICK, TILE.STONE),
  brick: atlasDef(TILE.BRICK, TILE.BRICK, TILE.BRICK),
  moss: atlasDef(TILE.MOSS, TILE.STONE, TILE.STONE),
  basalt: atlasDef(TILE.BASALT, TILE.BASALT, TILE.BASALT),
  ember: atlasDef(TILE.EMBER_BASALT, TILE.BASALT, TILE.BASALT),
  rune: atlasDef(TILE.RUNE, TILE.BRICK, TILE.STONE),
  log: atlasDef(TILE.LOG_TOP, TILE.LOG_SIDE, TILE.LOG_TOP),
  ancient_log: atlasDef(TILE.LOG_TOP, TILE.BARK_ANCIENT, TILE.LOG_TOP),
  leaf_green: atlasDef(TILE.LEAF_GREEN, TILE.LEAF_GREEN, TILE.LEAF_GREEN),
  leaf_red: atlasDef(TILE.LEAF_RED, TILE.LEAF_RED, TILE.LEAF_RED),
  leaf_gold: atlasDef(TILE.LEAF_GOLD, TILE.LEAF_GOLD, TILE.LEAF_GOLD),
  leaf_dark_red: atlasDef(TILE.LEAF_AUTUMN_DARK, TILE.LEAF_AUTUMN_DARK, TILE.LEAF_AUTUMN_DARK),
  pine: atlasDef(TILE.LEAF_PINE, TILE.LEAF_PINE, TILE.LEAF_PINE),
  pine_snow: atlasDef(TILE.LEAF_PINE_SNOW, TILE.LEAF_PINE_SNOW, TILE.LEAF_PINE_SNOW),
  ancient_leaf: atlasDef(TILE.LEAF_ANCIENT, TILE.LEAF_ANCIENT, TILE.LEAF_ANCIENT),
  planks: atlasDef(TILE.PLANKS, TILE.PLANKS, TILE.PLANKS),
  cloth: atlasDef(TILE.CLOTH, TILE.CLOTH, TILE.CLOTH),
  roof: atlasDef(TILE.ROOF, TILE.ROOF, TILE.ROOF),
  banner: atlasDef(TILE.BANNER, TILE.BANNER, TILE.BANNER),
  bone: atlasDef(TILE.BONE, TILE.BONE, TILE.BONE),
  gold: atlasDef(TILE.GOLD, TILE.GOLD, TILE.GOLD),
  cyan_crystal: { top: 0, side: 0, bottom: 0, material: 'cyanCrystal', shadow: false },
  ember_crystal: { top: 0, side: 0, bottom: 0, material: 'emberCrystal', shadow: false },
  lantern: { top: 0, side: 0, bottom: 0, material: 'lantern', shadow: false },
};

// ---------------------------------------------------------------------------
// Tiny pixel canvas
// ---------------------------------------------------------------------------
class Px {
  d: Uint8ClampedArray;
  rng: RNG;
  constructor(seed: number | string) {
    this.d = new Uint8ClampedArray(16 * 16 * 4);
    this.rng = new RNG(seed);
  }
  set(x: number, y: number, c: number[] | string, jitter = 0, a = 255) {
    if (x < 0 || y < 0 || x >= 16 || y >= 16) return;
    const rgb = typeof c === 'string' ? hexToRgb(c) : c;
    const j = jitter ? Math.round(this.rng.range(-jitter, jitter)) : 0;
    const i = (y * 16 + x) * 4;
    this.d[i] = Math.max(0, Math.min(255, rgb[0] + j));
    this.d[i + 1] = Math.max(0, Math.min(255, rgb[1] + j));
    this.d[i + 2] = Math.max(0, Math.min(255, rgb[2] + j));
    this.d[i + 3] = a;
  }
  fill(palette: Array<number[] | string>, weights?: number[], jitter = 5) {
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
      let c: number[] | string;
      if (weights) {
        let r = this.rng.next(); let k = 0;
        while (k < palette.length - 1 && r > weights[k]) { r -= weights[k]; k++; }
        c = palette[k];
      } else c = this.rng.pick(palette);
      this.set(x, y, c, jitter);
    }
  }
  rect(x: number, y: number, w: number, h: number, c: number[] | string, jitter = 4, a = 255) {
    for (let yy = y; yy < y + h; yy++) for (let xx = x; xx < x + w; xx++) this.set(xx, yy, c, jitter, a);
  }
  speckle(c: number[] | string, n: number, jitter = 6) {
    for (let i = 0; i < n; i++) this.set(this.rng.int(0, 15), this.rng.int(0, 15), c, jitter);
  }
  clear() { this.d.fill(0); }
}

const pal = {
  grass: ['#628f3e', '#6f9d46', '#558236', '#7ba34d', '#4c7734'],
  dirt: ['#6e4c34', '#7c583b', '#60432f', '#8a6544', '#54392a'],
  stone: ['#7a807d', '#878d89', '#6d7472', '#929894', '#5d6564'],
  snow: ['#eef3f0', '#dce7e6', '#cbdadb', '#f7faf5'],
  autumn: ['#a95a2b', '#bf6d30', '#914524', '#cf8640', '#7d3a24'],
  sand: ['#ccb67e', '#dcc58d', '#bba36e', '#a78f60'],
  gravel: ['#8b8c83', '#777e77', '#9c9788', '#666d69', '#b1a891'],
  path: ['#89765a', '#9a8665', '#786a55', '#a48d68', '#665b4b'],
  mud: ['#4d3b2c', '#5c4633', '#3e3027', '#6a523b'],
  riverbed: ['#506c65', '#5d7c70', '#435f5b', '#6b8677', '#3b5552'],
  arena: ['#5f6361', '#6f716b', '#525a59', '#7e7c70', '#474f52'],
  brick: ['#777d7a', '#888b82', '#626b6b', '#95968a'],
  basalt: ['#2b2e35', '#353942', '#20242b', '#41444d'],
  ember: ['#2d2a2f', '#393238', '#221f26'],
  bark: ['#5b3d29', '#6e4b31', '#493120', '#80603e', '#3f2b1d'],
  planks: ['#96714b', '#a47d53', '#84613f', '#b18a5d', '#755538'],
  cloth: ['#8a2f25', '#9e3a2c', '#74251f', '#b24b35'],
  roof: ['#7a2923', '#92392c', '#64211f', '#a74b36'],
  arenaDark: ['#4a5156', '#565d61', '#3e464c', '#636867'],
  gold: ['#c49a52', '#dbb56b', '#a47d3d', '#f0cf83'],
  bone: ['#cbc2a8', '#dfd7bc', '#b1a78d', '#eee6cf'],
};

function hexToRgb(hex: string): number[] {
  const h = hex.replace('#', '');
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

function organic(p: Px, palette: (number[] | string)[], weights?: number[], jitter = 5) {
  p.fill(palette, weights, jitter);
}

// --- tile recipes ----------------------------------------------------------
type TileFn = (p: Px) => void;
const recipes: Record<number, TileFn> = {};

recipes[TILE.GRASS_TOP] = (p) => {
  p.fill(pal.grass, [0.3, 0.25, 0.2, 0.15, 0.1], 5);
  p.speckle('#87ad56', 18, 5);
  p.speckle('#3d692d', 15, 4);
};

recipes[TILE.GRASS_SIDE] = (p) => {
  p.fill(pal.dirt, [0.35, 0.25, 0.2, 0.12, 0.08], 5);
  const cols = [3, 4, 2, 4, 3, 4, 2, 3, 4, 3, 5, 3, 4, 2, 4, 3];
  for (let x = 0; x < 16; x++) {
    for (let y = 0; y < cols[x]; y++) p.set(x, y, p.rng.pick(pal.grass), 5);
  }
  p.speckle('#8a6544', 12, 5);
};

recipes[TILE.DIRT] = (p) => {
  p.fill(pal.dirt, [0.35, 0.25, 0.2, 0.12, 0.08], 5);
  p.speckle('#92704e', 14, 5);
  p.speckle('#4f3627', 12, 4);
};

recipes[TILE.STONE] = (p) => {
  p.fill(pal.stone, [0.3, 0.25, 0.2, 0.15, 0.1], 4);
  // crack lines
  for (let x = 2; x < 8; x++) p.set(x, 4 + Math.floor(Math.sin(x * 1.4) * 1.5), '#4e5655', 4);
  for (let y = 5; y < 12; y++) p.set(8, y, '#565f5e', 4);
  p.speckle('#a3a8a1', 7, 4);
};

recipes[TILE.SNOW] = (p) => {
  p.fill(pal.snow, [0.45, 0.3, 0.15, 0.1], 3);
  p.speckle('#bfd2d8', 15, 3);
  p.speckle('#ffffff', 10, 0);
};

recipes[TILE.SNOW_SIDE] = (p) => {
  p.fill(pal.stone, [0.4, 0.25, 0.2, 0.15], 4);
  const cols = [4, 5, 3, 5, 4, 6, 3, 5, 4, 5, 3, 4, 6, 3, 5, 4];
  for (let x = 0; x < 16; x++) for (let y = 0; y < cols[x]; y++) p.set(x, y, p.rng.pick(pal.snow), 3);
};

recipes[TILE.AUTUMN_TOP] = (p) => {
  p.fill(pal.autumn, [0.3, 0.25, 0.2, 0.15, 0.1], 5);
  p.speckle('#dca052', 18, 6);
  p.speckle('#6d3424', 16, 5);
};

recipes[TILE.AUTUMN_SIDE] = (p) => {
  p.fill(pal.dirt, [0.25, 0.2, 0.2, 0.2, 0.15], 5);
  for (let x = 0; x < 16; x++) {
    const cols = 2 + Math.floor(p.rng.next() * 4);
    for (let y = 0; y < cols; y++) p.set(x, y, p.rng.pick(pal.autumn), 5);
  }
  p.speckle('#b98a50', 8, 4);
};

recipes[TILE.SAND] = (p) => {
  p.fill(pal.sand, [0.3, 0.25, 0.2, 0.1], 5);
  for (let y = 2; y < 16; y += 4) for (let x = 0; x < 16; x++) if ((x + y) % 5 !== 0) p.set(x, y, '#b9a26d', 3);
  p.speckle('#efdda8', 10, 2);
};

recipes[TILE.GRAVEL] = (p) => {
  p.fill(pal.gravel, [0.28, 0.24, 0.2, 0.15, 0.13], 7);
  for (let i = 0; i < 12; i++) p.rect(p.rng.int(0, 14), p.rng.int(0, 14), 2, 1, p.rng.pick(['#b9b3a0', '#6a716e', '#96978a']), 4);
};

recipes[TILE.PATH] = (p) => {
  p.fill(pal.path, [0.3, 0.25, 0.2, 0.15, 0.1], 5);
  p.speckle('#b7a37e', 12, 4);
  p.speckle('#5d5244', 12, 4);
  p.rect(2, 11, 3, 1, '#b4a27d', 5);
  p.rect(10, 3, 2, 2, '#a89673', 5);
};

recipes[TILE.MUD] = (p) => {
  p.fill(pal.mud, [0.35, 0.25, 0.2, 0.2], 4);
  for (let x = 1; x < 16; x += 5) p.rect(x, 5 + (x % 3), 3, 1, '#2e2720', 3);
  p.speckle('#7d6245', 8, 4);
};

recipes[TILE.ARENA] = (p) => {
  p.fill(pal.arena, [0.32, 0.25, 0.2, 0.15, 0.08], 4);
  p.rect(0, 0, 16, 1, '#3e4648', 4);
  p.rect(0, 0, 1, 16, '#3f484a', 4);
  p.rect(8, 1, 1, 15, '#464e4f', 4);
  p.rect(1, 8, 14, 1, '#474f50', 4);
  p.rect(3, 3, 3, 1, '#8b8879', 4);
  p.speckle('#7e8a74', 12, 5);
};

recipes[TILE.MOSS] = (p) => {
  p.fill(pal.stone, [0.35, 0.25, 0.2, 0.1, 0.1], 4);
  for (let i = 0; i < 70; i++) {
    const x = p.rng.int(0, 15), y = p.rng.int(0, 15);
    if ((x + y) > 12 || p.rng.chance(0.5)) p.set(x, y, p.rng.pick(['#597540', '#6e8a4d', '#486137', '#849a59']), 5);
  }
  p.rect(0, 0, 16, 1, '#68854a', 4);
};

recipes[TILE.BASALT] = (p) => {
  p.fill(pal.basalt, [0.3, 0.25, 0.2, 0.15, 0.1], 4);
  for (let x = 0; x < 16; x += 5) p.rect(x, 0, 1, 16, '#1d2027', 2);
  p.speckle('#565a65', 10, 4);
  p.speckle('#171a20', 10, 3);
};

recipes[TILE.EMBER_BASALT] = (p) => {
  p.fill(pal.ember, [0.35, 0.25, 0.25, 0.15], 4);
  let x = 3, y = 0;
  for (let i = 0; i < 18; i++) {
    p.set(x, y, i % 3 === 0 ? '#ffd07a' : '#ff6b22', 0, 255);
    if (p.rng.chance(0.5)) x += p.rng.sign(); else y++;
    x = Math.max(1, Math.min(14, x)); y = Math.min(15, y);
  }
  p.speckle('#ff9b3d', 5, 4);
  p.speckle('#5c5355', 10, 3);
};

recipes[TILE.RIVERBED] = (p) => {
  p.fill(pal.riverbed, [0.28, 0.24, 0.2, 0.16, 0.12], 5);
  for (let i = 0; i < 10; i++) p.rect(p.rng.int(0, 14), p.rng.int(0, 14), 2, 1, '#83948a', 4);
  for (let i = 0; i < 6; i++) p.rect(p.rng.int(0, 14), p.rng.int(0, 14), 2, 1, '#334d4a', 4);
};

recipes[TILE.LOG_SIDE] = (p) => {
  p.fill(pal.bark, [0.3, 0.25, 0.2, 0.15, 0.1], 5);
  for (const x of [2, 5, 9, 12, 14]) {
    for (let y = 0; y < 16; y++) if (p.rng.chance(0.75)) p.set(x, y, '#3e2b1e', 4);
  }
  p.set(6, 5, '#2e2017', 0); p.set(7, 5, '#2e2017', 0); p.set(6, 6, '#2e2017', 0);
};

recipes[TILE.LOG_TOP] = (p) => {
  p.fill(['#b08c60', '#c19c6d', '#9a7a52'], [0.4, 0.2, 0.4], 4);
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
    const d = Math.hypot(x - 7.5, y - 7.5);
    if (Math.floor(d) % 3 === 0 || d > 7) p.set(x, y, d > 7.4 ? '#5c3f2b' : '#8b6a47', 4);
  }
  p.rect(7, 7, 2, 2, '#6f5238', 3);
};

function leafRecipe(base: string[], gaps: string[], density = 0.08): TileFn {
  return (p) => {
    p.fill(base, undefined, 7);
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
      if (p.rng.chance(density)) p.set(x, y, p.rng.pick(gaps), 5);
      else if (p.rng.chance(0.08)) p.set(x, y, '#fff1b8', 12, 70);
    }
    p.speckle(gaps[0], 10, 5);
    p.speckle(base[0], 10, 8);
  };
}
recipes[TILE.LEAF_GREEN] = leafRecipe(['#356331', '#457a39', '#2a502c', '#588b43'], ['#1d3c24', '#23492b']);
recipes[TILE.LEAF_RED] = leafRecipe(['#8c2e20', '#ab3b25', '#d05a2c', '#b34524'], ['#5d231d', '#76251c']);
recipes[TILE.LEAF_GOLD] = leafRecipe(['#b37b27', '#d39b3e', '#e3b753', '#9a6522'], ['#75501d', '#8e5c20'], 0.1);
recipes[TILE.LEAF_AUTUMN_DARK] = leafRecipe(['#6b281f', '#842f22', '#a13d27', '#57231c'], ['#3e1b1a', '#51201b']);
recipes[TILE.LEAF_PINE] = leafRecipe(['#244b3a', '#2d5b45', '#1a3a31', '#3b6c50'], ['#112b28', '#183a32'], 0.1);
recipes[TILE.LEAF_PINE_SNOW] = (p) => {
  recipes[TILE.LEAF_PINE](p);
  for (let i = 0; i < 65; i++) {
    const x = p.rng.int(0, 15), y = p.rng.int(0, 15);
    if (p.rng.chance(0.55)) p.set(x, y, p.rng.pick(['#e9f0ec', '#d3e1e0', '#f7fbf6']), 3);
  }
};
recipes[TILE.LEAF_ANCIENT] = (p) => {
  p.fill(['#2f7665', '#398d75', '#256355', '#4ca088', '#72b7a0'], undefined, 6);
  p.speckle('#1c4a44', 22, 5);
  p.speckle('#9ad8c4', 8, 5);
};
recipes[TILE.BARK_ANCIENT] = (p) => {
  p.fill(['#4e463b', '#5e5545', '#403a33', '#716550'], [0.3, 0.25, 0.25, 0.2], 4);
  for (let x = 1; x < 16; x += 4) for (let y = 0; y < 16; y++) if (p.rng.chance(0.6)) p.set(x, y, '#38332c', 3);
  for (let i = 0; i < 4; i++) p.set(p.rng.int(3, 12), p.rng.int(2, 13), '#69d0b4', 0);
};

recipes[TILE.PLANKS] = (p) => {
  p.fill(pal.planks, [0.3, 0.25, 0.2, 0.15, 0.1], 5);
  for (let y = 0; y < 16; y += 4) {
    p.rect(0, y, 16, 1, '#5a412c', 4);
    const off = (y / 4) % 2 === 0 ? 4 : 11;
    p.rect(off, y, 1, 4, '#5f4630', 4);
  }
  for (let y = 1; y < 16; y += 4) for (let x = 0; x < 16; x++) {
    if (p.rng.chance(0.3)) p.set(x, y + p.rng.int(0, 2), '#b79568', 5);
  }
};

recipes[TILE.BRICK] = (p) => {
  p.fill(pal.brick, [0.3, 0.25, 0.2, 0.15], 4);
  for (let row = 0; row < 4; row++) {
    p.rect(0, row * 4, 16, 1, '#444c4d', 3);
    const offs = row % 2 === 0 ? [0, 8] : [4, 12];
    for (const x of offs) p.rect(x, row * 4, 1, 4, '#454d4e', 3);
    for (let i = 0; i < 2; i++) p.rect(p.rng.int(1, 12), row * 4 + 1 + p.rng.int(0, 1), 2, 1, '#a2a395', 4);
  }
  p.speckle('#6c815b', 12, 5);
};

recipes[TILE.CLOTH] = (p) => {
  p.fill(pal.cloth, [0.3, 0.25, 0.2, 0.15, 0.1], 5);
  for (let y = 0; y < 16; y += 4) p.rect(0, y, 16, 1, '#67211c', 3);
  for (let x = 0; x < 16; x += 8) p.rect(x, 0, 1, 16, '#6d231d', 3);
  p.speckle('#d2a75e', 4, 4);
};

recipes[TILE.ROOF] = (p) => {
  p.fill(pal.roof, [0.3, 0.25, 0.2, 0.15, 0.1], 5);
  for (let y = 0; y < 16; y += 5) p.rect(0, y, 16, 1, '#4c1b1a', 3);
  for (let x = 0; x < 16; x += 5) p.rect(x, 0, 1, 16, '#55201c', 3);
  p.speckle('#c16346', 9, 4);
};

recipes[TILE.BANNER] = (p) => {
  p.fill(pal.cloth, [0.35, 0.25, 0.2, 0.1, 0.1], 5);
  p.rect(0, 0, 16, 2, '#c8a25c', 4);
  p.rect(0, 14, 16, 2, '#c8a25c', 4);
  for (let y = 5; y < 11; y++) for (let x = 5; x < 11; x++) {
    if (Math.abs(x - 7.5) + Math.abs(y - 7.5) < 3.6) p.set(x, y, '#d9b56c', 5);
  }
  p.rect(7, 6, 2, 3, '#8a2f25', 2);
};

recipes[TILE.GOLD] = (p) => {
  p.fill(pal.gold, [0.3, 0.25, 0.2, 0.1], 5);
  p.rect(1, 1, 14, 1, '#f2d58f', 4);
  p.rect(1, 1, 1, 14, '#e5c47a', 4);
  p.rect(2, 14, 13, 1, '#8c6a35', 4);
  p.speckle('#fff0bd', 5, 0);
};

recipes[TILE.RUNE] = (p) => {
  p.fill(pal.arenaDark, [0.3, 0.25, 0.25, 0.2], 4);
  // angular rune glyph with ember centre
  p.rect(3, 3, 10, 1, '#b97722', 4);
  p.rect(3, 12, 10, 1, '#b97722', 4);
  p.rect(7, 4, 2, 8, '#ff8b2e', 4);
  p.rect(4, 6, 3, 1, '#d49b3a', 4);
  p.rect(9, 9, 3, 1, '#d49b3a', 4);
  p.rect(5, 4, 1, 4, '#6c5b3a', 4);
  p.rect(10, 9, 1, 4, '#6c5b3a', 4);
  p.speckle('#ffb855', 4, 0);
  p.speckle('#30373b', 8, 3);
};

recipes[TILE.STONE_DARK] = (p) => {
  p.fill(pal.arenaDark, [0.32, 0.25, 0.2, 0.15, 0.08], 4);
  for (let x = 2; x < 7; x++) p.set(x, 5 + Math.floor(Math.sin(x * 1.7) * 1.2), '#2c3439', 4);
  for (let y = 6; y < 13; y++) p.set(9, y, '#343d42', 4);
  p.speckle('#8f8f82', 7, 4);
};

recipes[TILE.BONE] = (p) => {
  p.fill(pal.bone, [0.35, 0.3, 0.2, 0.15], 4);
  for (let i = 0; i < 3; i++) {
    const y = 3 + i * 4;
    p.rect(0, y, 16, 1, '#9f9279', 4);
    p.rect(p.rng.int(1, 10), y - 1, 2, 1, '#f3ecd8', 3);
  }
  p.speckle('#8e826c', 6, 4);
};

// --- grass & flower cutouts ------------------------------------------------
recipes[TILE.GRASS_BLADE] = (p) => {
  p.clear();
  const colors = ['#6f9d46', '#7cae50', '#5d8e3d', '#8fbd5b'];
  const blades = [[2, 10, 4], [5, 14, 8], [8, 11, 12], [11, 15, 15], [13, 9, 6]];
  for (const [bx, top, lean] of blades) {
    for (let y = top; y >= 2; y--) {
      const x = Math.round(bx + (lean - bx) * ((top - y) / (top - 2)));
      p.set(x, y, p.rng.pick(colors), 7);
      if (y < 7) p.set(x + 1, y, p.rng.pick(colors), 7, 210);
    }
  }
  p.rect(0, 15, 16, 1, '#365f31', 5, 190);
};

recipes[TILE.REED] = (p) => {
  p.clear();
  for (const bx of [3, 6, 9, 12]) {
    const top = 1 + p.rng.int(0, 3);
    for (let y = top; y < 16; y++) p.set(bx + Math.round((y < 7 ? 1 : 0) * Math.sin(y)), y, '#78904d', 6, 230);
    p.rect(bx, top, 2, 4, '#7b5a35', 4, 255);
    p.set(bx, top - 1, '#a68b5f', 4, 255);
  }
  p.rect(0, 15, 16, 1, '#3e5b3a', 5, 180);
};

function flowerRecipe(petal: string, center: string): TileFn {
  return (p) => {
    p.clear();
    for (let y = 7; y < 16; y++) p.set(7 + Math.round((y - 7) * 0.15), y, '#5d8a42', 6);
    p.set(6, 11, '#6e9d4d', 5); p.set(5, 10, '#7aaa55', 5); p.set(9, 12, '#6e9d4d', 5); p.set(10, 11, '#7aaa55', 5);
    for (let y = 3; y <= 9; y++) for (let x = 4; x <= 10; x++) {
      const dx = x - 7, dy = y - 6;
      const d = Math.abs(dx) + Math.abs(dy);
      if (d <= 3 && d >= 1) p.set(x, y, petal, 7);
      if (d === 0) p.set(x, y, center, 4);
    }
  };
}
recipes[TILE.FLOWER_GOLD] = flowerRecipe('#e7bd4f', '#8f5a25');
recipes[TILE.FLOWER_CYAN] = flowerRecipe('#7bdccc', '#f1f5d2');
recipes[TILE.FLOWER_RED] = flowerRecipe('#d85a45', '#ffe08c');

recipes[TILE.VINE] = (p) => {
  p.clear();
  for (let y = 0; y < 16; y++) {
    const x = 7 + Math.round(Math.sin(y * 0.5) * 1.2);
    p.set(x, y, '#397761', 6, 240);
    if (y % 3 === 0) { p.set(x - 1, y, '#4f9b7e', 6, 240); p.set(x + 1, y + 1, '#69b494', 6, 240); }
  }
};

recipes[TILE.BLANK] = (p) => p.fill(['#000000'], [1], 0);
recipes[TILE.BARK_ANCIENT] = recipes[TILE.BARK_ANCIENT];

export interface Atlas {
  texture: THREE.CanvasTexture;
  canvas: HTMLCanvasElement;
}

/** Build the 512px procedural atlas (8 × 8 tiles of 16 × 16 logical pixels). */
export function createAtlas(): Atlas {
  const logical = 16, scale = 4, tile = logical * scale;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = tile * 8;
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingEnabled = false;

  for (let index = 0; index < 64; index++) {
    const px = new Px(`voxel-hunt-tile-${index}`);
    const fn = recipes[index];
    if (fn) fn(px); else px.fill(['#8c6c9b'], [1], 5);
    // tiny canvas from logical pixels, then nearest-neighbour upscale into the atlas
    const tmp = document.createElement('canvas'); tmp.width = tmp.height = logical;
    const tctx = tmp.getContext('2d')!;
    const img = new ImageData(new Uint8ClampedArray(px.d), logical, logical);
    tctx.putImageData(img, 0, 0);
    const col = index % 8, row = Math.floor(index / 8);
    ctx.drawImage(tmp, 0, 0, logical, logical, col * tile, row * tile, tile, tile);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  texture.generateMipmaps = false;
  texture.flipY = true;
  texture.needsUpdate = true;
  return { texture, canvas };
}

/** Remap the six face UVs of a BoxGeometry onto atlas tiles. */
export function makeBlockGeometry(top: number, side: number, bottom: number): THREE.BoxGeometry {
  const geo = new THREE.BoxGeometry(1, 1, 1);
  const uv = geo.getAttribute('uv') as THREE.BufferAttribute;
  const tiles = [side, side, top, bottom, side, side]; // +x, -x, +y, -y, +z, -z
  for (let face = 0; face < 6; face++) {
    const idx = tiles[face];
    const col = idx % 8, row = Math.floor(idx / 8);
    const u0 = col / 8, u1 = (col + 1) / 8;
    const v1 = 1 - row / 8, v0 = 1 - (row + 1) / 8;
    for (let k = 0; k < 4; k++) {
      const i = face * 4 + k;
      const u = uv.getX(i), v = uv.getY(i);
      uv.setXY(i, u0 + u * (u1 - u0), v0 + v * (v1 - v0));
    }
  }
  uv.needsUpdate = true;
  return geo;
}

/** Two crossed quads, used for foliage cards (grass, reeds, flowers). */
export function makeCrossGeometry(tileIndex: number, width = 0.28, height = 0.86): THREE.BufferGeometry {
  const col = tileIndex % 8, row = Math.floor(tileIndex / 8);
  const u0 = col / 8, u1 = (col + 1) / 8;
  const v1 = 1 - row / 8, v0 = 1 - (row + 1) / 8;
  const w = width / 2;
  const pos: number[] = [], uv: number[] = [], idx: number[] = [];
  let base = 0;
  for (const angle of [0, Math.PI / 2]) {
    const c = Math.cos(angle), s = Math.sin(angle);
    const local: [number, number][] = [[-w, 0], [w, 0], [w, height], [-w, height]];
    for (const [x, y] of local) pos.push(x * c, y, x * s);
    uv.push(u0, v0, u1, v0, u1, v1, u0, v1);
    idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
    base += 4;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(
    Array.from({ length: 8 }, () => [0, 1, 0]).flat(), 3));
  geo.setIndex(idx);
  return geo;
}
