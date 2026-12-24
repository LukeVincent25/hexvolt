/**
 * Procedural Web Audio SFX for HexVolt.
 * Oscillators, noise, filters, and envelopes only — no audio files.
 * unlock() must run from a touch/click handler (iOS autoplay policy).
 */
import type { AudioEngine, SfxName } from "./contracts";

type AudioContextCtor = typeof AudioContext;

const MASTER_LEVEL = 0.86;
const HUM_BASE_HZ = 58;

const PLAY_GAP: Partial<Record<SfxName, number>> = {
  hit: 0.04,
  pulse: 0.052,
  tesla: 0.07,
  rail: 0.09,
  mortar: 0.1,
  cryo: 0.06,
  prism: 0.055,
  boom: 0.07,
  shatter: 0.08,
  kill: 0.05,
  hqhit: 0.08,
  overload: 0.18,
  wiresnap: 0.08,
};

function audioContextCtor(): AudioContextCtor | null {
  const w = window as Window & { webkitAudioContext?: AudioContextCtor };
  return window.AudioContext ?? w.webkitAudioContext ?? null;
}

function setPlaybackSession(): void {
  const nav = navigator as Navigator & { audioSession?: { type: string } };
  try {
    if (nav.audioSession) nav.audioSession.type = "playback";
  } catch {
    /* older Safari */
  }
}

function clamp01(n: number): number {
  if (n <= 0) return 0;
  if (n >= 1) return 1;
  return n;
}

function makeNoiseBuffer(ctx: AudioContext): AudioBuffer {
  const len = Math.floor(ctx.sampleRate * 1.5);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) {
    const white = Math.random() * 2 - 1;
    last = last * 0.86 + white * 0.14;
    data[i] = white * 0.72 + last * 0.28;
  }
  return buf;
}

function disconnectAll(nodes: AudioNode[]): void {
  for (const n of nodes) {
    try {
      n.disconnect();
    } catch {
      /* already disconnected */
    }
  }
}

export function createAudio(): AudioEngine & {
  setHqDanger(ratio: number, active: boolean): void;
} {
  let ctx: AudioContext | null = null;
  let master: GainNode | null = null;
  let noiseBuf: AudioBuffer | null = null;
  let isMuted = false;

  let humBus: GainNode | null = null;
  let humOsc: OscillatorNode | null = null;
  let humOscGain: GainNode | null = null;
  let buzzOsc: OscillatorNode | null = null;
  let buzzGain: GainNode | null = null;
  let humNoise: AudioBufferSourceNode | null = null;
  let humNoiseFilter: BiquadFilterNode | null = null;
  let humNoiseGain: GainNode | null = null;
  let humStarted = false;
  let humLoad = 0;
  let humBrownout = false;
  let humTime = 0;
  let humModAcc = 0;
  let unlockedOnce = false;
  let pendingChime = false;
  let dangerOn = false;
  let dangerRatio = 1;
  let nextBeatAt = 0;

  const MUSIC_BPM = 172;
  const MUSIC_STEP = 60 / MUSIC_BPM / 4;
  const MUSIC_LEVEL = 0.11;
  let musicBus: GainNode | null = null;
  let musicFilter: BiquadFilterNode | null = null;
  let musicOn = false;
  let musicWanted = false;
  let musicStep = 0;
  let nextMusicAt = 0;
  let padOscA: OscillatorNode | null = null;
  let padOscB: OscillatorNode | null = null;
  let padGain: GainNode | null = null;
  let subOsc: OscillatorNode | null = null;
  let subGain: GainNode | null = null;

  const lastAt: Partial<Record<SfxName, number>> = {};

  function now(): number {
    return ctx ? ctx.currentTime : 0;
  }

  function applyMaster(): void {
    if (!master || !ctx) return;
    master.gain.setValueAtTime(isMuted ? 0 : MASTER_LEVEL, ctx.currentTime);
  }

  function ready(): boolean {
    return ctx !== null && master !== null && noiseBuf !== null;
  }

  function unlockSilentPing(c: AudioContext): void {
    const buf = c.createBuffer(1, 1, 22050);
    const src = c.createBufferSource();
    src.buffer = buf;
    const g = c.createGain();
    g.gain.value = 0.0001;
    src.connect(g);
    g.connect(master ?? c.destination);
    src.start(0);
  }

  function playPickup(): void {
    if (!ready() || isMuted) return;
    const t = now();
    tone("square", 1480, 920, 0.05, 0.16, 0.002, t);
    tone("triangle", 1860, 1240, 0.08, 0.2, 0.003, t + 0.03);
    tone("sine", 2480, 1760, 0.11, 0.12, 0.004, t + 0.07);
    tone("square", 740, 520, 0.06, 0.08, 0.002, t + 0.02);
  }

  function playUnlockChime(): void {
    if (!ready() || isMuted) return;
    const t = now();
    tone("sine", 660, 660, 0.09, 0.28, 0.004, t);
    tone("triangle", 990, 990, 0.12, 0.22, 0.005, t + 0.07);
    tone("sine", 1320, 1180, 0.14, 0.16, 0.006, t + 0.14);
  }

  function afterRunning(): void {
    ensureHum();
    applyHum();
    ensureMusic();
    applyMusic();
    if (pendingChime) {
      pendingChime = false;
      playUnlockChime();
    }
  }

  function unlock(opts?: { chime?: boolean }): void {
    setPlaybackSession();
    if (!ctx) {
      const Ctor = audioContextCtor();
      if (!Ctor) return;
      ctx = new Ctor();
      master = ctx.createGain();
      master.gain.value = isMuted ? 0 : MASTER_LEVEL;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -16;
      comp.knee.value = 10;
      comp.ratio.value = 3.4;
      comp.attack.value = 0.003;
      comp.release.value = 0.14;
      master.connect(comp);
      comp.connect(ctx.destination);
      noiseBuf = makeNoiseBuffer(ctx);
      unlockSilentPing(ctx);
    } else {
      unlockSilentPing(ctx);
    }
    const wantChime = !unlockedOnce || Boolean(opts?.chime && !unlockedOnce);
    unlockedOnce = true;
    if (wantChime && !isMuted) pendingChime = true;
    if (ctx.state !== "running") {
      void ctx.resume().then(() => afterRunning()).catch(() => undefined);
    } else {
      afterRunning();
    }
  }

  function ensureHum(): void {
    if (!ctx || !master || !noiseBuf || humStarted) return;

    humBus = ctx.createGain();
    humBus.gain.value = 0;
    humBus.connect(master);

    humOsc = ctx.createOscillator();
    humOsc.type = "sine";
    humOsc.frequency.value = HUM_BASE_HZ;
    humOscGain = ctx.createGain();
    humOscGain.gain.value = 0.42;
    humOsc.connect(humOscGain);
    humOscGain.connect(humBus);
    humOsc.start();

    buzzOsc = ctx.createOscillator();
    buzzOsc.type = "square";
    buzzOsc.frequency.value = HUM_BASE_HZ * 2;
    buzzGain = ctx.createGain();
    buzzGain.gain.value = 0;
    buzzOsc.connect(buzzGain);
    buzzGain.connect(humBus);
    buzzOsc.start();

    humNoise = ctx.createBufferSource();
    humNoise.buffer = noiseBuf;
    humNoise.loop = true;
    humNoiseFilter = ctx.createBiquadFilter();
    humNoiseFilter.type = "lowpass";
    humNoiseFilter.frequency.value = 200;
    humNoiseFilter.Q.value = 0.7;
    humNoiseGain = ctx.createGain();
    humNoiseGain.gain.value = 0;
    humNoise.connect(humNoiseFilter);
    humNoiseFilter.connect(humNoiseGain);
    humNoiseGain.connect(humBus);
    humNoise.start();

    humStarted = true;
  }

  function ensureMusic(): void {
    if (!ctx || !master || musicBus) return;
    musicFilter = ctx.createBiquadFilter();
    musicFilter.type = "lowpass";
    musicFilter.frequency.value = 2400;
    musicFilter.Q.value = 0.7;
    musicBus = ctx.createGain();
    musicBus.gain.value = 0;
    musicFilter.connect(musicBus);
    musicBus.connect(master);

    padGain = ctx.createGain();
    padGain.gain.value = 0.045;
    padGain.connect(musicFilter);
    padOscA = ctx.createOscillator();
    padOscA.type = "sine";
    padOscA.frequency.value = 110;
    padOscB = ctx.createOscillator();
    padOscB.type = "triangle";
    padOscB.frequency.value = 164.8;
    const padMix = ctx.createGain();
    padMix.gain.value = 0.55;
    padOscA.connect(padGain);
    padOscB.connect(padMix);
    padMix.connect(padGain);
    padOscA.start();
    padOscB.start();

    subGain = ctx.createGain();
    subGain.gain.value = 0.0001;
    subGain.connect(musicFilter);
    subOsc = ctx.createOscillator();
    subOsc.type = "sine";
    subOsc.frequency.value = 55;
    subOsc.connect(subGain);
    subOsc.start();
  }

  function applyMusic(): void {
    if (!ctx || !musicBus) return;
    const t = ctx.currentTime;
    const live = musicWanted && musicOn && !isMuted && ctx.state === "running";
    musicBus.gain.setTargetAtTime(live ? MUSIC_LEVEL : 0, t, live ? 0.45 : 0.18);
    if (live && nextMusicAt < t) nextMusicAt = t + 0.04;
  }

  function setMusic(active: boolean): void {
    musicWanted = Boolean(active);
    musicOn = musicWanted;
    if (!ready()) return;
    ensureMusic();
    applyMusic();
  }

  function musicTone(
    type: OscillatorType,
    freq: number,
    dur: number,
    peak: number,
    t0: number,
    dest: AudioNode,
  ): void {
    if (!ctx) return;
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, freq), t0);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t0 + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(dest);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
    osc.onended = () => disconnectAll([osc, g]);
  }

  function musicNoise(dur: number, peak: number, freq: number, t0: number, type: BiquadFilterType): void {
    if (!ctx || !noiseBuf || !musicFilter) return;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    src.loop = true;
    const filt = ctx.createBiquadFilter();
    filt.type = type;
    filt.frequency.value = freq;
    filt.Q.value = type === "bandpass" ? 1.4 : 0.7;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t0 + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(filt);
    filt.connect(g);
    g.connect(musicFilter);
    src.start(t0);
    src.stop(t0 + dur + 0.02);
    src.onended = () => disconnectAll([src, filt, g]);
  }

  function scheduleMusic(): void {
    if (!ctx || !musicFilter || !musicWanted || isMuted || ctx.state !== "running") return;
    const t = ctx.currentTime;
    if (nextMusicAt <= 0) nextMusicAt = t + 0.05;
    const look = t + 0.14;
    const roots = [55, 55, 49, 61.74];
    const pads = [110, 130.81, 146.83, 164.81];
    while (nextMusicAt < look) {
      const step = musicStep % 16;
      const bar = Math.floor(musicStep / 16) % 4;
      const when = nextMusicAt;
      if (step === 0 || step === 6 || step === 10) {
        musicTone("sine", 78, 0.16, 0.55, when, musicFilter);
        musicTone("triangle", 46, 0.2, 0.28, when, musicFilter);
      }
      if (step === 4 || step === 12) {
        musicNoise(0.09, 0.22, 1800, when, "bandpass");
        musicTone("triangle", 196, 0.08, 0.12, when, musicFilter);
      }
      if (step % 2 === 0) musicNoise(0.03, step % 4 === 0 ? 0.07 : 0.045, 6200, when, "highpass");
      else musicNoise(0.018, 0.028, 7800, when + 0.012, "highpass");
      if (step === 0 || step === 8) {
        const root = roots[bar]!;
        if (subOsc && subGain) {
          subOsc.frequency.setTargetAtTime(root, when, 0.04);
          subGain.gain.setTargetAtTime(0.22, when, 0.03);
          subGain.gain.setTargetAtTime(0.08, when + MUSIC_STEP * 6, 0.08);
        }
        if (padOscA && padOscB) {
          padOscA.frequency.setTargetAtTime(pads[bar]!, when, 0.2);
          padOscB.frequency.setTargetAtTime(pads[(bar + 2) % 4]! * 1.5, when, 0.25);
        }
      }
      if (step === 3 || step === 11) {
        musicTone("sine", pads[bar]! * 2, 0.18, 0.035, when, musicFilter);
      }
      musicStep += 1;
      nextMusicAt += MUSIC_STEP;
    }
  }

  function applyHum(): void {
    if (!ctx || !humStarted || !humBus || !humOsc || !buzzOsc || !buzzGain || !humNoiseFilter || !humNoiseGain) {
      return;
    }
    const t = ctx.currentTime;
    const load = humLoad;
    const brown = humBrownout;
    const bus = load * (brown ? 0.5 : 0.28);
    humBus.gain.setTargetAtTime(bus, t, 0.08);
    buzzGain.gain.setTargetAtTime(brown ? 0.08 + load * 0.12 : 0, t, 0.06);
    humNoiseGain.gain.setTargetAtTime(load * (brown ? 0.28 : 0.07), t, 0.08);
    humNoiseFilter.frequency.setTargetAtTime(brown ? 980 : 210, t, 0.1);
    humOsc.frequency.setTargetAtTime(brown ? 46 : HUM_BASE_HZ + load * 10, t, 0.12);
    buzzOsc.frequency.setTargetAtTime(brown ? 92 + load * 18 : HUM_BASE_HZ * 2, t, 0.12);
  }

  function envGain(peak: number, attack: number, decay: number, t0: number): GainNode {
    const g = ctx!.createGain();
    const a = Math.max(0.003, attack);
    const d = Math.max(0.01, decay);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t0 + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + a + d);
    g.connect(master!);
    return g;
  }

  function envHold(
    peak: number,
    attack: number,
    hold: number,
    release: number,
    t0: number,
  ): GainNode {
    const g = ctx!.createGain();
    const a = Math.max(0.003, attack);
    const h = Math.max(0.01, hold);
    const r = Math.max(0.02, release);
    const p = Math.max(0.0002, peak);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(p, t0 + a);
    g.gain.setValueAtTime(p, t0 + a + h);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + a + h + r);
    g.connect(master!);
    return g;
  }

  function tone(
    type: OscillatorType,
    freq: number,
    freqEnd: number | null,
    dur: number,
    peak: number,
    attack = 0.004,
    t0 = now(),
  ): void {
    if (!ctx) return;
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, freq), t0);
    if (freqEnd !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t0 + dur);
    }
    const g = envGain(peak, attack, dur, t0);
    osc.connect(g);
    osc.start(t0);
    osc.stop(t0 + attack + dur + 0.02);
    osc.onended = () => disconnectAll([osc, g]);
  }

  function toneHold(
    type: OscillatorType,
    freq: number,
    freqEnd: number | null,
    hold: number,
    release: number,
    peak: number,
    attack = 0.012,
    t0 = now(),
  ): void {
    if (!ctx) return;
    const osc = ctx.createOscillator();
    osc.type = type;
    const total = attack + hold + release;
    osc.frequency.setValueAtTime(Math.max(20, freq), t0);
    if (freqEnd !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t0 + total);
    }
    const g = envHold(peak, attack, hold, release, t0);
    osc.connect(g);
    osc.start(t0);
    osc.stop(t0 + total + 0.03);
    osc.onended = () => disconnectAll([osc, g]);
  }

  function noiseBurst(
    dur: number,
    peak: number,
    filterType: BiquadFilterType,
    freq: number,
    q = 1,
    t0 = now(),
  ): void {
    noiseSweep(dur, peak, filterType, freq, freq, q, t0);
  }

  function noiseSweep(
    dur: number,
    peak: number,
    filterType: BiquadFilterType,
    freqStart: number,
    freqEnd: number,
    q = 1,
    t0 = now(),
    attack = 0.003,
  ): void {
    if (!ctx || !noiseBuf) return;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    src.loop = true;
    const filt = ctx.createBiquadFilter();
    filt.type = filterType;
    filt.frequency.setValueAtTime(Math.max(40, freqStart), t0);
    if (freqEnd !== freqStart) {
      filt.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), t0 + dur);
    }
    filt.Q.value = q;
    const g = envGain(peak, attack, dur, t0);
    src.connect(filt);
    filt.connect(g);
    src.start(t0);
    src.stop(t0 + dur + 0.03);
    src.onended = () => disconnectAll([src, filt, g]);
  }

  function playTap(): void {
    tone("sine", 920, 640, 0.05, 0.28);
    tone("triangle", 1380, 980, 0.035, 0.12);
  }

  function playChirp(): void {
    const t = now();
    tone("square", 1480, 2100, 0.028, 0.11, 0.002, t);
    tone("sine", 740, 980, 0.04, 0.08, 0.003, t + 0.012);
  }

  function playInfo(): void {
    const t = now();
    tone("triangle", 620, 1240, 0.05, 0.16, 0.004, t);
    tone("sine", 1240, 1860, 0.07, 0.12, 0.003, t + 0.03);
    noiseBurst(0.018, 0.12, "highpass", 2800, 0.7, t);
  }

  function playWire(): void {
    const t = now();
    noiseBurst(0.055, 0.22, "highpass", 1800, 0.8, t);
    tone("sawtooth", 380, 2100, 0.07, 0.12, 0.003, t);
    tone("square", 1400, 2400, 0.035, 0.06, 0.002, t + 0.02);
  }

  function playUnwire(): void {
    const t = now();
    noiseBurst(0.028, 0.28, "highpass", 2800, 0.7, t);
    tone("square", 1680, 420, 0.045, 0.14, 0.002, t);
    tone("sawtooth", 740, 180, 0.12, 0.12, 0.003, t + 0.012);
    tone("triangle", 220, 90, 0.09, 0.08, 0.004, t + 0.02);
  }

  function playPlace(): void {
    const t = now();
    tone("sine", 180, 90, 0.12, 0.34, 0.004, t);
    tone("triangle", 520, 380, 0.07, 0.18, 0.003, t);
    noiseBurst(0.05, 0.18, "bandpass", 900, 1.2, t);
    tone("sine", 240, 70, 0.16, 0.22, 0.006, t + 0.04);
  }

  function playEmp(): void {
    const t = now();
    noiseBurst(0.12, 0.28, "bandpass", 1800, 2.4, t);
    tone("sawtooth", 220, 48, 0.22, 0.18, 0.004, t);
    tone("square", 880, 140, 0.16, 0.1, 0.003, t + 0.02);
    noiseSweep(0.28, 0.16, "highpass", 3200, 400, 1.6, t + 0.04);
  }

  function playHyperbeam(): void {
    const t = now();
    tone("sawtooth", 90, 42, 0.34, 0.28, 0.006, t);
    tone("square", 1400, 220, 0.28, 0.12, 0.003, t);
    noiseSweep(0.32, 0.22, "bandpass", 2400, 280, 2.2, t);
    noiseBurst(0.08, 0.18, "highpass", 4200, 0.7, t + 0.02);
  }

  function playCluster(): void {
    const t = now();
    for (let i = 0; i < 3; i++) {
      const when = t + i * 0.09;
      tone("sine", 160, 48, 0.16, 0.28, 0.004, when);
      noiseBurst(0.1, 0.2, "lowpass", 700, 0.8, when);
    }
  }

  function playFlare(): void {
    const t = now();
    tone("triangle", 520, 980, 0.18, 0.16, 0.008, t);
    tone("sine", 1040, 420, 0.22, 0.12, 0.006, t + 0.04);
    noiseBurst(0.14, 0.14, "bandpass", 2600, 1.8, t);
  }

  function playStorm(): void {
    const t = now();
    for (let i = 0; i < 6; i++) {
      noiseBurst(0.02, 0.16, "highpass", 2800, 0.7, t + i * 0.035);
      tone("square", 180, 70, 0.03, 0.1, 0.002, t + i * 0.035);
    }
  }

  function playFreeze(): void {
    const t = now();
    tone("sine", 1400, 420, 0.22, 0.14, 0.01, t);
    tone("triangle", 880, 220, 0.26, 0.12, 0.008, t + 0.03);
    noiseBurst(0.16, 0.12, "highpass", 3600, 0.8, t);
  }

  function playDeny(): void {
    const t = now();
    tone("square", 196, 160, 0.07, 0.12, 0.004, t);
    tone("square", 147, 120, 0.09, 0.12, 0.004, t + 0.08);
  }

  function playPulse(): void {
    const t = now();
    noiseBurst(0.018, 0.3, "highpass", 3200, 0.6, t);
    noiseBurst(0.038, 0.22, "bandpass", 1400, 1.6, t);
    tone("sine", 168, 62, 0.055, 0.38, 0.002, t);
    tone("square", 92, 48, 0.04, 0.1, 0.002, t);
    tone("triangle", 980, 420, 0.028, 0.08, 0.002, t);
  }

  function playTesla(): void {
    const t = now();
    noiseBurst(0.07, 0.32, "bandpass", 2800, 3.2, t);
    noiseBurst(0.05, 0.18, "highpass", 3600, 0.8, t + 0.016);
    noiseBurst(0.045, 0.16, "bandpass", 1900, 2.6, t + 0.038);
    noiseBurst(0.04, 0.14, "highpass", 4200, 0.7, t + 0.062);
    tone("square", 2650, 1480, 0.038, 0.09, 0.002, t);
    tone("sawtooth", 3180, 1720, 0.032, 0.07, 0.002, t + 0.022);
    tone("square", 2100, 980, 0.028, 0.06, 0.002, t + 0.048);
    tone("square", 1420, 640, 0.03, 0.05, 0.002, t + 0.07);
  }

  function playRail(): void {
    const t = now();
    tone("sine", 78, 24, 0.28, 0.48, 0.004, t);
    tone("sawtooth", 2100, 140, 0.14, 0.2, 0.002, t);
    tone("square", 420, 70, 0.12, 0.1, 0.003, t);
    noiseSweep(0.12, 0.22, "bandpass", 2400, 700, 1.8, t);
    noiseBurst(0.06, 0.16, "highpass", 3800, 0.7, t);
    tone("sine", 46, 22, 0.22, 0.16, 0.01, t + 0.04);
  }

  function playMortar(): void {
    const t = now();
    tone("sine", 92, 38, 0.16, 0.4, 0.004, t);
    tone("triangle", 150, 70, 0.1, 0.12, 0.003, t);
    noiseSweep(0.18, 0.2, "bandpass", 380, 1600, 1.1, t, 0.008);
    noiseBurst(0.08, 0.14, "lowpass", 520, 0.8, t);
    tone("sine", 540, 1280, 0.14, 0.07, 0.02, t + 0.03);
  }

  function playCryo(): void {
    const t = now();
    tone("sine", 2093, 2480, 0.16, 0.16, 0.006, t);
    tone("triangle", 2637, 2210, 0.18, 0.07, 0.008, t + 0.012);
    tone("sine", 3136, 2790, 0.14, 0.05, 0.01, t + 0.028);
    tone("sine", 1760, 1980, 0.12, 0.05, 0.008, t + 0.02);
    noiseBurst(0.09, 0.12, "highpass", 5200, 0.6, t);
    noiseSweep(0.14, 0.1, "bandpass", 6400, 2800, 2.4, t + 0.02);
  }

  function playPrism(): void {
    const t = now();
    toneHold("sawtooth", 740, 860, 0.1, 0.12, 0.18, 0.018, t);
    toneHold("square", 1480, 1620, 0.08, 0.1, 0.04, 0.02, t);
    toneHold("sine", 370, 390, 0.12, 0.1, 0.08, 0.02, t);
    noiseSweep(0.2, 0.08, "bandpass", 1800, 2600, 3.4, t, 0.02);
    tone("sine", 2200, 1800, 0.08, 0.04, 0.01, t + 0.04);
  }

  function playHit(): void {
    const t = now();
    noiseBurst(0.022, 0.16, "highpass", 2400, 0.7, t);
    tone("square", 1860, 920, 0.026, 0.1, 0.002, t);
    tone("sine", 240, 110, 0.04, 0.1, 0.002, t);
  }

  function playKill(): void {
    const t = now();
    noiseBurst(0.09, 0.24, "bandpass", 900, 1.2, t);
    noiseBurst(0.05, 0.14, "highpass", 2200, 0.7, t);
    tone("sawtooth", 380, 62, 0.12, 0.16, 0.003, t);
    tone("sine", 140, 42, 0.14, 0.18, 0.003, t);
    tone("square", 210, 70, 0.07, 0.07, 0.003, t + 0.018);
  }

  function playShatter(): void {
    const t = now();
    noiseBurst(0.08, 0.22, "highpass", 3400, 0.6, t);
    noiseSweep(0.16, 0.14, "bandpass", 5200, 1800, 1.6, t);
    const shards = [2480, 3120, 3760, 1980, 4210];
    for (let i = 0; i < shards.length; i++) {
      const f = shards[i]!;
      tone("sine", f, f * 0.62, 0.07 + i * 0.012, 0.07, 0.002, t + i * 0.016);
    }
    tone("triangle", 880, 240, 0.12, 0.08, 0.003, t + 0.02);
  }

  function playBoom(): void {
    const t = now();
    tone("sine", 68, 22, 0.42, 0.42, 0.005, t);
    tone("triangle", 110, 36, 0.28, 0.16, 0.006, t);
    noiseSweep(0.38, 0.28, "lowpass", 900, 180, 0.7, t, 0.004);
    noiseBurst(0.08, 0.2, "bandpass", 700, 1.1, t);
    tone("square", 180, 48, 0.1, 0.08, 0.003, t);
  }

  function playBrownout(): void {
    const t = now();
    toneHold("square", 118, 96, 0.08, 0.1, 0.16, 0.006, t);
    toneHold("sawtooth", 236, 188, 0.07, 0.1, 0.08, 0.006, t);
    tone("square", 92, 78, 0.1, 0.14, 0.004, t + 0.14);
    tone("square", 84, 70, 0.12, 0.12, 0.004, t + 0.28);
    noiseSweep(0.46, 0.14, "bandpass", 280, 760, 2.6, t);
    noiseBurst(0.18, 0.1, "highpass", 1800, 0.8, t + 0.06);
  }

  function playKlaxon(): void {
    const t = now();
    toneHold("sawtooth", 420, 280, 0.16, 0.08, 0.22, 0.02, t);
    toneHold("square", 210, 140, 0.16, 0.08, 0.12, 0.02, t);
    toneHold("sawtooth", 420, 280, 0.16, 0.08, 0.22, 0.02, t + 0.22);
    toneHold("square", 210, 140, 0.16, 0.08, 0.12, 0.02, t + 0.22);
    noiseBurst(0.2, 0.12, "bandpass", 600, 1.4, t);
  }

  function playHorn(): void {
    const t = now();
    toneHold("sawtooth", 185, 185, 0.18, 0.1, 0.28, 0.02, t);
    toneHold("square", 185, 185, 0.18, 0.1, 0.1, 0.02, t);
    toneHold("sawtooth", 233, 233, 0.22, 0.12, 0.3, 0.02, t + 0.22);
    toneHold("square", 233, 233, 0.22, 0.12, 0.12, 0.02, t + 0.22);
    tone("sine", 92, 92, 0.2, 0.16, 0.02, t);
    tone("sine", 116, 116, 0.24, 0.16, 0.02, t + 0.22);
  }

  function playClaim(): void {
    const t = now();
    tone("sine", 523, 523, 0.09, 0.24, 0.004, t);
    tone("sine", 784, 784, 0.11, 0.22, 0.004, t + 0.07);
    tone("triangle", 1046, 988, 0.1, 0.12, 0.005, t + 0.12);
  }

  function playExtract(): void {
    const t = now();
    tone("triangle", 140, 110, 0.12, 0.14, 0.01, t);
    noiseBurst(0.1, 0.1, "bandpass", 600, 1.5, t);
    tone("sine", 660, 880, 0.08, 0.08, 0.004, t + 0.06);
  }

  function playUpgrade(): void {
    const t = now();
    tone("sine", 392, 392, 0.08, 0.2, 0.004, t);
    tone("sine", 523, 523, 0.08, 0.2, 0.004, t + 0.07);
    tone("sine", 659, 659, 0.09, 0.2, 0.004, t + 0.14);
    tone("sine", 784, 784, 0.14, 0.22, 0.005, t + 0.21);
    tone("triangle", 1568, 1568, 0.1, 0.05, 0.006, t + 0.21);
    tone("sine", 1046, 1318, 0.12, 0.04, 0.008, t + 0.24);
  }

  function playBaseTier(): void {
    const t = now();
    tone("sine", 110, 220, 0.28, 0.16, 0.02, t);
    noiseBurst(0.22, 0.16, "lowpass", 420, 0.8, t);
    const notes = [392, 523, 659, 784, 1046, 1318];
    for (let i = 0; i < notes.length; i++) {
      const f = notes[i]!;
      const when = t + 0.08 + i * 0.09;
      tone("triangle", f, f, 0.2, 0.15, 0.008, when);
      tone("sine", f * 2, f * 2, 0.16, 0.05, 0.006, when);
    }
    toneHold("sine", 523, 523, 0.24, 0.34, 0.1, 0.02, t + 0.64);
    toneHold("triangle", 784, 784, 0.22, 0.36, 0.1, 0.02, t + 0.64);
    tone("sine", 1568, 2093, 0.22, 0.06, 0.01, t + 0.7);
  }

  function playVictory(): void {
    const t = now();
    const notes = [392, 494, 587, 784, 988];
    for (let i = 0; i < notes.length; i++) {
      const f = notes[i]!;
      const when = t + i * 0.1;
      tone("triangle", f, f, 0.18, 0.14, 0.01, when);
      tone("sine", f * 2, f * 2, 0.14, 0.05, 0.008, when);
    }
    toneHold("sine", 392, 392, 0.22, 0.28, 0.1, 0.02, t + 0.52);
    toneHold("sine", 494, 494, 0.22, 0.28, 0.08, 0.02, t + 0.52);
    toneHold("sine", 587, 587, 0.22, 0.28, 0.08, 0.02, t + 0.52);
    toneHold("triangle", 784, 784, 0.2, 0.3, 0.1, 0.02, t + 0.52);
  }

  function playFuse(): void {
    const t = now();
    tone("sine", 220, 660, 0.28, 0.16, 0.01, t);
    tone("triangle", 330, 880, 0.32, 0.12, 0.012, t + 0.04);
    toneHold("sine", 784, 784, 0.18, 0.22, 0.08, 0.02, t + 0.22);
    toneHold("sine", 988, 988, 0.16, 0.24, 0.07, 0.02, t + 0.28);
    noiseBurst(0.08, 0.1, "highpass", 2400, 0.8, t);
  }

  function playDefeat(): void {
    const t = now();
    const notes = [392, 330, 262, 196, 147];
    for (let i = 0; i < notes.length; i++) {
      const f = notes[i]!;
      tone("sawtooth", f, f * 0.9, 0.22, 0.1, 0.014, t + i * 0.15);
      tone("sine", f * 0.5, f * 0.46, 0.24, 0.08, 0.016, t + i * 0.15);
    }
    tone("sine", 55, 32, 0.4, 0.18, 0.02, t + 0.7);
  }

  function playHeartbeat(): void {
    if (!ready() || isMuted) return;
    const t = now();
    const urgency = 1 - clamp01(dangerRatio / 0.2);
    const peak = 0.11 + urgency * 0.05;
    tone("sine", 54, 36, 0.1, peak, 0.007, t);
    tone("triangle", 82, 44, 0.07, peak * 0.38, 0.005, t);
    tone("sine", 46, 30, 0.12, peak * 0.72, 0.008, t + 0.15);
    tone("sine", 28, 22, 0.16, peak * 0.28, 0.01, t + 0.02);
  }

  function tickDanger(): void {
    if (!dangerOn || isMuted || !ready() || !ctx || ctx.state !== "running") return;
    const t = now();
    if (t < nextBeatAt) return;
    playHeartbeat();
    const urgency = 1 - clamp01(dangerRatio / 0.2);
    nextBeatAt = t + (1.02 - urgency * 0.28);
  }

  function setHqDanger(ratio: number, active: boolean): void {
    dangerRatio = clamp01(ratio);
    const next = Boolean(active) && dangerRatio <= 0.2;
    if (next === dangerOn) {
      dangerOn = next;
      return;
    }
    dangerOn = next;
    if (!dangerOn) {
      nextBeatAt = 0;
      return;
    }
    nextBeatAt = ready() && ctx ? ctx.currentTime + 0.04 : 0;
  }

  function playHqHit(): void {
    const t = now();
    tone("sine", 52, 18, 0.48, 0.56, 0.004, t);
    tone("triangle", 96, 28, 0.32, 0.22, 0.005, t);
    noiseSweep(0.4, 0.34, "lowpass", 1500, 150, 0.65, t, 0.003);
    noiseBurst(0.1, 0.28, "bandpass", 820, 1.05, t);
    tone("square", 210, 64, 0.16, 0.14, 0.003, t);
    tone("sawtooth", 128, 42, 0.2, 0.12, 0.003, t + 0.018);
    noiseBurst(0.08, 0.24, "highpass", 3400, 0.7, t);
    noiseSweep(0.16, 0.16, "bandpass", 2800, 700, 2.2, t + 0.02);
    tone("square", 1980, 420, 0.09, 0.11, 0.002, t);
    tone("sawtooth", 2460, 360, 0.11, 0.08, 0.002, t + 0.028);
    tone("sine", 72, 24, 0.36, 0.2, 0.01, t + 0.04);
  }

  function playOverload(): void {
    const t = now();
    toneHold("square", 146, 118, 0.1, 0.12, 0.18, 0.004, t);
    toneHold("sawtooth", 292, 210, 0.09, 0.12, 0.1, 0.004, t);
    tone("square", 98, 72, 0.12, 0.14, 0.003, t + 0.12);
    tone("square", 156, 88, 0.1, 0.12, 0.003, t + 0.22);
    noiseSweep(0.38, 0.16, "bandpass", 420, 1400, 2.8, t);
    noiseBurst(0.14, 0.12, "highpass", 2600, 0.7, t + 0.04);
    noiseBurst(0.1, 0.1, "bandpass", 780, 2.2, t + 0.18);
  }

  function playWireSnap(): void {
    const t = now();
    noiseBurst(0.022, 0.38, "highpass", 3600, 0.6, t);
    tone("square", 2100, 380, 0.038, 0.24, 0.002, t);
    tone("sawtooth", 960, 140, 0.11, 0.14, 0.002, t + 0.008);
    tone("triangle", 280, 70, 0.1, 0.1, 0.003, t + 0.018);
    noiseSweep(0.09, 0.12, "bandpass", 2400, 600, 1.4, t + 0.01);
  }

  function play(name: SfxName): void {
    if (!ready() || isMuted) return;
    if (ctx!.state !== "running") {
      void ctx!.resume().then(() => afterRunning()).catch(() => undefined);
    }

    const t = now();
    const gap = PLAY_GAP[name];
    if (gap !== undefined) {
      const prev = lastAt[name] ?? -1;
      if (t - prev < gap) return;
      lastAt[name] = t;
    }

    switch (name) {
      case "tap":
        playTap();
        break;
      case "chirp":
        playChirp();
        break;
      case "info":
        playInfo();
        break;
      case "wire":
        playWire();
        break;
      case "unwire":
        playUnwire();
        break;
      case "place":
        playPlace();
        break;
      case "deny":
        playDeny();
        break;
      case "pulse":
        playPulse();
        break;
      case "tesla":
        playTesla();
        break;
      case "rail":
        playRail();
        break;
      case "mortar":
        playMortar();
        break;
      case "cryo":
        playCryo();
        break;
      case "prism":
        playPrism();
        break;
      case "hit":
        playHit();
        break;
      case "kill":
        playKill();
        break;
      case "shatter":
        playShatter();
        break;
      case "boom":
        playBoom();
        break;
      case "brownout":
        playBrownout();
        break;
      case "overload":
        playOverload();
        break;
      case "wiresnap":
        playWireSnap();
        break;
      case "horn":
        playHorn();
        break;
      case "claim":
        playClaim();
        break;
      case "extract":
        playExtract();
        break;
      case "upgrade":
        playUpgrade();
        break;
      case "victory":
        playVictory();
        break;
      case "defeat":
        playDefeat();
        break;
      case "hqhit":
        playHqHit();
        break;
      case "chime":
        playUnlockChime();
        break;
      case "emp":
        playEmp();
        break;
      case "hyperbeam":
        playHyperbeam();
        break;
      case "cluster":
        playCluster();
        break;
      case "flare":
        playFlare();
        break;
      case "storm":
        playStorm();
        break;
      case "freeze":
        playFreeze();
        break;
      case "basetier":
        playBaseTier();
        break;
      case "klaxon":
        playKlaxon();
        break;
      case "pickup":
        playPickup();
        break;
      case "fuse":
        playFuse();
        break;
    }
  }

  function setMuted(m: boolean): void {
    isMuted = m;
    applyMaster();
    applyMusic();
    if (m) nextBeatAt = 0;
    if (!m && ready()) playUnlockChime();
  }

  function muted(): boolean {
    return isMuted;
  }

  function contextState(): string {
    return ctx?.state ?? "uninitialized";
  }

  function setHum(load: number, brownout: boolean): void {
    humLoad = clamp01(load);
    humBrownout = brownout;
    if (!ready()) return;
    ensureHum();
    applyHum();
  }

  function tick(dt: number): void {
    tickDanger();
    scheduleMusic();
    if (!ready() || !humStarted || !humOsc || !buzzOsc || !humNoiseFilter) return;
    const step = dt > 0 ? dt : 0;
    humTime += step;
    humModAcc += step;
    if (humModAcc < 0.04) return;
    humModAcc = 0;

    const t = ctx!.currentTime;
    const brown = humBrownout;
    const rate = brown ? 8.5 : 2.1;
    const depth = brown ? 7 : 1.4;
    const base = brown ? 46 : HUM_BASE_HZ + humLoad * 10;
    const wobble = Math.sin(humTime * rate) * depth;
    humOsc.frequency.setTargetAtTime(Math.max(28, base + wobble), t, 0.04);
    if (brown) {
      buzzOsc.frequency.setTargetAtTime(88 + Math.sin(humTime * 13) * 14, t, 0.03);
      humNoiseFilter.frequency.setTargetAtTime(820 + Math.sin(humTime * 11) * 220, t, 0.05);
    }
  }

  setPlaybackSession();

  return {
    unlock,
    setMuted,
    muted,
    contextState,
    play,
    setHum,
    setHqDanger,
    setMusic,
    tick,
  };
}
