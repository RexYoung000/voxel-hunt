import { clamp, clamp01, TAU } from './Utils';

type Scene = 'title' | 'explore' | 'battle' | 'paused' | 'victory' | 'defeat' | 'silent';
export type FootstepSurface = 'grass' | 'earth' | 'gravel' | 'stone' | 'wood' | 'snow' | 'water';
type NoiseColor = 'white' | 'pink' | 'brown';

interface NoiseSpec {
  out: AudioNode;
  dur: number;
  gain: number;
  color?: NoiseColor;
  type?: BiquadFilterType;
  freq0?: number;
  freq1?: number;
  q?: number;
  attack?: number;
  hold?: number;
  delay?: number;
  at?: number;
  pan?: number;
  rate?: number;
  hp?: number;
  lp?: number;
  lpQ?: number;
}
interface ModalSpec {
  out: AudioNode;
  freqs: number[];
  decays: number[];
  gains?: number[];
  gain?: number;
  attack?: number;
  delay?: number;
  at?: number;
  pan?: number;
  spread?: number;
  glide?: number;
  type?: OscillatorType;
}
interface ThumpSpec {
  out: AudioNode;
  freq0: number;
  freq1: number;
  dur: number;
  gain: number;
  attack?: number;
  hold?: number;
  delay?: number;
  at?: number;
  pan?: number;
  type?: OscillatorType;
}

function makeNoiseBuffer(ctx: BaseAudioContext, color: NoiseColor, seconds: number): AudioBuffer {
  const sr = ctx.sampleRate;
  const length = Math.floor(sr * seconds);
  const buffer = ctx.createBuffer(1, length, sr);
  const data = buffer.getChannelData(0);
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
  let last = 0;
  let peak = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    let v: number;
    if (color === 'white') v = white * 0.72;
    else if (color === 'pink') {
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.969 * b2 + white * 0.153852;
      b3 = 0.8665 * b3 + white * 0.3104856;
      b4 = 0.55 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.016898;
      v = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
      b6 = white * 0.115926;
    } else {
      last = (last + 0.02 * white) / 1.02;
      v = last * 3.5;
    }
    data[i] = v;
    if (Math.abs(v) > peak) peak = Math.abs(v);
  }
  if (peak > 0) for (let i = 0; i < length; i++) data[i] = (data[i] / peak) * 0.86;
  return buffer;
}

function makeReverbIR(ctx: BaseAudioContext): AudioBuffer {
  const sr = ctx.sampleRate;
  const length = Math.floor(sr * 2.6);
  const ir = ctx.createBuffer(2, length, sr);
  for (let c = 0; c < 2; c++) {
    const d = ir.getChannelData(c);
    let lp = 0;
    for (let i = 0; i < length; i++) {
      const t = i / length;
      const env = Math.pow(1 - t, 2.8);
      const w = Math.random() * 2 - 1;
      lp += (w - lp) * (c === 0 ? 0.3 : 0.34);
      d[i] = lp * env * 0.85;
    }
    // A handful of early reflections gives the tail a physical room shape.
    for (const [ms, amp] of [[11, 0.46], [19, 0.34], [31, 0.27], [47, 0.19], [73, 0.12]] as const) {
      const idx = Math.floor((ms + c * 5.3) * 0.001 * sr);
      if (idx < length) d[idx] += (c === 0 ? amp : amp * 0.9);
    }
  }
  return ir;
}

function softCurve(drive: number): Float32Array<ArrayBuffer> {
  const curve = new Float32Array(1024);
  for (let i = 0; i < 1024; i++) {
    const x = (i / 511.5) - 1;
    curve[i] = Math.tanh(x * drive) / Math.tanh(drive);
  }
  return curve;
}

/** Near-linear at normal levels, gently rounded ceiling for dense moments. */
function softClipCurve(drive: number): Float32Array<ArrayBuffer> {
  const curve = new Float32Array(2048);
  for (let i = 0; i < 2048; i++) {
    const x = (i / 1023.5) - 1;
    curve[i] = Math.tanh(x * drive) / drive;
  }
  return curve;
}

/**
 * Fully procedural material-driven audio.
 *
 * Every sound is assembled from a small sound-design palette instead of raw
 * tones: modal resonators for steel, obsidian, bone, wood and bronze, plus
 * filtered white/pink/brown noise for air, cloth, dust and fire. Footsteps,
 * rolls, weapon impacts and boss attacks read the actual material they touch.
 */
export class AudioEngine {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private sfxBus!: GainNode;
  private musicBus!: GainNode;
  private exploreBus!: GainNode;
  private battleBus!: GainNode;
  private padGain!: GainNode;
  private padFilter!: BiquadFilterNode;
  private windGain!: GainNode;
  private windFilter!: BiquadFilterNode;
  private leafGain!: GainNode;
  private fireRoarGain!: GainNode;
  private fireCrackleBus!: GainNode;
  private waterGain!: GainNode;
  private waterBubbleBus!: GainNode;
  private waterFilterLow!: BiquadFilterNode;
  private waterFilterHigh!: BiquadFilterNode;
  private heatRumbleGain!: GainNode;
  private heatCrackleBus!: GainNode;
  private chargeCoolGain!: GainNode;
  private chargeWarmGain!: GainNode;
  private chargeNoiseGain!: GainNode;
  private chargeNoiseFilter!: BiquadFilterNode;
  private reverb!: ConvolverNode;
  private delay!: DelayNode;
  private noiseBuffers!: { white: AudioBuffer; pink: AudioBuffer; brown: AudioBuffer };
  private scene: Scene = 'silent';
  private beds = false;
  private nextPluck = 0;
  private nextDrum = 0;
  private nextWild = 0;
  private nextFireCrackle = 0;
  private nextHeatCrackle = 0;
  private nextBubble = 0;
  private drumIndex = 0;
  private pluckIndex = 0;
  private stepParity = 0;
  private musicVolume = 0.7;
  private sfxVolume = 0.8;
  private muted = false;
  private appliedScene: Scene | null = null;
  private lastChargeLevel = -2;
  private envFire = 0;
  private envWater = 0;
  private envHeat = 0;
  ready = false;
  private scale = [293.66, 349.23, 392.0, 440.0, 523.25, 587.33];
  private melody = [0, 2, 1, 3, -1, 2, 4, 3, 1, 0, -1, 2, 5, 3, 2, 1];

  /**
   * `context` and `options.beds` are used by the offline QA renderer. The game
   * always calls init() with no arguments.
   */
  async init(context?: BaseAudioContext, options: { beds?: boolean } = {}) {
    if (this.ready) {
      if (!context && this.ctx?.state === 'suspended') await this.ctx.resume().catch(() => undefined);
      return;
    }
    try {
      let ctx: BaseAudioContext;
      if (context) ctx = context;
      else {
        const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!Ctor) return;
        ctx = new Ctor();
      }
      this.ctx = ctx as AudioContext;
      const ac = this.ctx;
      const beds = options.beds !== false;
      this.beds = beds;

      // ---------------- master chain ------------------------------------
      const master = ac.createGain();
      // Make-up gain for comfortable in-game loudness. The soft ceiling keeps
      // dense layers bounded without the transient squash of a compressor.
      master.gain.value = 2.2;
      // A transparent soft ceiling instead of stacked compressors: transients stay
      // punchy, layers keep their relative balance and nothing ever hard-clips.
      const ceiling = ac.createWaveShaper();
      ceiling.curve = softClipCurve(0.9);
      ceiling.oversample = '2x';
      master.connect(ceiling); ceiling.connect(ac.destination);
      this.master = master;

      const sfxBus = ac.createGain();
      sfxBus.gain.value = this.sfxVolume;
      // Shape the SFX bus gently: no sub rumble, less bite around 3 kHz, softer top.
      const sfxHp = ac.createBiquadFilter(); sfxHp.type = 'highpass'; sfxHp.frequency.value = 30; sfxHp.Q.value = 0.5;
      const sfxPresence = ac.createBiquadFilter(); sfxPresence.type = 'peaking'; sfxPresence.frequency.value = 3200; sfxPresence.Q.value = 0.8; sfxPresence.gain.value = -2.5;
      const sfxAir = ac.createBiquadFilter(); sfxAir.type = 'highshelf'; sfxAir.frequency.value = 6200; sfxAir.gain.value = -3;
      sfxBus.connect(sfxHp); sfxHp.connect(sfxPresence); sfxPresence.connect(sfxAir); sfxAir.connect(master);
      this.sfxBus = sfxBus;

      const musicBus = ac.createGain();
      musicBus.gain.value = this.musicVolume;
      const musicHp = ac.createBiquadFilter(); musicHp.type = 'highpass'; musicHp.frequency.value = 26; musicHp.Q.value = 0.5;
      const musicAir = ac.createBiquadFilter(); musicAir.type = 'highshelf'; musicAir.frequency.value = 6500; musicAir.gain.value = -1.5;
      musicBus.connect(musicHp); musicHp.connect(musicAir); musicAir.connect(master);
      this.musicBus = musicBus;

      // ---------------- shared reverb -----------------------------------
      const reverb = ac.createConvolver();
      reverb.buffer = makeReverbIR(ac);
      const reverbReturn = ac.createGain(); reverbReturn.gain.value = 0.8;
      reverb.connect(reverbReturn); reverbReturn.connect(master);
      this.reverb = reverb;

      this.noiseBuffers = {
        white: makeNoiseBuffer(ac, 'white', 3),
        pink: makeNoiseBuffer(ac, 'pink', 3),
        brown: makeNoiseBuffer(ac, 'brown', 3),
      };

      // ---------------- charge bed --------------------------------------
      // A quiet, breathing resonance under the visual energy-gather: airy and
      // glassy while the blade is cool, warm and octave-doubled as it turns gold.
      const chargeCool = ac.createGain(); chargeCool.gain.value = 0; chargeCool.connect(sfxBus);
      const chargeWarm = ac.createGain(); chargeWarm.gain.value = 0; chargeWarm.connect(sfxBus);
      for (const [freq, level, target] of [[293.66, 0.32, chargeCool], [441.0, 0.13, chargeCool], [589.6, 0.055, chargeCool]] as const) {
        const o = ac.createOscillator(); o.type = 'sine'; o.frequency.value = freq;
        const g = ac.createGain(); g.gain.value = level;
        o.connect(g); g.connect(target); o.start();
      }
      const coolNoise = ac.createBufferSource(); coolNoise.buffer = this.noiseBuffers.pink; coolNoise.loop = true;
      const cnf = ac.createBiquadFilter(); cnf.type = 'bandpass'; cnf.frequency.value = 1500; cnf.Q.value = 2.2;
      const cnGain = ac.createGain(); cnGain.gain.value = 0.5;
      coolNoise.connect(cnf); cnf.connect(cnGain); cnGain.connect(chargeCool); coolNoise.start();
      for (const [freq, level, type] of [[146.83, 0.35, 'triangle'], [98.0, 0.28, 'sine'], [196.0, 0.17, 'sine']] as const) {
        const o = ac.createOscillator(); o.type = type; o.frequency.value = freq;
        const g = ac.createGain(); g.gain.value = level;
        const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 520; lp.Q.value = 0.6;
        o.connect(g); g.connect(lp); lp.connect(chargeWarm); o.start();
      }
      this.chargeCoolGain = chargeCool; this.chargeWarmGain = chargeWarm;
      this.chargeNoiseGain = cnGain; this.chargeNoiseFilter = cnf;

      if (beds) this.buildBeds(ac);

      this.ready = true;
      this.setVolumes(this.musicVolume, this.sfxVolume);
      this.setScene(this.scene);
      if (!context && ctx.state === 'suspended') await this.ctx.resume().catch(() => undefined);
    } catch {
      this.ready = false;
    }
  }

  /** Music, wind, stream, fire and arena-embers beds; skipped for offline SFX renders. */
  private buildBeds(ac: AudioContext) {
    // Exploration bus + delay echo
    const exp = ac.createGain(); exp.gain.value = 1; exp.connect(this.musicBus);
    this.exploreBus = exp;
    const delay = ac.createDelay(1.2); delay.delayTime.value = 0.43;
    const fb = ac.createGain(); fb.gain.value = 0.27;
    const delayOut = ac.createGain(); delayOut.gain.value = 0.3;
    delay.connect(fb); fb.connect(delay); delay.connect(delayOut); delayOut.connect(exp); delayOut.connect(this.reverb);
    this.delay = delay;

    const battle = ac.createGain(); battle.gain.value = 0; battle.connect(this.musicBus);
    this.battleBus = battle;

    // Slow warm pad (triangles/sines, less buzzing than the old sawtooth)
    const padFilter = ac.createBiquadFilter();
    padFilter.type = 'lowpass'; padFilter.frequency.value = 480; padFilter.Q.value = 0.7;
    const padGain = ac.createGain(); padGain.gain.value = 0.04;
    padFilter.connect(padGain); padGain.connect(this.musicBus);
    const padSend = ac.createGain(); padSend.gain.value = 0.55; padGain.connect(padSend); padSend.connect(this.reverb);
    this.padGain = padGain; this.padFilter = padFilter;
    const padVoices: Array<[number, OscillatorType, number, number]> = [
      [73.42, 'triangle', 0.22, 1], [110.0, 'triangle', 0.2, 2], [146.83, 'sine', 0.17, 3], [220.0, 'triangle', 0.1, 4],
    ];
    for (const [freq, type, level, detuneStep] of padVoices) {
      const o = ac.createOscillator(); o.type = type; o.frequency.value = freq;
      o.detune.value = (detuneStep - 2.5) * 3.2;
      const g = ac.createGain(); g.gain.value = level;
      o.connect(g); g.connect(padFilter); o.start();
      const swell = ac.createOscillator(); swell.frequency.value = 0.035 + detuneStep * 0.011;
      const sg = ac.createGain(); sg.gain.value = level * 0.3;
      swell.connect(sg); sg.connect(g.gain); swell.start();
    }

    // Wind through the valley canopy
    const wind = ac.createBufferSource(); wind.buffer = this.noiseBuffers.brown; wind.loop = true;
    const wf = ac.createBiquadFilter(); wf.type = 'lowpass'; wf.frequency.value = 330; wf.Q.value = 0.5;
    const wg = ac.createGain(); wg.gain.value = 0;
    wind.connect(wf); wf.connect(wg); wg.connect(this.sfxBus); wind.start();
    const lfo = ac.createOscillator(); lfo.frequency.value = 0.07;
    const lfoG = ac.createGain(); lfoG.gain.value = 110; lfo.connect(lfoG); lfoG.connect(wf.frequency); lfo.start();
    this.windGain = wg; this.windFilter = wf;

    // Fine leaf / grass hiss, slow swelling
    const leaf = ac.createBufferSource(); leaf.buffer = this.noiseBuffers.white; leaf.loop = true;
    const leafHp = ac.createBiquadFilter(); leafHp.type = 'highpass'; leafHp.frequency.value = 1300; leafHp.Q.value = 0.4;
    const leafBp = ac.createBiquadFilter(); leafBp.type = 'bandpass'; leafBp.frequency.value = 2300; leafBp.Q.value = 0.5;
    const lg = ac.createGain(); lg.gain.value = 0;
    leaf.connect(leafHp); leafHp.connect(leafBp); leafBp.connect(lg); lg.connect(this.sfxBus); leaf.start();
    const leafLfo = ac.createOscillator(); leafLfo.frequency.value = 0.09;
    const leafLfoG = ac.createGain(); leafLfoG.gain.value = 260; leafLfo.connect(leafLfoG); leafLfoG.connect(leafBp.frequency); leafLfo.start();
    this.leafGain = lg;

    // Water stream near the bridge and river
    const waterOut = ac.createGain(); waterOut.gain.value = 0; waterOut.connect(this.sfxBus);
    const waterLow = ac.createBufferSource(); waterLow.buffer = this.noiseBuffers.pink; waterLow.loop = true;
    const wlf = ac.createBiquadFilter(); wlf.type = 'bandpass'; wlf.frequency.value = 520; wlf.Q.value = 0.65;
    const wlG = ac.createGain(); wlG.gain.value = 1;
    waterLow.connect(wlf); wlf.connect(wlG); wlG.connect(waterOut); waterLow.start();
    const waterHigh = ac.createBufferSource(); waterHigh.buffer = this.noiseBuffers.white; waterHigh.loop = true;
    const whf = ac.createBiquadFilter(); whf.type = 'bandpass'; whf.frequency.value = 1750; whf.Q.value = 0.7;
    const whG = ac.createGain(); whG.gain.value = 0.13;
    waterHigh.connect(whf); whf.connect(whG); whG.connect(waterOut); waterHigh.start();
    const waterLfo = ac.createOscillator(); waterLfo.frequency.value = 0.16;
    const waterLfoG = ac.createGain(); waterLfoG.gain.value = 70; waterLfo.connect(waterLfoG); waterLfoG.connect(wlf.frequency); waterLfo.start();
    this.waterGain = waterOut; this.waterFilterLow = wlf; this.waterFilterHigh = whf;
    const waterBubble = ac.createGain(); waterBubble.gain.value = 0; waterBubble.connect(this.sfxBus);
    this.waterBubbleBus = waterBubble;

    // Campfire roar + crackle bus; arena molten-core rumble + crackle bus
    const fireOut = ac.createGain(); fireOut.gain.value = 0; fireOut.connect(this.sfxBus);
    const fireSrc = ac.createBufferSource(); fireSrc.buffer = this.noiseBuffers.brown; fireSrc.loop = true;
    const ff = ac.createBiquadFilter(); ff.type = 'bandpass'; ff.frequency.value = 170; ff.Q.value = 0.55;
    const fg = ac.createGain(); fg.gain.value = 1;
    fireSrc.connect(ff); ff.connect(fg); fg.connect(fireOut); fireSrc.start();
    this.fireRoarGain = fireOut;
    const fireCrackle = ac.createGain(); fireCrackle.gain.value = 0; fireCrackle.connect(this.sfxBus);
    this.fireCrackleBus = fireCrackle;

    const heatOut = ac.createGain(); heatOut.gain.value = 0; heatOut.connect(this.sfxBus);
    const heatSrc = ac.createBufferSource(); heatSrc.buffer = this.noiseBuffers.brown; heatSrc.loop = true;
    const hf = ac.createBiquadFilter(); hf.type = 'lowpass'; hf.frequency.value = 95; hf.Q.value = 0.6;
    const hg = ac.createGain(); hg.gain.value = 1;
    heatSrc.connect(hf); hf.connect(hg); hg.connect(heatOut); heatSrc.start();
    const heatLfo = ac.createOscillator(); heatLfo.frequency.value = 0.23;
    const heatLfoG = ac.createGain(); heatLfoG.gain.value = 24; heatLfo.connect(heatLfoG); heatLfoG.connect(hf.frequency); heatLfo.start();
    this.heatRumbleGain = heatOut;
    const heatCrackle = ac.createGain(); heatCrackle.gain.value = 0; heatCrackle.connect(this.sfxBus);
    this.heatCrackleBus = heatCrackle;

    // Initial levels; setScene / setEnvironment take over from here.
    this.applyAmbientLevels();
  }

  setVolumes(music: number, sfx: number) {
    this.musicVolume = clamp01(music);
    this.sfxVolume = clamp01(sfx);
    if (!this.ready) return;
    this.musicBus.gain.setTargetAtTime(this.muted ? 0 : this.musicVolume, this.ctx!.currentTime, 0.06);
    this.sfxBus.gain.setTargetAtTime(this.muted ? 0 : this.sfxVolume, this.ctx!.currentTime, 0.06);
  }
  setMuted(muted: boolean) {
    this.muted = muted;
    this.setVolumes(this.musicVolume, this.sfxVolume);
  }
  isMuted() { return this.muted; }

  setScene(scene: Scene) {
    if (!this.ready) { this.scene = scene; return; }
    if (this.scene === scene && this.appliedScene === scene) return;
    this.scene = scene;
    this.appliedScene = scene;
    const t = this.ctx!.currentTime;
    const battleOn = scene === 'battle';
    const quiet = scene === 'paused' || scene === 'defeat';
    if (this.beds) {
      this.battleBus.gain.setTargetAtTime(battleOn ? 1 : 0, t, battleOn ? 0.25 : 1.2);
      this.exploreBus.gain.setTargetAtTime(battleOn ? 0.38 : quiet ? 0.22 : scene === 'victory' ? 0.75 : 1, t, 0.8);
      this.padGain.gain.setTargetAtTime(quiet ? 0.016 : scene === 'title' ? 0.052 : scene === 'battle' ? 0.036 : 0.04, t, 0.7);
    }
    if (scene !== 'explore' && scene !== 'battle') this.setChargeLevel(-1);
    this.applyAmbientLevels();
  }
  getScene() { return this.scene; }

  /** Material-driven ambience input, fed by the world around the hunter. */
  setEnvironment(fire: number, water: number, heat: number) {
    const f = clamp01(fire), w = clamp01(water), h = clamp01(heat);
    if (Math.abs(f - this.envFire) + Math.abs(w - this.envWater) + Math.abs(h - this.envHeat) < 0.012) return;
    this.envFire = f; this.envWater = w; this.envHeat = h;
    if (this.ready && this.beds) this.applyAmbientLevels();
  }

  private applyAmbientLevels() {
    if (!this.ready || !this.beds) return;
    const t = this.ctx!.currentTime;
    const s = this.scene;
    const quiet = s === 'paused' || s === 'defeat' || s === 'silent';
    const q = quiet ? 0.35 : 1;
    const wind = s === 'title' ? 0.034 : s === 'explore' ? 0.032 : s === 'battle' ? 0.018 : s === 'victory' ? 0.02 : quiet ? 0.008 : 0.012;
    const leaf = s === 'title' ? 0.0085 : s === 'explore' ? 0.011 : s === 'battle' ? 0.0025 : s === 'victory' ? 0.003 : quiet ? 0.0015 : 0.006;
    this.windGain.gain.setTargetAtTime(wind, t, 0.6);
    this.leafGain.gain.setTargetAtTime(leaf, t, 0.7);
    this.fireRoarGain.gain.setTargetAtTime(this.envFire * 0.045 * q, t, 0.35);
    this.fireCrackleBus.gain.setTargetAtTime(this.envFire * 0.8 * q, t, 0.35);
    this.waterGain.gain.setTargetAtTime(this.envWater * 0.05 * q, t, 0.45);
    this.waterBubbleBus.gain.setTargetAtTime(this.envWater * 0.8 * q, t, 0.45);
    this.heatRumbleGain.gain.setTargetAtTime(this.envHeat * 0.055 * q, t, 0.55);
    this.heatCrackleBus.gain.setTargetAtTime(this.envHeat * 0.65 * q, t, 0.55);
  }

  /** 0..1 charge level; -1 releases the bed. The glow's cool→gold shift drives the timbre. */
  setChargeLevel(power: number) {
    if (!this.ready) return;
    const p = power < 0 ? -1 : clamp01(power);
    if (p === this.lastChargeLevel) return;
    this.lastChargeLevel = p;
    const t = this.ctx!.currentTime;
    const on = p >= 0;
    const warm = on ? clamp01((p - 0.52) / 0.4) : 0;
    const cool = on ? 1 - warm * 0.72 : 0;
    const tc = on ? 0.07 : 0.11;
    this.chargeCoolGain.gain.setTargetAtTime(cool * (0.07 + 0.02 * (on ? p : 0)), t, tc);
    this.chargeWarmGain.gain.setTargetAtTime(warm * 0.09, t, tc);
    this.chargeNoiseGain.gain.setTargetAtTime(on ? 0.45 + 0.35 * p : 0, t, tc);
    this.chargeNoiseFilter.frequency.setTargetAtTime(1200 + (on ? p : 0) * 1200, t, tc);
  }

  /** Called every frame; schedules music, birds and material ambience crackles. */
  update(time: number) {
    if (!this.ready || !this.beds) return;
    const ctx = this.ctx!;
    if (this.nextPluck === 0) {
      this.nextPluck = ctx.currentTime + 0.6; this.nextDrum = ctx.currentTime + 0.3; this.nextWild = ctx.currentTime + 4;
      this.nextFireCrackle = ctx.currentTime + 0.6; this.nextHeatCrackle = ctx.currentTime + 0.9; this.nextBubble = ctx.currentTime + 1.4;
    }
    const now = ctx.currentTime;
    const scene = this.scene;
    if (scene === 'title' || scene === 'explore') {
      if (now >= this.nextPluck) {
        const idx = this.melody[this.pluckIndex % this.melody.length];
        this.pluckIndex++;
        if (idx >= 0) {
          const freq = this.scale[idx];
          if (scene === 'title') {
            const out = this.busOut(this.exploreBus, 0.32);
            this.bell(out, freq * 2, 0.055, now, 1.7);
            if (Math.random() < 0.45) this.bell(out, freq * 3, 0.024, now + 0.22, 1.3);
          } else {
            this.pluckNote(freq, 0.052, now, this.exploreBus);
          }
        }
        this.nextPluck = now + (scene === 'title' ? 1.65 : 2.05) + Math.random() * 0.7;
      }
    }
    if (scene === 'battle') {
      if (now >= this.nextDrum) {
        const step = this.drumIndex++ % 16;
        const accent = step === 0 || step === 6 || step === 10;
        this.drum(accent ? 1 : step % 4 === 0 ? 0.7 : 0.42, accent ? 79 : 96, now, accent ? 0.25 : 0.13);
        if (step === 6 || step === 14) this.drum(0.3, 136, now + 0.16, 0.085);
        if (step === 0) this.lowPulse(now, 0.085);
        this.nextDrum = now + 0.38;
      }
    }
    if (scene === 'explore' || scene === 'title' || scene === 'battle') {
      if (now >= this.nextWild) {
        this.bird(now);
        this.nextWild = now + (scene === 'battle' ? 9 : 5) + Math.random() * 6;
      }
      // Fire crackles: short material pops around the campfire's pitch.
      if (this.envFire > 0.04) {
        if (now >= this.nextFireCrackle) {
          this.spawnCrackle(this.fireCrackleBus, 0.45 + 0.55 * this.envFire, 0);
          this.nextFireCrackle = now + 0.045 + Math.random() * 0.2;
        }
      } else this.nextFireCrackle = now + 0.15;
      // Stream babble: small rounded bubbles on top of the filtered stream bed.
      if (this.envWater > 0.12) {
        if (now >= this.nextBubble) {
          this.spawnBubble();
          this.nextBubble = now + 0.32 + Math.random() * 1.15;
        }
      } else this.nextBubble = now + 0.8;
      // Molten-core arena: deeper, slower, hotter pops than the campfire.
      if (this.envHeat > 0.12) {
        if (now >= this.nextHeatCrackle) {
          this.spawnCrackle(this.heatCrackleBus, 0.35 + 0.65 * this.envHeat, 1);
          this.nextHeatCrackle = now + 0.08 + Math.random() * 0.36;
        }
      } else this.nextHeatCrackle = now + 0.4;
    }
  }

  // ==========================================================================
  // Synthesis palette
  // ==========================================================================
  private busOut(bus: AudioNode, wet = 0): GainNode {
    const ctx = this.ctx!;
    const out = ctx.createGain(); out.gain.value = 1; out.connect(bus);
    if (wet > 0) {
      const send = ctx.createGain(); send.gain.value = wet; out.connect(send); send.connect(this.reverb);
    }
    return out;
  }
  private sfxOut(wet = 0.08): GainNode { return this.busOut(this.sfxBus, wet); }
  /** One-shot loudness trim per material, measured against offline renders. */
  private surfaceTrim(surface: FootstepSurface): number {
    return ({ grass: 5.6, earth: 3.5, gravel: 3.7, stone: 2.8, wood: 1.3, snow: 7.0, water: 6.0 } as Record<FootstepSurface, number>)[surface];
  }
  private landTrim(surface: FootstepSurface): number {
    return ({ grass: 4.3, earth: 3.3, gravel: 3.1, stone: 3.3, wood: 1.8, snow: 4.2, water: 4.0 } as Record<FootstepSurface, number>)[surface];
  }

  /** Filtered noise layer with an attack / hold / exponential tail. */
  private noiseShot(o: NoiseSpec) {
    if (!this.ready) return;
    const ctx = this.ctx!;
    const t0 = o.at ?? (ctx.currentTime + (o.delay ?? 0));
    const dur = Math.max(0.025, o.dur);
    const attack = Math.min(o.attack ?? 0.006, dur * 0.55);
    const hold = Math.max(0, Math.min(o.hold ?? 0, dur - attack - 0.02));
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffers[o.color ?? 'pink'];
    src.loop = true;
    src.playbackRate.value = (o.rate ?? 1) * (0.985 + Math.random() * 0.03);
    let last: AudioNode = src;
    if (o.hp) {
      const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = Math.max(20, o.hp); f.Q.value = 0.55;
      last.connect(f); last = f;
    }
    if (o.type) {
      const f = ctx.createBiquadFilter(); f.type = o.type; f.Q.value = o.q ?? 0.8;
      const f0 = Math.max(20, o.freq0 ?? 1000);
      f.frequency.setValueAtTime(f0, t0);
      if (o.freq1 !== undefined) f.frequency.exponentialRampToValueAtTime(Math.max(20, o.freq1), t0 + dur);
      last.connect(f); last = f;
    }
    if (o.lp) {
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = Math.max(20, o.lp); f.Q.value = o.lpQ ?? 0.6;
      last.connect(f); last = f;
    }
    const g = ctx.createGain();
    const peak = Math.max(0.0002, o.gain);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(peak, t0 + attack);
    if (hold > 0.001) g.gain.setValueAtTime(peak, t0 + attack + hold);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    last.connect(g); last = g;
    if (o.pan !== undefined) {
      const p = ctx.createStereoPanner(); p.pan.value = clamp(o.pan, -1, 1);
      last.connect(p); last = p;
    }
    last.connect(o.out);
    const buffer = src.buffer!;
    src.start(t0, Math.random() * Math.max(0, buffer.duration - 1.2));
    src.stop(t0 + dur + 0.06);
  }

  /** Inharmonic modal resonances — the heart of the material sound design. */
  private modal(o: ModalSpec) {
    if (!this.ready) return;
    const ctx = this.ctx!;
    const t0 = o.at ?? (ctx.currentTime + (o.delay ?? 0));
    const attack = o.attack ?? 0.003;
    const spread = o.spread ?? 0.06;
    const center = (o.freqs.length - 1) / 2;
    for (let i = 0; i < o.freqs.length; i++) {
      const f = o.freqs[i];
      const decay = Math.max(0.02, o.decays[i] ?? 0.2);
      const gval = (o.gains?.[i] ?? 1) * (o.gain ?? 1);
      if (!(f > 25 && f < 15000) || gval <= 0.00001) continue;
      const osc = ctx.createOscillator(); osc.type = o.type ?? 'sine';
      if (o.glide) {
        osc.frequency.setValueAtTime(f * (1 + o.glide), t0);
        osc.frequency.exponentialRampToValueAtTime(f, t0 + Math.min(0.11, Math.max(0.025, decay * 0.45)));
      } else osc.frequency.setValueAtTime(f, t0);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(gval, t0 + Math.min(attack, decay * 0.4));
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + attack + decay);
      osc.connect(g);
      let last: AudioNode = g;
      if (o.pan !== undefined || spread > 0) {
        const p = ctx.createStereoPanner(); p.pan.value = clamp((o.pan ?? 0) + (i - center) * spread, -1, 1);
        last.connect(p); last = p;
      }
      last.connect(o.out);
      osc.start(t0); osc.stop(t0 + attack + decay + 0.04);
    }
  }

  /** Low thump / sub impact / bubble: a pitch-swept sine with a shaped tail. */
  private thump(o: ThumpSpec) {
    if (!this.ready) return;
    const ctx = this.ctx!;
    const t0 = o.at ?? (ctx.currentTime + (o.delay ?? 0));
    const dur = Math.max(0.03, o.dur);
    const attack = Math.min(o.attack ?? 0.004, dur * 0.5);
    const hold = Math.max(0, Math.min(o.hold ?? 0, dur - attack - 0.02));
    const osc = ctx.createOscillator(); osc.type = o.type ?? 'sine';
    osc.frequency.setValueAtTime(Math.max(15, o.freq0), t0);
    osc.frequency.exponentialRampToValueAtTime(Math.max(12, o.freq1), t0 + dur * 0.72);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(o.gain, t0 + attack);
    if (hold > 0.001) g.gain.setValueAtTime(o.gain, t0 + attack + hold);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    let last: AudioNode = g;
    if (o.pan !== undefined) {
      const p = ctx.createStereoPanner(); p.pan.value = clamp(o.pan, -1, 1); last.connect(p); last = p;
    }
    last.connect(o.out);
    osc.start(t0); osc.stop(t0 + dur + 0.05);
  }

  /** Soft, filtered brass-like voice used for victory / defeat and battle pulses. */
  private warmVoice(out: AudioNode, at: number, freq: number, gain: number, dur: number, attack = 0.18, type: OscillatorType = 'triangle', cutoff = 600) {
    if (!this.ready) return;
    const ctx = this.ctx!;
    const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, at);
    const o2 = ctx.createOscillator(); o2.type = 'sine'; o2.frequency.setValueAtTime(freq * 2, at);
    const g2 = ctx.createGain(); g2.gain.value = 0.16;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(cutoff, at); f.Q.value = 0.7;
    const g = ctx.createGain();
    const hold = Math.max(0, dur - attack - 0.35);
    g.gain.setValueAtTime(0.0001, at);
    g.gain.linearRampToValueAtTime(gain, at + Math.min(attack, dur * 0.4));
    if (hold > 0.01) g.gain.setValueAtTime(gain * 0.88, at + attack + hold);
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    o.connect(f); o2.connect(g2); g2.connect(f); f.connect(g); g.connect(out);
    o.start(at); o2.start(at); o.stop(at + dur + 0.06); o2.stop(at + dur + 0.06);
  }

  /** Tuned bronze bell: hum, prime, tierce, quint, nominal and upper partials. */
  private bell(out: AudioNode, freq: number, gain: number, at: number, dur: number) {
    if (!this.ready) return;
    const ratios = [0.5, 1, 1.2, 1.5, 2, 2.52, 3.02, 4.1];
    const gains = [0.32, 1, 0.42, 0.26, 0.36, 0.17, 0.09, 0.045];
    const decays = [dur * 1.15, dur, dur * 0.85, dur * 0.68, dur * 0.55, dur * 0.42, dur * 0.3, dur * 0.22];
    this.modal({ out, at, gain, freqs: ratios.map(r => freq * r), gains, decays, attack: 0.008, spread: 0.025, glide: 0.003 });
    this.noiseShot({ out, at, dur: 0.035, gain: gain * 0.35, color: 'pink', type: 'bandpass', freq0: Math.min(5200, freq * 3), q: 1.4, attack: 0.002 });
  }

  /** Footfall / landing impact coloured by the surface under the boot. */
  private footImpact(out: AudioNode, at: number, surface: FootstepSurface, loud: number, pan: number) {
    const r = 0.93 + Math.random() * 0.14; // pitch variation
    const thudGain = ({ grass: 0.022, earth: 0.04, gravel: 0.036, stone: 0.042, wood: 0.05, snow: 0.02, water: 0.02 } as Record<FootstepSurface, number>)[surface] * loud;
    this.thump({
      out, at, freq0: (surface === 'wood' ? 150 : 126) * r, freq1: (surface === 'wood' ? 92 : 58) * r,
      dur: surface === 'water' ? 0.14 : 0.1, gain: thudGain, attack: 0.004, pan,
    });
    switch (surface) {
      case 'grass':
        this.noiseShot({ out, at, dur: 0.085, gain: 0.02 * loud, color: 'pink', type: 'bandpass', freq0: 1700 * r, freq1: 2500 * r, q: 0.5, attack: 0.018, pan });
        this.noiseShot({ out, at, dur: 0.055, gain: 0.018 * loud, color: 'pink', lp: 540, attack: 0.005, pan });
        break;
      case 'earth':
        this.noiseShot({ out, at, dur: 0.075, gain: 0.026 * loud, color: 'pink', type: 'bandpass', freq0: 680 * r, freq1: 420 * r, q: 0.7, attack: 0.005, pan });
        this.noiseShot({ out, at: at + 0.016, dur: 0.04, gain: 0.008 * loud, color: 'white', type: 'bandpass', freq0: 1900, freq1: 1400, q: 1.0, attack: 0.004, pan: pan + 0.08 });
        break;
      case 'gravel':
        this.noiseShot({ out, at, dur: 0.07, gain: 0.026 * loud, color: 'white', type: 'bandpass', freq0: 1500 * r, freq1: 1000 * r, q: 0.65, attack: 0.004, pan });
        this.noiseShot({ out, at: at + 0.018, dur: 0.055, gain: 0.016 * loud, color: 'white', type: 'bandpass', freq0: 2500 * r, freq1: 1800 * r, q: 0.9, attack: 0.004, pan: pan - 0.06 });
        break;
      case 'stone':
        this.modal({ out, at, freqs: [185 * r, 295 * r, 438 * r, 870 * r, 1420 * r], decays: [0.09, 0.07, 0.045, 0.038, 0.026], gains: [0.03, 0.02, 0.01, 0.024, 0.016], gain: loud, attack: 0.003, pan, spread: 0.07 });
        this.noiseShot({ out, at, dur: 0.032, gain: 0.045 * loud, color: 'white', hp: 1200, type: 'bandpass', freq0: 2200 * r, freq1: 1500 * r, q: 1.1, attack: 0.002, pan });
        break;
      case 'wood':
        this.modal({ out, at, freqs: [148 * r, 232 * r, 358 * r, 610 * r, 960 * r], decays: [0.17, 0.12, 0.08, 0.055, 0.036], gains: [0.04, 0.027, 0.014, 0.028, 0.014], gain: loud, attack: 0.003, pan, spread: 0.06 });
        this.noiseShot({ out, at, dur: 0.05, gain: 0.015 * loud, color: 'pink', type: 'bandpass', freq0: 620, freq1: 420, q: 0.9, attack: 0.004, pan });
        break;
      case 'snow':
        this.noiseShot({ out, at, dur: 0.11, gain: 0.02 * loud, color: 'pink', type: 'bandpass', freq0: 880 * r, freq1: 620 * r, q: 0.55, attack: 0.02, pan });
        this.thump({ out, at: at + 0.025, freq0: 520, freq1: 380, dur: 0.07, gain: 0.006 * loud, attack: 0.01, pan });
        break;
      case 'water':
        this.noiseShot({ out, at, dur: 0.19, gain: 0.05 * loud, color: 'pink', type: 'bandpass', freq0: 950 * r, freq1: 1600 * r, q: 0.65, attack: 0.012, pan });
        this.noiseShot({ out, at: at + 0.02, dur: 0.1, gain: 0.022 * loud, color: 'white', hp: 1200, type: 'bandpass', freq0: 2600, freq1: 1900, q: 0.6, attack: 0.008, pan: -pan });
        this.thump({ out, at: at + 0.035, freq0: 460, freq1: 760, dur: 0.065, gain: 0.011 * loud, attack: 0.005, pan: pan + 0.1 });
        break;
    }
  }

  /** Tiny material crackle used by campfire and molten-arena ambience. */
  private spawnCrackle(bus: AudioNode, strength: number, kind: number) {
    if (!this.ready) return;
    const r = Math.random();
    if (kind === 1) {
      // molten core: low bubbling pops
      this.noiseShot({ out: bus, dur: 0.07 + r * 0.09, gain: 0.018 + r * 0.028, color: 'brown', type: 'bandpass', freq0: 240 + r * 260, freq1: 160 + r * 100, q: 0.9, attack: 0.006, pan: Math.random() * 1.4 - 0.7 });
      if (Math.random() < 0.4) this.thump({ out: bus, freq0: 190 + r * 80, freq1: 90, dur: 0.1, gain: 0.018 * strength, attack: 0.008, pan: Math.random() * 1.2 - 0.6 });
      return;
    }
    const pan = Math.random() * 1.2 - 0.6;
    if (r < 0.62) {
      this.noiseShot({ out: bus, dur: 0.018 + r * 0.05, gain: (0.018 + r * 0.03) * strength, color: 'white', hp: 1100, type: 'bandpass', freq0: 1900 + r * 1700, freq1: 1200 + r * 900, q: 1.3, attack: 0.002, pan });
    } else {
      this.noiseShot({ out: bus, dur: 0.1 + r * 0.08, gain: 0.022 * strength, color: 'pink', type: 'bandpass', freq0: 520 + r * 240, freq1: 300, q: 0.9, attack: 0.012, pan });
    }
  }
  private spawnBubble() {
    if (!this.ready) return;
    const f = 360 + Math.random() * 420;
    this.thump({ out: this.waterBubbleBus, freq0: f, freq1: f * 1.35, dur: 0.055 + Math.random() * 0.05, gain: 0.012 + Math.random() * 0.01, attack: 0.006, pan: Math.random() * 1.0 - 0.5 });
  }

  private bird(now: number) {
    const ctx = this.ctx!;
    const count = 2 + Math.floor(Math.random() * 2);
    const base = 1500 + Math.random() * 850;
    for (let i = 0; i < count; i++) {
      const t = now + i * (0.13 + Math.random() * 0.05);
      const o = ctx.createOscillator(); o.type = 'sine';
      const f = base * (0.86 + Math.random() * 0.3);
      o.frequency.setValueAtTime(f, t);
      o.frequency.exponentialRampToValueAtTime(f * (1.18 + Math.random() * 0.25), t + 0.065);
      o.frequency.exponentialRampToValueAtTime(f * 0.96, t + 0.135);
      const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.0065, t + 0.018);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
      o.connect(g); g.connect(this.exploreBus); o.start(t); o.stop(t + 0.18);
      this.noiseShot({ out: this.exploreBus, at: t + 0.02, dur: 0.06, gain: 0.0035, color: 'pink', type: 'bandpass', freq0: f * 1.5, q: 2.0, attack: 0.012, pan: Math.random() * 0.8 - 0.4 });
    }
  }

  // ---- Music voices -------------------------------------------------------
  private pluckNote(freq: number, gain: number, now: number, bus: AudioNode) {
    const ctx = this.ctx!;
    const out = ctx.createGain(); out.gain.value = 1; out.connect(bus);
    const send = ctx.createGain(); send.gain.value = 0.55; out.connect(send); send.connect(this.delay);
    this.modal({
      out, at: now, gain: gain * 1.15, attack: 0.005, spread: 0.03, glide: -0.004,
      freqs: [freq, freq * 2.003, freq * 3.005, freq * 4.01, freq * 5.02],
      gains: [1, 0.34, 0.16, 0.08, 0.04], decays: [1.9, 1.1, 0.75, 0.55, 0.4],
    });
    this.noiseShot({ out, at: now, dur: 0.035, gain: gain * 0.12, color: 'pink', type: 'bandpass', freq0: freq * 2, q: 1.5, attack: 0.002 });
  }
  private drum(power: number, startFreq: number, now: number, gain: number) {
    const ctx = this.ctx!;
    const o = ctx.createOscillator(); o.type = 'sine';
    o.frequency.setValueAtTime(startFreq, now); o.frequency.exponentialRampToValueAtTime(38, now + 0.28);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gain * power, now + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
    o.connect(g); g.connect(this.battleBus); o.start(now); o.stop(now + 0.45);
    this.noiseShot({ out: this.battleBus, at: now, dur: 0.16, gain: gain * 0.36 * power, color: 'pink', type: 'lowpass', freq0: 900, freq1: 200, q: 0.6, attack: 0.003 });
    this.noiseShot({ out: this.battleBus, at: now, dur: 0.04, gain: gain * 0.14 * power, color: 'white', type: 'bandpass', freq0: 1900, freq1: 1200, q: 0.8, attack: 0.002 });
  }
  private lowPulse(now: number, gain: number) {
    this.warmVoice(this.battleBus, now, 73.42, gain, 0.95, 0.06, 'triangle', 220);
    this.warmVoice(this.battleBus, now, 110, gain * 0.45, 0.9, 0.08, 'triangle', 260);
  }

  // ==========================================================================
  // Public SFX
  // ==========================================================================
  ui() {
    if (!this.ready) return;
    const out = this.sfxOut(0.04); const t = this.ctx!.currentTime;
    out.gain.value = 3.2;
    this.thump({ out, at: t, freq0: 210, freq1: 140, dur: 0.07, gain: 0.03, attack: 0.003 });
    this.noiseShot({ out, at: t, dur: 0.035, gain: 0.02, color: 'white', type: 'bandpass', freq0: 1700, freq1: 1200, q: 1.1, attack: 0.002 });
    this.modal({ out, at: t, freqs: [430, 690], decays: [0.05, 0.035], gains: [0.015, 0.009], attack: 0.002, spread: 0.1 });
  }
  uiToggle() {
    if (!this.ready) return;
    const out = this.sfxOut(0.03); const t = this.ctx!.currentTime;
    out.gain.value = 4.2;
    this.modal({ out, at: t, freqs: [248, 392], decays: [0.06, 0.045], gains: [0.022, 0.012], attack: 0.002, spread: 0.08 });
    this.noiseShot({ out, at: t, dur: 0.028, gain: 0.018, color: 'white', type: 'bandpass', freq0: 2100, freq1: 1600, q: 1.0, attack: 0.002 });
    this.thump({ out, at: t, freq0: 180, freq1: 120, dur: 0.05, gain: 0.022, attack: 0.003 });
  }
  uiBack() {
    if (!this.ready) return;
    const out = this.sfxOut(0.05); const t = this.ctx!.currentTime;
    out.gain.value = 4.0;
    this.modal({ out, at: t, freqs: [190, 292, 430], decays: [0.1, 0.075, 0.05], gains: [0.028, 0.018, 0.008], attack: 0.003, spread: 0.07 });
    this.noiseShot({ out, at: t, dur: 0.045, gain: 0.018, color: 'pink', type: 'bandpass', freq0: 950, freq1: 600, q: 0.9, attack: 0.003 });
  }
  uiLarge() {
    if (!this.ready) return;
    const out = this.sfxOut(0.28); const t = this.ctx!.currentTime;
    out.gain.value = 1.2;
    this.thump({ out, at: t, freq0: 88, freq1: 50, dur: 0.5, gain: 0.095, attack: 0.006 });
    this.noiseShot({ out, at: t, dur: 0.45, gain: 0.045, color: 'pink', type: 'bandpass', freq0: 420, freq1: 210, q: 0.65, attack: 0.025 });
    this.bell(out, 146.83, 0.065, t + 0.01, 1.9);
    this.modal({ out, at: t, freqs: [220, 330, 495], decays: [0.55, 0.38, 0.26], gains: [0.028, 0.017, 0.01], attack: 0.01, spread: 0.06 });
  }
  guideOpen() {
    if (!this.ready) return;
    const out = this.sfxOut(0.12); const t = this.ctx!.currentTime;
    out.gain.value = 4.8;
    this.noiseShot({ out, at: t, dur: 0.3, gain: 0.045, color: 'pink', type: 'bandpass', freq0: 480, freq1: 1800, q: 0.6, attack: 0.035, hold: 0.025 });
    this.modal({ out, at: t + 0.03, freqs: [296, 444, 660], decays: [0.12, 0.09, 0.06], gains: [0.017, 0.011, 0.007], attack: 0.005, spread: 0.08 });
  }
  guideClose() {
    if (!this.ready) return;
    const out = this.sfxOut(0.1); const t = this.ctx!.currentTime;
    out.gain.value = 4.6;
    this.noiseShot({ out, at: t, dur: 0.24, gain: 0.04, color: 'pink', type: 'bandpass', freq0: 1550, freq1: 430, q: 0.6, attack: 0.02, hold: 0.01 });
    this.modal({ out, at: t + 0.06, freqs: [222, 332], decays: [0.1, 0.07], gains: [0.018, 0.01], attack: 0.004, spread: 0.07 });
  }
  lockOn() {
    if (!this.ready) return;
    const out = this.sfxOut(0.2); const t = this.ctx!.currentTime;
    out.gain.value = 2.2;
    this.modal({ out, at: t, freqs: [392, 587.33, 784, 1174.66], decays: [0.38, 0.28, 0.2, 0.12], gains: [0.026, 0.018, 0.01, 0.006], attack: 0.006, spread: 0.04, glide: 0.008 });
    this.noiseShot({ out, at: t, dur: 0.12, gain: 0.018, color: 'pink', type: 'bandpass', freq0: 1700, freq1: 2400, q: 1.1, attack: 0.035 });
    this.thump({ out, at: t, freq0: 160, freq1: 108, dur: 0.09, gain: 0.028, attack: 0.004 });
  }
  lockOff() {
    if (!this.ready) return;
    const out = this.sfxOut(0.12); const t = this.ctx!.currentTime;
    out.gain.value = 2.2;
    this.modal({ out, at: t, freqs: [392, 293.66], decays: [0.22, 0.3], gains: [0.02, 0.024], attack: 0.005, spread: 0.04 });
    this.thump({ out, at: t, freq0: 150, freq1: 110, dur: 0.08, gain: 0.024, attack: 0.004 });
  }
  lockDenied() {
    if (!this.ready) return;
    const out = this.sfxOut(0.05); const t = this.ctx!.currentTime;
    out.gain.value = 3.0;
    this.modal({ out, at: t, freqs: [156, 234], decays: [0.09, 0.07], gains: [0.022, 0.013], attack: 0.003, spread: 0.05 });
    this.thump({ out, at: t, freq0: 130, freq1: 90, dur: 0.08, gain: 0.03, attack: 0.004 });
  }

  /** Footstep with real material: grass, earth, gravel, stone, wood, snow or water. */
  step(surface: FootstepSurface | boolean = 'earth', sprint = false) {
    if (!this.ready) return;
    const s: FootstepSurface = typeof surface === 'boolean' ? (surface ? 'water' : 'earth') : surface;
    const out = this.sfxOut(0.045);
    out.gain.value = this.surfaceTrim(s);
    const parity = this.stepParity++ & 1;
    const pan = (parity === 0 ? -1 : 1) * (sprint ? 0.16 : 0.1) + (Math.random() - 0.5) * 0.05;
    const loud = (sprint ? 1.32 : 1) * (0.86 + Math.random() * 0.26);
    this.footImpact(out, this.ctx!.currentTime, s, loud, pan);
  }

  /** Steel blade in motion: air mass + cloth + cold-metal shimmer; charged adds gold resonance. */
  swish(heavy = false, charged = false) {
    if (!this.ready) return;
    const out = this.sfxOut(0.13); const t = this.ctx!.currentTime;
    out.gain.value = heavy ? (charged ? 2.1 : 1.95) : 6.0;
    const dur = heavy ? 0.4 : 0.23;
    this.noiseShot({ out, at: t, dur: dur * 0.72, gain: heavy ? 0.036 : 0.026, color: 'pink', type: 'bandpass', freq0: 360, freq1: 880, q: 0.7, attack: 0.035, pan: -0.12 });
    this.noiseShot({ out, at: t + 0.012, dur, gain: heavy ? 0.105 : 0.07, color: 'pink', type: 'bandpass', freq0: heavy ? 210 : 320, freq1: heavy ? 520 : 980, q: 0.82, attack: 0.045, hold: 0.025, pan: -0.18 });
    this.noiseShot({ out, at: t + 0.026, dur: dur * 0.9, gain: heavy ? 0.075 : 0.05, color: 'white', type: 'bandpass', freq0: heavy ? 520 : 760, freq1: heavy ? 1150 : 1900, q: 1.1, attack: 0.04, hold: 0.012, pan: 0.2 });
    // cold steel singing quietly above the air rush
    this.noiseShot({ out, at: t + 0.028, dur: 0.2, gain: heavy ? 0.022 : 0.016, color: 'white', hp: 1400, type: 'bandpass', freq0: 2350, freq1: 3500, q: 2.1, attack: 0.03, pan: 0.12 });
    this.modal({ out, at: t + 0.02, freqs: heavy ? [1180, 1760, 2680] : [1520, 2280, 3320], decays: heavy ? [0.19, 0.14, 0.1] : [0.13, 0.1, 0.07], gains: [0.012, 0.008, 0.005], attack: 0.02, spread: 0.1, glide: 0.02 });
    if (heavy) {
      this.thump({ out, at: t + 0.02, freq0: 98, freq1: 54, dur: 0.3, gain: 0.07, attack: 0.02 });
      this.noiseShot({ out, at: t + 0.02, dur: 0.28, gain: 0.045, color: 'brown', lp: 170, attack: 0.03 });
    }
    if (charged) {
      const base = heavy ? 196 : 293.66;
      this.modal({
        out, at: t + 0.02, freqs: [base, base * 1.5, base * 2, base * 3], decays: [0.46, 0.38, 0.3, 0.22],
        gains: [0.04, 0.028, 0.018, 0.01], attack: 0.03, spread: 0.05, glide: 0.015,
      });
      this.noiseShot({ out, at: t + 0.03, dur: dur + 0.12, gain: 0.03, color: 'pink', type: 'bandpass', freq0: 700, freq1: 2350, q: 1.15, attack: 0.06, hold: 0.03, pan: 0.1 });
    }
  }

  /** Massive plated tail sweeping an arc: lower and heavier than the hunter's blade. */
  tailWhoosh() {
    if (!this.ready) return;
    const out = this.sfxOut(0.15); const t = this.ctx!.currentTime;
    out.gain.value = 2.7;
    this.noiseShot({ out, at: t, dur: 0.44, gain: 0.12, color: 'pink', type: 'bandpass', freq0: 140, freq1: 430, q: 0.75, attack: 0.07, hold: 0.035, pan: -0.2 });
    this.noiseShot({ out, at: t + 0.03, dur: 0.34, gain: 0.048, color: 'brown', type: 'bandpass', freq0: 320, freq1: 620, q: 1.0, attack: 0.05, hold: 0.02, pan: 0.22 });
    this.noiseShot({ out, at: t + 0.08, dur: 0.26, gain: 0.02, color: 'white', hp: 1500, type: 'bandpass', freq0: 1900, freq1: 1100, q: 1.4, attack: 0.05, pan: 0.1 });
    this.thump({ out, at: t + 0.02, freq0: 88, freq1: 42, dur: 0.34, gain: 0.07, attack: 0.03 });
    // dry scales / stone plating sliding past
    this.modal({ out, at: t + 0.1, freqs: [162, 244, 372], decays: [0.2, 0.15, 0.1], gains: [0.018, 0.012, 0.007], attack: 0.04, spread: 0.1 });
  }

  /** Steel greatsword meeting obsidian hide, with stone fracture, metal tang and embers. */
  hit(heavy = false, weak = false, crit = false) {
    if (!this.ready) return;
    const out = this.sfxOut(0.14); const t = this.ctx!.currentTime;
    out.gain.value = heavy ? 1.85 : 1.65;
    const H = heavy;
    this.thump({ out, at: t, freq0: H ? 108 : 92, freq1: H ? 36 : 44, dur: H ? 0.3 : 0.18, gain: H ? 0.2 : 0.13, attack: 0.004 });
    this.noiseShot({ out, at: t, dur: H ? 0.22 : 0.13, gain: H ? 0.105 : 0.065, color: 'brown', type: 'lowpass', freq0: H ? 520 : 420, freq1: H ? 170 : 220, q: 0.6, attack: 0.003 });
    // dense stone/obsidian shell cracking under the edge
    this.noiseShot({ out, at: t, dur: H ? 0.115 : 0.075, gain: H ? 0.07 : 0.048, color: 'white', type: 'bandpass', freq0: H ? 560 : 680, freq1: H ? 260 : 360, q: 0.9, attack: 0.002, pan: 0.1 });
    this.noiseShot({ out, at: t, dur: 0.032, gain: H ? 0.034 : 0.024, color: 'white', hp: 900, type: 'bandpass', freq0: 2200, freq1: 1600, q: 1.0, attack: 0.001, pan: 0.2 });
    // the blue-steel blade answers with inharmonic steel partials
    const steelF = H ? [620, 945, 1360, 1890, 2570, 3360] : [760, 1130, 1620, 2280, 3020];
    const steelD = H ? [0.23, 0.19, 0.16, 0.13, 0.1, 0.08] : [0.15, 0.12, 0.1, 0.08, 0.06];
    const steelG = H ? [0.048, 0.041, 0.033, 0.027, 0.019, 0.012] : [0.031, 0.026, 0.021, 0.016, 0.009];
    this.modal({ out, at: t + 0.002, freqs: steelF, decays: steelD, gains: steelG, attack: 0.002, spread: 0.085, pan: 0.16, glide: 0.025 });
    // obsidian body resonance
    this.modal({ out, at: t, freqs: H ? [158, 238, 372] : [178, 262, 404], decays: H ? [0.22, 0.17, 0.12] : [0.13, 0.1, 0.07], gains: H ? [0.034, 0.025, 0.017] : [0.023, 0.017, 0.011], attack: 0.003, spread: 0.05 });
    if (weak) {
      this.modal({ out, at: t + 0.004, freqs: [1740, 2460, 3120], decays: [0.19, 0.15, 0.11], gains: [0.022, 0.016, 0.011], attack: 0.002, spread: 0.06, pan: 0.12 });
      this.noiseShot({ out, at: t + 0.012, dur: 0.13, gain: 0.027, color: 'white', hp: 1200, type: 'bandpass', freq0: 2100, freq1: 1300, q: 1.2, attack: 0.004, pan: 0.14 });
    }
    if (crit) {
      this.thump({ out, at: t, freq0: 142, freq1: 42, dur: 0.24, gain: 0.05, attack: 0.003 });
      this.modal({ out, at: t + 0.003, freqs: [1980, 2790, 3940, 4980], decays: [0.22, 0.18, 0.13, 0.09], gains: [0.022, 0.016, 0.011, 0.007], attack: 0.002, spread: 0.07, pan: 0.14 });
      // a breath of ember sizzle from the cracked core
      this.noiseShot({ out, at: t + 0.035, dur: 0.24, gain: 0.022, color: 'white', hp: 2200, type: 'bandpass', freq0: 3900, freq1: 2400, q: 1.5, attack: 0.02, hold: 0.02, pan: -0.1 });
    }
  }

  /** Boss slam into the rune-stone arena: sub, stone crack, rolling rubble. */
  slam() {
    if (!this.ready) return;
    const out = this.sfxOut(0.24); const t = this.ctx!.currentTime;
    out.gain.value = 1.6;
    this.thump({ out, at: t, freq0: 74, freq1: 27, dur: 0.85, gain: 0.3, attack: 0.004 });
    this.noiseShot({ out, at: t, dur: 0.68, gain: 0.19, color: 'brown', type: 'lowpass', freq0: 180, freq1: 70, q: 0.6, attack: 0.004 });
    this.noiseShot({ out, at: t, dur: 0.44, gain: 0.125, color: 'white', type: 'bandpass', freq0: 300, freq1: 110, q: 0.8, attack: 0.005, pan: -0.1 });
    this.modal({ out, at: t, freqs: [82, 123, 186, 275], decays: [0.5, 0.4, 0.3, 0.2], gains: [0.055, 0.04, 0.026, 0.015], attack: 0.005, spread: 0.08 });
    this.noiseShot({ out, at: t + 0.07, dur: 0.5, gain: 0.018, color: 'white', hp: 1800, type: 'bandpass', freq0: 2600, freq1: 1300, q: 1.0, attack: 0.03, pan: 0.15 });
    for (let i = 0; i < 5; i++) {
      this.noiseShot({
        out, at: t + 0.13 + i * 0.11 + Math.random() * 0.04, dur: 0.06 + Math.random() * 0.05,
        gain: 0.018 + Math.random() * 0.014, color: 'white', type: 'bandpass', freq0: 1300 + Math.random() * 900, freq1: 800, q: 1.1,
        attack: 0.004, pan: Math.random() * 1.2 - 0.6,
      });
    }
  }

  /** Burning-floor ember bursts: shorter, airier and crackling, unlike the stone slam. */
  emberBurst() {
    if (!this.ready) return;
    const out = this.sfxOut(0.16); const t = this.ctx!.currentTime;
    out.gain.value = 2.2;
    this.thump({ out, at: t, freq0: 82, freq1: 34, dur: 0.28, gain: 0.13, attack: 0.004 });
    this.noiseShot({ out, at: t, dur: 0.36, gain: 0.125, color: 'pink', type: 'bandpass', freq0: 300, freq1: 820, q: 0.6, attack: 0.035, hold: 0.03, pan: -0.08 });
    this.noiseShot({ out, at: t + 0.01, dur: 0.4, gain: 0.075, color: 'brown', type: 'lowpass', freq0: 420, freq1: 150, q: 0.6, attack: 0.03, pan: 0.08 });
    this.noiseShot({ out, at: t + 0.015, dur: 0.12, gain: 0.032, color: 'white', hp: 1600, type: 'bandpass', freq0: 3000, freq1: 1900, q: 1.1, attack: 0.02 });
    for (let i = 0; i < 4; i++) {
      this.noiseShot({
        out, at: t + 0.035 + i * 0.065 + Math.random() * 0.03, dur: 0.03 + Math.random() * 0.04,
        gain: 0.02 + Math.random() * 0.014, color: 'white', hp: 1500, type: 'bandpass', freq0: 2300 + Math.random() * 1300,
        freq1: 1500, q: 1.4, attack: 0.003, pan: Math.random() * 1.2 - 0.6,
      });
    }
  }

  /** Heavy obsidian footfall for the boss's chase (follows the dust puffs). */
  bossStep() {
    if (!this.ready) return;
    const out = this.sfxOut(0.14); const t = this.ctx!.currentTime;
    out.gain.value = 2.4;
    this.thump({ out, at: t, freq0: 66, freq1: 35, dur: 0.36, gain: 0.095, attack: 0.01, pan: Math.random() * 0.2 - 0.1 });
    this.noiseShot({ out, at: t, dur: 0.22, gain: 0.04, color: 'brown', type: 'lowpass', freq0: 300, freq1: 120, q: 0.6, attack: 0.01 });
    this.modal({ out, at: t, freqs: [98, 147, 221], decays: [0.26, 0.2, 0.14], gains: [0.022, 0.016, 0.01], attack: 0.006, spread: 0.06 });
  }

  /** The Emberhorn's obsidian vocal tract: sub chest, soft-distorted growl, throat noise. */
  roar(long = true) {
    if (!this.ready) return;
    const ctx = this.ctx!, now = ctx.currentTime, out = this.sfxOut(0.26);
    out.gain.value = long ? 1.2 : 1.35;
    const dur = long ? 1.65 : 0.72;
    const attack = long ? 0.1 : 0.05;
    const hold = dur * (long ? 0.32 : 0.2);
    // chest sub
    this.thump({ out, at: now + 0.015, freq0: long ? 34 : 48, freq1: long ? 52 : 68, dur: dur * 1.05, gain: long ? 0.17 : 0.1, attack, hold, pan: 0 });
    // growl bus with soft saturation and a slow vocal fold flutter
    const growl = ctx.createGain();
    growl.gain.setValueAtTime(0.0001, now);
    growl.gain.linearRampToValueAtTime(0.15, now + attack);
    growl.gain.setValueAtTime(0.135, now + attack + hold);
    growl.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    const voiceMix = ctx.createGain(); voiceMix.gain.value = 1;
    const shaper = ctx.createWaveShaper(); shaper.curve = softCurve(1.8);
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 0.9;
    lp.frequency.setValueAtTime(200, now);
    lp.frequency.exponentialRampToValueAtTime(long ? 700 : 840, now + dur * 0.28);
    lp.frequency.exponentialRampToValueAtTime(260, now + dur);
    voiceMix.connect(shaper); shaper.connect(lp); lp.connect(growl); growl.connect(out);
    const voices: Array<[number, number, number, number, OscillatorType]> = long
      ? [[43, 61, 52, 0.55, 'triangle'], [65.4, 92.5, 72, 0.32, 'triangle'], [88, 119, 96, 0.17, 'sine'], [110, 147, 122, 0.08, 'sine']]
      : [[56, 78, 66, 0.5, 'triangle'], [84, 112, 90, 0.26, 'triangle'], [112, 144, 118, 0.12, 'sine']];
    for (const [f0, f1, f2, level, type] of voices) {
      const o = ctx.createOscillator(); o.type = type;
      o.frequency.setValueAtTime(f0, now);
      o.frequency.exponentialRampToValueAtTime(f1, now + dur * 0.28);
      o.frequency.exponentialRampToValueAtTime(f2, now + dur);
      const g = ctx.createGain(); g.gain.value = level;
      o.connect(g); g.connect(voiceMix); o.start(now); o.stop(now + dur + 0.1);
    }
    const flutter = ctx.createOscillator(); flutter.type = 'sine'; flutter.frequency.setValueAtTime(27, now); flutter.frequency.linearRampToValueAtTime(38, now + dur * 0.3); flutter.frequency.linearRampToValueAtTime(25, now + dur);
    const flutterGain = ctx.createGain(); flutterGain.gain.value = 0.24;
    flutter.connect(flutterGain); flutterGain.connect(voiceMix.gain); flutter.start(now); flutter.stop(now + dur + 0.1);
    // throat and breath noise
    this.noiseShot({ out, at: now, dur, gain: 0.06, color: 'pink', type: 'bandpass', freq0: 500, freq1: 310, q: 0.9, attack, hold, pan: 0 });
    this.noiseShot({ out, at: now + 0.02, dur: dur * 0.95, gain: 0.03, color: 'pink', type: 'bandpass', freq0: 820, freq1: 560, q: 1.25, attack: attack + 0.02, hold, pan: 0.06 });
    this.noiseShot({ out, at: now + 0.05, dur: dur * 0.82, gain: 0.02, color: 'white', type: 'bandpass', freq0: 1500, freq1: 900, q: 1.2, attack: 0.1, hold: dur * 0.14, pan: -0.16 });
    this.noiseShot({ out, at: now, dur: dur + 0.3, gain: 0.055, color: 'brown', type: 'lowpass', freq0: 160, freq1: 90, q: 0.6, attack: 0.15, hold: dur * 0.2, pan: 0 });
    if (long) {
      for (let i = 0; i < 3; i++) {
        this.noiseShot({ out, at: now + dur * 0.5 + i * 0.17 + Math.random() * 0.08, dur: 0.045, gain: 0.012, color: 'white', hp: 1500, type: 'bandpass', freq0: 2400, freq1: 1600, q: 1.3, attack: 0.004, pan: Math.random() * 0.8 - 0.4 });
      }
    }
  }

  /** Emberhorn breath: flapping flame bed, low roar, random crackle and steam. */
  fire(duration = 1.85) {
    if (!this.ready) return;
    const dur = Math.max(0.6, duration);
    const ctx = this.ctx!, now = ctx.currentTime, out = this.sfxOut(0.16);
    out.gain.value = 2.2;
    // ignition breath
    this.noiseShot({ out, at: now, dur: 0.32, gain: 0.105, color: 'pink', type: 'bandpass', freq0: 280, freq1: 880, q: 0.55, attack: 0.045, hold: 0.03, pan: -0.1 });
    // sustained flame body, sitting under the fire light
    this.noiseShot({ out, at: now + 0.02, dur, gain: 0.072, color: 'pink', type: 'bandpass', freq0: 420, freq1: 640, q: 0.55, attack: 0.14, hold: Math.max(0.05, dur - 0.36), pan: -0.12 });
    this.noiseShot({ out, at: now + 0.03, dur, gain: 0.05, color: 'pink', type: 'bandpass', freq0: 900, freq1: 1260, q: 0.7, attack: 0.18, hold: Math.max(0.05, dur - 0.4), pan: 0.16 });
    this.noiseShot({ out, at: now, dur: dur + 0.25, gain: 0.08, color: 'brown', type: 'lowpass', freq0: 240, freq1: 140, q: 0.5, attack: 0.15, hold: dur * 0.55, pan: 0 });
    this.thump({ out, at: now + 0.06, freq0: 68, freq1: 44, dur: dur + 0.1, gain: 0.05, attack: 0.2, hold: dur * 0.4 });
    // overlapping flapping flame tongues
    const bursts = Math.max(5, Math.round(dur / 0.17));
    for (let i = 0; i < bursts; i++) {
      const at = now + 0.08 + (i / bursts) * dur * 0.88 + Math.random() * 0.035;
      this.noiseShot({
        out, at, dur: 0.22 + Math.random() * 0.1, gain: 0.03 + Math.random() * 0.022, color: 'pink', type: 'bandpass',
        freq0: 540 + Math.random() * 220, freq1: 760 + Math.random() * 280, q: 0.62, attack: 0.06, hold: 0.02,
        pan: Math.random() * 1.6 - 0.8,
      });
    }
    // crackles & low flumps
    const pops = Math.floor(dur * 7);
    for (let i = 0; i < pops; i++) {
      this.noiseShot({
        out, at: now + 0.1 + Math.random() * dur * 0.86, dur: 0.02 + Math.random() * 0.045,
        gain: 0.01 + Math.random() * 0.018, color: 'white', hp: 1500, type: 'bandpass', freq0: 1900 + Math.random() * 2000, freq1: 1400, q: 1.3,
        attack: 0.002, pan: Math.random() * 1.4 - 0.7,
      });
    }
    for (let i = 0; i < 2; i++) this.noiseShot({ out, at: now + 0.2 + Math.random() * dur * 0.6, dur: 0.14, gain: 0.045, color: 'brown', type: 'bandpass', freq0: 300, freq1: 180, q: 0.9, attack: 0.02, pan: Math.random() * 0.8 - 0.4 });
    // steam shedding off the edges
    this.noiseShot({ out, at: now + dur * 0.64, dur: 0.42, gain: 0.015, color: 'white', hp: 2800, type: 'bandpass', freq0: 3400, freq1: 2600, q: 0.6, attack: 0.1, hold: 0.05, pan: 0.1 });
  }

  /** Charge threshold accents: soft glass/air at start, warm tuned resonance as it locks in. */
  chargeTick(level: number) {
    if (!this.ready) return;
    const out = this.sfxOut(0.18); const t = this.ctx!.currentTime;
    const stage = Math.round(clamp01(level) * 3);
    out.gain.value = stage === 0 ? 2.5 : stage === 3 ? 1.5 : 2.3;
    if (stage === 0) {
      this.noiseShot({ out, at: t, dur: 0.4, gain: 0.028, color: 'pink', type: 'bandpass', freq0: 260, freq1: 900, q: 1.0, attack: 0.08, pan: -0.1 });
      this.thump({ out, at: t, freq0: 76, freq1: 56, dur: 0.24, gain: 0.026, attack: 0.02 });
      this.modal({ out, at: t + 0.02, freqs: [196, 293.66], decays: [0.34, 0.28], gains: [0.018, 0.011], attack: 0.02, spread: 0.05 });
      return;
    }
    const mult = stage === 1 ? 1 : stage === 2 ? 1.12246 : 1.33484;
    const base = [196, 293.66, 392, 587.33].map(f => f * mult);
    this.modal({
      out, at: t, freqs: base, decays: stage === 3 ? [0.85, 0.7, 0.55, 0.42] : [0.45, 0.38, 0.3, 0.22],
      gains: stage === 3 ? [0.04, 0.03, 0.022, 0.013] : [0.025, 0.019, 0.013, 0.008],
      attack: stage === 3 ? 0.012 : 0.028, spread: 0.05, glide: -0.008,
    });
    if (stage === 3) {
      this.thump({ out, at: t, freq0: 98, freq1: 65, dur: 0.45, gain: 0.055, attack: 0.02 });
      this.noiseShot({ out, at: t, dur: 0.46, gain: 0.022, color: 'pink', type: 'bandpass', freq0: 900, freq1: 2200, q: 1.1, attack: 0.07, hold: 0.04, pan: 0.08 });
    } else {
      this.noiseShot({ out, at: t, dur: 0.24, gain: 0.013, color: 'pink', type: 'bandpass', freq0: 500, freq1: 1500, q: 1.1, attack: 0.05 });
    }
  }

  /** Body tuck at the start of a roll: leather, cloth and a soft harness rattle. */
  roll(surface: FootstepSurface = 'earth', duration = 0.48) {
    if (!this.ready) return;
    const out = this.sfxOut(0.1); const t = this.ctx!.currentTime;
    out.gain.value = 2.6;
    this.noiseShot({ out, at: t, dur: 0.28, gain: 0.05, color: 'pink', type: 'bandpass', freq0: 360, freq1: 820, q: 0.7, attack: 0.03, hold: 0.02, pan: -0.12 });
    this.noiseShot({ out, at: t + 0.015, dur: 0.2, gain: 0.02, color: 'white', type: 'bandpass', freq0: 470, freq1: 590, q: 4.2, attack: 0.025, pan: 0.1 });
    this.modal({ out, at: t + 0.02, freqs: [218, 334, 512], decays: [0.1, 0.075, 0.05], gains: [0.017, 0.011, 0.006], attack: 0.004, spread: 0.08 });
    this.thump({ out, at: t, freq0: 92, freq1: 58, dur: 0.13, gain: 0.05, attack: 0.012 });
    // Four overlapping scrapes read as the body rolling over the ground.
    const bursts = 4;
    const gritGain = surface === 'gravel' || surface === 'stone' ? 0.022 : surface === 'wood' ? 0.014 : surface === 'grass' || surface === 'snow' ? 0.012 : surface === 'water' ? 0.02 : 0.016;
    for (let i = 0; i < bursts; i++) {
      const at = t + 0.04 + (i / bursts) * duration * 0.78;
      const pan = (i % 2 === 0 ? -1 : 1) * 0.14;
      this.noiseShot({ out, at, dur: 0.15, gain: 0.032 - i * 0.003, color: 'pink', type: 'bandpass', freq0: 420 + Math.random() * 160, freq1: 760 + Math.random() * 200, q: 0.66, attack: 0.035, hold: 0.015, pan });
      this.thump({ out, at, freq0: 82 - i * 3, freq1: 48, dur: 0.11, gain: 0.03, attack: 0.012, pan });
      if (surface === 'wood') this.modal({ out, at, freqs: [146, 229, 354], decays: [0.14, 0.1, 0.07], gains: [0.02, 0.013, 0.007], attack: 0.004, spread: 0.06, pan });
      else this.noiseShot({ out, at, dur: 0.075, gain: gritGain, color: 'white', type: 'bandpass', freq0: 1100 + Math.random() * 700, freq1: 800, q: 0.9, attack: 0.01, pan: -pan });
    }
    if (surface === 'water') this.noiseShot({ out, at: t + 0.11, dur: 0.25, gain: 0.04, color: 'pink', type: 'bandpass', freq0: 800, freq1: 1400, q: 0.65, attack: 0.03, pan: 0.1 });
  }
  /** Compact landing beat with a material-matched puff of dust/splash. */
  rollLand(surface: FootstepSurface = 'earth') {
    if (!this.ready) return;
    const out = this.sfxOut(0.08); const t = this.ctx!.currentTime;
    out.gain.value = this.landTrim(surface);
    this.footImpact(out, t, surface, 1.5, 0.02);
    this.thump({ out, at: t, freq0: 78, freq1: 46, dur: 0.16, gain: 0.035, attack: 0.006 });
    this.noiseShot({ out, at: t, dur: 0.2, gain: 0.03, color: 'pink', type: 'bandpass', freq0: 300, freq1: 620, q: 0.6, attack: 0.02, hold: 0.015, pan: -0.05 });
    this.noiseShot({ out, at: t + 0.015, dur: 0.16, gain: 0.014, color: 'white', type: 'bandpass', freq0: 520, freq1: 610, q: 3.8, attack: 0.02, pan: 0.08 });
  }

  /** Leather-and-cloth hit on the hunter; no piercing tone. */
  hurt() {
    if (!this.ready) return;
    const out = this.sfxOut(0.1); const t = this.ctx!.currentTime;
    out.gain.value = 1.8;
    this.thump({ out, at: t, freq0: 112, freq1: 54, dur: 0.18, gain: 0.11, attack: 0.004 });
    this.noiseShot({ out, at: t, dur: 0.16, gain: 0.05, color: 'pink', type: 'bandpass', freq0: 720, freq1: 330, q: 0.75, attack: 0.005, pan: -0.08 });
    this.noiseShot({ out, at: t + 0.01, dur: 0.16, gain: 0.028, color: 'pink', type: 'bandpass', freq0: 560, freq1: 800, q: 0.9, attack: 0.025, pan: 0.1 });
    this.modal({ out, at: t + 0.004, freqs: [208, 342, 522, 716], decays: [0.1, 0.08, 0.06, 0.045], gains: [0.022, 0.015, 0.009, 0.005], attack: 0.003, spread: 0.08 });
    this.noiseShot({ out, at: t + 0.004, dur: 0.03, gain: 0.02, color: 'white', hp: 1300, type: 'bandpass', freq0: 1900, freq1: 1500, q: 1.1, attack: 0.002 });
  }
  damagePlayer() { this.hurt(); }

  /** Potion is uncorked and swirled at the start of the 0.78s drink animation. */
  healDraw() {
    if (!this.ready) return;
    const out = this.sfxOut(0.06); const t = this.ctx!.currentTime;
    out.gain.value = 3.0;
    this.thump({ out, at: t, freq0: 300, freq1: 430, dur: 0.1, gain: 0.028, attack: 0.006 });
    this.noiseShot({ out, at: t, dur: 0.16, gain: 0.024, color: 'pink', type: 'bandpass', freq0: 680, freq1: 340, q: 0.8, attack: 0.02 });
    this.modal({ out, at: t + 0.01, freqs: [720, 1080, 1580], decays: [0.2, 0.14, 0.1], gains: [0.014, 0.01, 0.006], attack: 0.004, spread: 0.06 });
  }
  /** The potion's golden-jade burst: warm release plus ascending bronze/glass notes. */
  heal() {
    if (!this.ready) return;
    const out = this.sfxOut(0.26); const t = this.ctx!.currentTime;
    out.gain.value = 1.6;
    this.thump({ out, at: t, freq0: 165, freq1: 82, dur: 0.3, gain: 0.045, attack: 0.012 });
    this.noiseShot({ out, at: t, dur: 0.42, gain: 0.03, color: 'pink', type: 'bandpass', freq0: 520, freq1: 1700, q: 0.65, attack: 0.06, hold: 0.04, pan: -0.05 });
    this.noiseShot({ out, at: t + 0.03, dur: 0.34, gain: 0.012, color: 'white', hp: 2000, type: 'bandpass', freq0: 2800, freq1: 3600, q: 1.2, attack: 0.09, hold: 0.04, pan: 0.12 });
    [293.66, 369.99, 440, 587.33, 739.99].forEach((f, i) => this.bell(out, f, 0.032 - i * 0.0025, t + i * 0.085, 0.8 + i * 0.05));
    this.modal({ out, at: t + 0.01, freqs: [880, 1320, 1760], decays: [0.5, 0.36, 0.26], gains: [0.016, 0.011, 0.007], attack: 0.006, spread: 0.05 });
  }
  /** Ember crystal flower: a small glassy bloom with a leafy brush. */
  pickup() {
    if (!this.ready) return;
    const out = this.sfxOut(0.22); const t = this.ctx!.currentTime;
    out.gain.value = 1.8;
    this.noiseShot({ out, at: t, dur: 0.12, gain: 0.02, color: 'pink', type: 'bandpass', freq0: 1700, freq1: 2800, q: 0.6, attack: 0.02, pan: -0.08 });
    this.bell(out, 880, 0.032, t + 0.01, 0.7);
    this.modal({ out, at: t + 0.09, freqs: [1174.66, 1762, 2349.32], decays: [0.5, 0.36, 0.24], gains: [0.035, 0.022, 0.012], attack: 0.004, spread: 0.07 });
    this.thump({ out, at: t, freq0: 280, freq1: 420, dur: 0.08, gain: 0.016, attack: 0.008 });
  }
  notify() {
    if (!this.ready) return;
    const out = this.sfxOut(0.25); const t = this.ctx!.currentTime;
    out.gain.value = 2.4;
    this.bell(out, 587.33, 0.026, t, 1.1);
    this.bell(out, 880, 0.016, t + 0.15, 1.0);
  }

  /** Emberhorn horns shattering: snap, sub drop, falling bone/obsidian shards. */
  hornBreak() {
    if (!this.ready) return;
    const out = this.sfxOut(0.25); const t = this.ctx!.currentTime;
    out.gain.value = 1.5;
    this.thump({ out, at: t, freq0: 104, freq1: 34, dur: 0.62, gain: 0.23, attack: 0.004 });
    this.noiseShot({ out, at: t, dur: 0.7, gain: 0.13, color: 'brown', type: 'lowpass', freq0: 360, freq1: 110, q: 0.6, attack: 0.004 });
    // dry snap of bone/horn dense enough to crack
    this.noiseShot({ out, at: t, dur: 0.1, gain: 0.115, color: 'white', type: 'bandpass', freq0: 1200, freq1: 700, q: 0.7, attack: 0.002, pan: 0.05 });
    this.noiseShot({ out, at: t, dur: 0.07, gain: 0.06, color: 'white', hp: 1600, type: 'bandpass', freq0: 2500, freq1: 1700, q: 1.0, attack: 0.002 });
    this.modal({ out, at: t, freqs: [232, 348, 522, 786], decays: [0.42, 0.34, 0.26, 0.18], gains: [0.045, 0.033, 0.022, 0.013], attack: 0.004, spread: 0.08, glide: 0.02 });
    // shards falling: small tuned pings, scattered in time and stereo
    for (let i = 0; i < 10; i++) {
      const at = t + 0.04 + i * 0.045 + Math.random() * 0.05;
      const f = 760 + Math.random() * 1700;
      this.modal({ out, at, freqs: [f, f * 1.47, f * 2.13], decays: [0.16 + Math.random() * 0.14, 0.11, 0.07], gains: [0.016 + Math.random() * 0.012, 0.011, 0.006], attack: 0.003, spread: 0.12, pan: Math.random() * 1.3 - 0.65 });
    }
    this.noiseShot({ out, at: t + 0.28, dur: 0.5, gain: 0.024, color: 'white', type: 'bandpass', freq0: 1500, freq1: 600, q: 0.6, attack: 0.08, hold: 0.06, pan: 0.1 });
    // a pained, low huff under the debris
    this.warmVoice(out, t + 0.04, 64, 0.035, 0.6, 0.06, 'triangle', 300);
  }

  defeat() {
    if (!this.ready) return;
    const out = this.sfxOut(0.32); const t = this.ctx!.currentTime;
    this.thump({ out, at: t + 0.35, freq0: 80, freq1: 32, dur: 1.6, gain: 0.13, attack: 0.02 });
    this.warmVoice(out, t, 146.83, 0.045, 2.8, 0.25, 'triangle', 420);
    this.warmVoice(out, t + 0.28, 110, 0.04, 2.6, 0.3, 'triangle', 380);
    this.warmVoice(out, t + 0.56, 82.41, 0.04, 2.7, 0.35, 'triangle', 340);
    [293.66, 261.63, 220, 146.83].forEach((f, i) => this.bell(out, f, 0.048, t + i * 0.28, 2.5));
  }
  victory() {
    if (!this.ready) return;
    const out = this.sfxOut(0.32); const t = this.ctx!.currentTime;
    out.gain.value = 1.25;
    this.thump({ out, at: t, freq0: 86, freq1: 44, dur: 0.8, gain: 0.11, attack: 0.006 });
    this.warmVoice(out, t, 73.42, 0.05, 3.2, 0.25, 'triangle', 320);
    this.warmVoice(out, t, 110, 0.034, 3.0, 0.3, 'triangle', 420);
    this.warmVoice(out, t + 0.34, 146.83, 0.03, 2.6, 0.3, 'triangle', 480);
    [293.66, 369.99, 440, 587.33, 739.99, 880].forEach((f, i) => {
      this.bell(out, f, 0.05, t + 0.1 + i * 0.15, 2.6 - i * 0.1);
      this.bell(out, f * 0.5, 0.022, t + 0.1 + i * 0.15, 2.8 - i * 0.08);
    });
  }
  whooshAir() {
    if (!this.ready) return;
    const out = this.sfxOut(0.12); const t = this.ctx!.currentTime;
    out.gain.value = 2.0;
    this.noiseShot({ out, at: t, dur: 0.65, gain: 0.06, color: 'pink', type: 'bandpass', freq0: 280, freq1: 900, q: 0.55, attack: 0.12, hold: 0.05, pan: -0.1 });
  }
}
