import { clamp, clamp01, TAU } from './Utils';

type Scene = 'title' | 'explore' | 'battle' | 'paused' | 'victory' | 'defeat' | 'silent';

/**
 * Fully procedural audio: no external music or sound files.
 * A gentle evolving score sits under exploration; battle adds drums and a
 * low brass pulse, while every combat beat is synthesized on demand.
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
  private delay!: DelayNode;
  private noiseBuffer!: AudioBuffer;
  private scene: Scene = 'silent';
  private nextPluck = 0;
  private nextDrum = 0;
  private nextWild = 0;
  private nextHeartbeat = 0;
  private drumIndex = 0;
  private pluckIndex = 0;
  private musicVolume = 0.7;
  private sfxVolume = 0.8;
  private muted = false;
  ready = false;
  private scale = [293.66, 349.23, 392.0, 440.0, 523.25, 587.33];
  private melody = [0, 2, 1, 3, -1, 2, 4, 3, 1, 0, -1, 2, 5, 3, 2, 1];

  async init() {
    if (this.ready) {
      if (this.ctx?.state === 'suspended') await this.ctx.resume().catch(() => undefined);
      return;
    }
    try {
      const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return;
      const ctx = new Ctor();
      this.ctx = ctx;
      const master = ctx.createGain();
      master.gain.value = 0.82;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -16;
      comp.knee.value = 22;
      comp.ratio.value = 4;
      comp.attack.value = 0.006;
      comp.release.value = 0.24;
      master.connect(comp);
      comp.connect(ctx.destination);
      this.master = master;

      this.sfxBus = ctx.createGain();
      this.sfxBus.gain.value = this.sfxVolume;
      this.sfxBus.connect(master);
      this.musicBus = ctx.createGain();
      this.musicBus.gain.value = this.musicVolume;
      this.musicBus.connect(master);

      // reverb
      const reverb = ctx.createConvolver();
      const len = Math.floor(ctx.sampleRate * 3.2);
      const ir = ctx.createBuffer(2, len, ctx.sampleRate);
      for (let c = 0; c < 2; c++) {
        const d = ir.getChannelData(c);
        for (let i = 0; i < len; i++) {
          d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.7);
        }
      }
      reverb.buffer = ir;
      const wet = ctx.createGain();
      wet.gain.value = 0.3;
      reverb.connect(wet);
      wet.connect(master);
      (this as unknown as { reverb: ConvolverNode }).reverb = reverb;

      // Noise buffer shared by wind, weapons, drums and creature vocals.
      const nlen = Math.floor(ctx.sampleRate * 2);
      const nb = ctx.createBuffer(1, nlen, ctx.sampleRate);
      const nd = nb.getChannelData(0);
      let last = 0;
      for (let i = 0; i < nlen; i++) {
        const white = Math.random() * 2 - 1;
        last = (last + 0.02 * white) / 1.02;
        nd[i] = white * 0.75 + last * 2.4;
      }
      this.noiseBuffer = nb;

      // wind bed
      const wind = ctx.createBufferSource();
      wind.buffer = nb;
      wind.loop = true;
      const wf = ctx.createBiquadFilter();
      wf.type = 'lowpass'; wf.frequency.value = 460; wf.Q.value = 0.5;
      const wg = ctx.createGain(); wg.gain.value = 0.055;
      wind.connect(wf); wf.connect(wg); wg.connect(master);
      const lfo = ctx.createOscillator(); lfo.frequency.value = 0.08;
      const lfoG = ctx.createGain(); lfoG.gain.value = 180;
      lfo.connect(lfoG); lfoG.connect(wf.frequency);
      wind.start(); lfo.start();
      this.windGain = wg;

      // deep, slow pad
      const padFilter = ctx.createBiquadFilter();
      padFilter.type = 'lowpass'; padFilter.frequency.value = 520; padFilter.Q.value = 0.7;
      const padGain = ctx.createGain(); padGain.gain.value = 0.052;
      padFilter.connect(padGain);
      padGain.connect(this.musicBus);
      padGain.connect(reverb);
      this.padGain = padGain; this.padFilter = padFilter;
      const voices: Array<[number, OscillatorType, number, number]> = [
        [73.42, 'sawtooth', 0.22, 1], [110.0, 'triangle', 0.24, 2], [146.83, 'sine', 0.18, 3], [220.0, 'triangle', 0.11, 4],
      ];
      for (const [freq, type, level, detuneStep] of voices) {
        const o = ctx.createOscillator();
        o.type = type;
        o.frequency.value = freq;
        o.detune.value = (detuneStep - 2.5) * 3.2;
        const g = ctx.createGain(); g.gain.value = level;
        o.connect(g); g.connect(padFilter);
        o.start();
        const swell = ctx.createOscillator(); swell.frequency.value = 0.035 + detuneStep * 0.011;
        const sg = ctx.createGain(); sg.gain.value = level * 0.35;
        swell.connect(sg); sg.connect(g.gain); swell.start();
      }

      // exploration bus + delay echo
      const exp = ctx.createGain(); exp.gain.value = 1;
      exp.connect(this.musicBus);
      this.exploreBus = exp;
      const delay = ctx.createDelay(1.2); delay.delayTime.value = 0.43;
      const fb = ctx.createGain(); fb.gain.value = 0.28;
      const delayOut = ctx.createGain(); delayOut.gain.value = 0.34;
      delay.connect(fb); fb.connect(delay); delay.connect(delayOut); delayOut.connect(exp);
      delayOut.connect(reverb);
      this.delay = delay;

      // battle bus
      const battle = ctx.createGain(); battle.gain.value = 0;
      battle.connect(this.musicBus);
      this.battleBus = battle;
      this.ready = true;
      if (ctx.state === 'suspended') await ctx.resume().catch(() => undefined);
    } catch {
      this.ready = false;
    }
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
    this.scene = scene;
    if (!this.ready) return;
    const t = this.ctx!.currentTime;
    const battleOn = scene === 'battle';
    const quiet = scene === 'paused' || scene === 'defeat';
    this.battleBus.gain.setTargetAtTime(battleOn ? 1 : 0, t, battleOn ? 0.25 : 1.2);
    this.exploreBus.gain.setTargetAtTime(battleOn ? 0.35 : quiet ? 0.25 : 1, t, 0.8);
    this.padGain.gain.setTargetAtTime(quiet ? 0.022 : scene === 'title' ? 0.07 : 0.052, t, 0.7);
    this.windGain.gain.setTargetAtTime(quiet ? 0.025 : 0.055, t, 0.8);
  }
  getScene() { return this.scene; }

  /** Called every frame; schedules music events slightly in the future. */
  update(time: number) {
    if (!this.ready) return;
    const ctx = this.ctx!;
    const now = ctx.currentTime;
    // Use the audio clock rather than the rAF timestamp so tab throttling cannot break scheduling.
    if (this.nextPluck === 0) {
      this.nextPluck = now + 0.6; this.nextDrum = now + 0.3; this.nextWild = now + 4;
      this.nextHeartbeat = now + 2;
    }
    const scene = this.scene;
    if (scene === 'title' || scene === 'explore') {
      if (now >= this.nextPluck) {
        const idx = this.melody[this.pluckIndex % this.melody.length];
        this.pluckIndex++;
        if (idx >= 0) {
          const freq = this.scale[idx];
          if (scene === 'title') {
            this.bell(freq * 2, 0.038, 1.6, now, this.exploreBus, true);
            if (Math.random() < 0.45) this.bell(freq * 3, 0.015, 1.2, now + 0.22, this.exploreBus, true);
          } else {
            this.pluckNote(freq, 0.06, now, this.exploreBus);
          }
        }
        this.nextPluck = now + (scene === 'title' ? 1.65 : 2.05) + Math.random() * 0.7;
      }
    }
    if (scene === 'battle') {
      if (now >= this.nextDrum) {
        const step = this.drumIndex++ % 16;
        const accent = step === 0 || step === 6 || step === 10;
        this.drum(accent ? 1 : step % 4 === 0 ? 0.7 : 0.42, accent ? 79 : 96, now, accent ? 0.3 : 0.16);
        if (step === 6 || step === 14) this.drum(0.34, 136, now + 0.16, 0.12);
        if (step === 0) this.lowPulse(now, 0.12);
        this.nextDrum = now + 0.38;
      }
    }
    if (scene === 'explore' || scene === 'title' || scene === 'battle') {
      if (now >= this.nextWild) {
        this.bird(now);
        this.nextWild = now + (scene === 'battle' ? 9 : 5) + Math.random() * 6;
      }
    }
  }

  private env(g: GainNode, now: number, peak: number, attack: number, decay: number, sustainEnd = 0) {
    g.gain.cancelScheduledValues(now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(peak, now + attack);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0001, sustainEnd || 0.0001), now + attack + decay);
  }
  private noise(dur: number, gain: number, filterType: BiquadFilterType, f0: number, f1: number, q = 0.8, delay = 0) {
    if (!this.ready) return;
    const ctx = this.ctx!, now = ctx.currentTime + delay;
    const src = ctx.createBufferSource(); src.buffer = this.noiseBuffer;
    src.loop = dur > 1.8;
    const f = ctx.createBiquadFilter(); f.type = filterType; f.Q.value = q;
    f.frequency.setValueAtTime(f0, now); f.frequency.exponentialRampToValueAtTime(Math.max(20, f1), now + dur);
    const g = ctx.createGain(); this.env(g, now, gain, Math.min(0.03, dur * 0.15), dur);
    src.connect(f); f.connect(g); g.connect(this.sfxBus);
    src.start(now); src.stop(now + dur + 0.08);
  }
  private tone(freq0: number, freq1: number, dur: number, gain: number, type: OscillatorType = 'sine', delay = 0, bus?: AudioNode, attack = 0.01) {
    if (!this.ready) return;
    const ctx = this.ctx!, now = ctx.currentTime + delay;
    const o = ctx.createOscillator(); o.type = type;
    o.frequency.setValueAtTime(Math.max(1, freq0), now);
    o.frequency.exponentialRampToValueAtTime(Math.max(1, freq1), now + dur);
    const g = ctx.createGain(); this.env(g, now, gain, attack, dur);
    o.connect(g); g.connect(bus || this.sfxBus);
    o.start(now); o.stop(now + dur + attack + 0.08);
  }
  private pluckNote(freq: number, gain: number, now: number, bus: AudioNode) {
    const ctx = this.ctx!;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gain, now + 0.025);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);
    const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = freq;
    const o2 = ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = freq * 2.003;
    const g2 = ctx.createGain(); g2.gain.value = 0.2;
    o.connect(g); o2.connect(g2); g2.connect(g); g.connect(bus); g.connect(this.delay);
    o.start(now); o2.start(now); o.stop(now + 1.9); o2.stop(now + 1.9);
  }
  private bell(freq: number, gain: number, dur: number, now: number, bus: AudioNode, wet = false) {
    const ctx = this.ctx!;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gain, now + 0.035);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    for (const [mult, lvl, type] of [[1, 1, 'sine'], [2.01, 0.32, 'sine'], [3.98, 0.1, 'triangle']] as const) {
      const o = ctx.createOscillator(); o.type = type; o.frequency.value = freq * mult;
      const og = ctx.createGain(); og.gain.value = lvl;
      o.connect(og); og.connect(g); o.start(now); o.stop(now + dur + 0.05);
    }
    g.connect(bus);
    const rv = (this as unknown as { reverb?: ConvolverNode }).reverb;
    if (wet && rv) g.connect(rv);
    else if (rv) { const send = ctx.createGain(); send.gain.value = 0.35; g.connect(send); send.connect(rv); }
  }
  private drum(power: number, startFreq: number, now: number, gain: number) {
    const ctx = this.ctx!;
    const o = ctx.createOscillator(); o.type = 'sine';
    o.frequency.setValueAtTime(startFreq, now); o.frequency.exponentialRampToValueAtTime(38, now + 0.28);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gain * power, now + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
    o.connect(g); g.connect(this.battleBus); o.start(now); o.stop(now + 0.45);
    const n = ctx.createBufferSource(); n.buffer = this.noiseBuffer;
    const nf = ctx.createBiquadFilter(); nf.type = 'lowpass'; nf.frequency.value = 950;
    const ng = ctx.createGain(); ng.gain.setValueAtTime(gain * 0.45, now); ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
    n.connect(nf); nf.connect(ng); ng.connect(this.battleBus); n.start(now); n.stop(now + 0.18);
  }
  private lowPulse(now: number, gain: number) {
    const ctx = this.ctx!;
    const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 36.71;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 180;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, now); g.gain.linearRampToValueAtTime(gain, now + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.95);
    o.connect(f); f.connect(g); g.connect(this.battleBus); o.start(now); o.stop(now + 1);
  }
  private bird(now: number) {
    const ctx = this.ctx!;
    const count = 2 + Math.floor(Math.random() * 3);
    const base = 1700 + Math.random() * 1300;
    for (let i = 0; i < count; i++) {
      const t = now + i * (0.11 + Math.random() * 0.05);
      const o = ctx.createOscillator(); o.type = 'sine';
      const f = base * (0.85 + Math.random() * 0.35);
      o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * (1.25 + Math.random() * 0.3), t + 0.07);
      const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.012, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
      o.connect(g); g.connect(this.exploreBus); o.start(t); o.stop(t + 0.14);
    }
  }

  // ---- Public SFX ---------------------------------------------------------
  ui() { this.tone(420, 620, 0.06, 0.035, 'triangle'); }
  uiLarge() {
    this.tone(220, 330, 0.3, 0.07, 'triangle');
    setTimeout(() => this.bell(440, 0.06, 0.8, this.ctx!.currentTime, this.sfxBus), 90);
  }
  step(water = false, sprint = false) {
    if (!this.ready) return;
    if (water) this.noise(0.16, 0.05, 'bandpass', 900, 1600, 0.8);
    else this.noise(0.075, sprint ? 0.06 : 0.04, 'lowpass', 300, 110, 0.7);
  }
  swish(heavy = false, charged = false) {
    const dur = heavy ? 0.38 : 0.2;
    this.noise(dur, heavy ? 0.2 : 0.11, 'bandpass', 340, charged ? 2300 : 1300, 1.1);
    this.tone(charged ? 720 : 520, charged ? 180 : 260, dur * 0.9, 0.025, 'sawtooth');
  }
  hit(heavy = false, weak = false, crit = false) {
    const lp = heavy ? 78 : 112;
    this.tone(lp, 36, heavy ? 0.26 : 0.15, heavy ? 0.26 : 0.14, 'sine');
    this.noise(heavy ? 0.22 : 0.12, heavy ? 0.18 : 0.1, 'bandpass', crit ? 2400 : 1700, 500, 0.9);
    this.tone(weak ? 380 : 290, 210, 0.1, 0.035, 'triangle');
    if (crit) this.tone(940, 520, 0.22, 0.04, 'triangle');
  }
  slam() {
    this.tone(72, 25, 0.6, 0.38, 'sine');
    this.noise(0.55, 0.3, 'lowpass', 900, 80, 0.6);
    this.noise(0.18, 0.08, 'highpass', 1200, 2400, 0.5);
  }
  roar(long = true) {
    if (!this.ready) return;
    const ctx = this.ctx!, now = ctx.currentTime;
    const dur = long ? 1.55 : 0.7;
    const out = ctx.createGain();
    out.gain.setValueAtTime(0.0001, now); out.gain.linearRampToValueAtTime(0.26, now + 0.08);
    out.gain.setValueAtTime(0.24, now + dur * 0.6); out.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 1.2;
    lp.frequency.setValueAtTime(220, now); lp.frequency.exponentialRampToValueAtTime(680, now + 0.34);
    lp.frequency.exponentialRampToValueAtTime(260, now + dur);
    const shaper = ctx.createWaveShaper();
    const curve = new Float32Array(512);
    for (let i = 0; i < 512; i++) { const x = (i / 255) - 1; curve[i] = Math.tanh(x * 2.6); }
    shaper.curve = curve;
    for (const [f0, f1, level, type] of [[48, 102, 0.5, 'sawtooth'], [62, 134, 0.32, 'sawtooth'], [36, 58, 0.5, 'sine']] as const) {
      const o = ctx.createOscillator(); o.type = type;
      o.frequency.setValueAtTime(f0, now); o.frequency.exponentialRampToValueAtTime(f1, now + dur * 0.28);
      o.frequency.exponentialRampToValueAtTime(f0 * 0.86, now + dur);
      const g = ctx.createGain(); g.gain.value = level;
      o.connect(g); g.connect(shaper); o.start(now); o.stop(now + dur + 0.08);
    }
    shaper.connect(lp); lp.connect(out); out.connect(this.sfxBus);
    const rv = (this as unknown as { reverb?: ConvolverNode }).reverb;
    if (rv) out.connect(rv);
    this.noise(dur, 0.14, 'bandpass', 520, 190, 0.7);
    this.tone(30, 26, dur, 0.22, 'sine');
  }
  fire() {
    this.noise(1.9, 0.24, 'bandpass', 700, 300, 0.55);
    this.noise(1.5, 0.09, 'highpass', 2200, 700, 0.5, 0.12);
    this.tone(110, 56, 1.4, 0.08, 'sawtooth');
  }
  chargeTick(level: number) {
    this.tone(440 + level * 220, 660 + level * 260, 0.1, 0.045, 'triangle');
  }
  hurt() {
    this.tone(160, 62, 0.22, 0.22, 'sine');
    this.noise(0.18, 0.12, 'bandpass', 1400, 420, 0.7);
  }
  heal() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.bell(f, 0.06, 0.8, (this.ctx?.currentTime ?? 0) + i * 0.075, this.sfxBus));
  }
  pickup() {
    this.bell(880, 0.055, 0.7, this.ctx?.currentTime ?? 0, this.sfxBus);
    setTimeout(() => this.bell(1174.66, 0.045, 0.7, this.ctx?.currentTime ?? 0, this.sfxBus), 100);
  }
  notify() {
    if (!this.ready) return;
    this.bell(587.33, 0.055, 1.2, this.ctx!.currentTime, this.sfxBus);
    this.bell(880, 0.035, 1.1, this.ctx!.currentTime + 0.15, this.sfxBus);
  }
  hornBreak() {
    this.noise(0.3, 0.24, 'highpass', 2800, 700, 0.8);
    this.tone(210, 64, 0.36, 0.24, 'square');
    this.tone(90, 34, 0.6, 0.26, 'sine');
    setTimeout(() => this.notify(), 240);
  }
  damagePlayer() { this.hurt(); }
  defeat() {
    const now = this.ctx?.currentTime ?? 0;
    [293.66, 261.63, 220, 146.83].forEach((f, i) => this.bell(f, 0.085, 2.4, now + i * 0.28, this.sfxBus));
    this.tone(80, 32, 1.6, 0.18, 'sine', 0.4);
  }
  victory() {
    if (!this.ready) return;
    const now = this.ctx!.currentTime;
    [293.66, 369.99, 440, 587.33, 739.99, 880].forEach((f, i) => {
      this.bell(f, 0.085, 2.8, now + i * 0.14, this.sfxBus);
      this.bell(f * 0.5, 0.045, 3.4, now + i * 0.14, this.sfxBus);
    });
    this.tone(73.42, 73.42, 3.2, 0.12, 'triangle', 0.07, undefined, 0.3);
  }
  whooshAir() { this.noise(0.6, 0.1, 'bandpass', 280, 1100, 0.5); }
}
