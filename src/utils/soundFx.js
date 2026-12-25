// Zero-dependency procedural Web Audio API sound engine & ambient indie-game music.
// Respects browser autoplay rules by unlocking cleanly on the first user gesture.

let audioCtx = null;
let sfxEnabled = true;
let lastHoverTime = 0;

function getContext() {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    audioCtx = new AudioCtx();
  }
  return audioCtx;
}

export function unlockAudio() {
  const ctx = getContext();
  if (!ctx) return null;
  if (ctx.state === "suspended") {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

export function setSfxEnabled(value) {
  sfxEnabled = Boolean(value);
}

function playTone({
  freq = 520,
  endFreq = null,
  duration = 0.06,
  gain = 0.04,
  type = "triangle",
  delay = 0,
  force = false,
} = {}) {
  if (!force && !sfxEnabled) return;
  const ctx = getContext();
  if (!ctx || ctx.state !== "running") return;

  const start = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  if (endFreq !== null) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), start + duration);
  }

  amp.gain.setValueAtTime(0.0001, start);
  amp.gain.exponentialRampToValueAtTime(gain, start + 0.008);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  osc.connect(amp);
  amp.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

export const sfx = {
  click: (force = false) =>
    playTone({ freq: 500, endFreq: 720, duration: 0.055, gain: 0.036, type: "triangle", force }),

  hover: () => {
    const now = performance.now();
    if (now - lastHoverTime < 65) return;
    lastHoverTime = now;
    playTone({ freq: 920, endFreq: 1120, duration: 0.028, gain: 0.012, type: "sine" });
  },

  open: (force = false) => {
    playTone({ freq: 392, endFreq: 494, duration: 0.09, gain: 0.032, type: "sine", force });
    playTone({ freq: 587, endFreq: 784, duration: 0.14, gain: 0.034, type: "triangle", delay: 0.055, force });
  },

  close: () => {
    playTone({ freq: 523, endFreq: 330, duration: 0.11, gain: 0.028, type: "sine" });
  },

  toggle: (force = false) =>
    playTone({ freq: 660, endFreq: 880, duration: 0.05, gain: 0.028, type: "triangle", force }),

  step: () =>
    playTone({ freq: 587, endFreq: 659, duration: 0.05, gain: 0.026, type: "sine" }),

  wall: () =>
    playTone({ freq: 210, endFreq: 130, duration: 0.045, gain: 0.028, type: "square" }),

  pulse: () => {
    playTone({ freq: 140, endFreq: 64, duration: 0.28, gain: 0.08, type: "sine" });
    playTone({ freq: 523, endFreq: 784, duration: 0.22, gain: 0.03, type: "triangle", delay: 0.02 });
  },

  success: () => {
    playTone({ freq: 523.25, duration: 0.12, gain: 0.036, type: "triangle", delay: 0 });
    playTone({ freq: 659.25, duration: 0.14, gain: 0.036, type: "triangle", delay: 0.07 });
    playTone({ freq: 783.99, duration: 0.22, gain: 0.04, type: "sine", delay: 0.14 });
  },

  hit: () =>
    playTone({ freq: 540, endFreq: 840, duration: 0.075, gain: 0.045, type: "triangle" }),

  bonus: () => {
    playTone({ freq: 659.25, endFreq: 987.77, duration: 0.1, gain: 0.05, type: "triangle" });
    playTone({ freq: 1046.5, endFreq: 1318.5, duration: 0.16, gain: 0.045, type: "sine", delay: 0.06 });
  },

  miss: () =>
    playTone({ freq: 220, endFreq: 140, duration: 0.09, gain: 0.035, type: "sawtooth" }),
};

// =========================================
// CHILL AMBIENT BACKGROUND MUSIC ENGINE
// Plays an MP3 from siteConfig.bgMusicUrl (e.g. a downloaded NCS track)
// with smooth fade-in/out & volume control, or falls back cleanly to a
// warm, ultra-chill low-passed synth pad (zero 404 errors).
// =========================================

const CHORDS = [
  // Cmaj9 (warm low register)
  { pad: [130.81, 164.81, 196.0, 246.94], arp: [392.0, 493.88, 523.25] },
  // Am9
  { pad: [110.0, 130.81, 164.81, 196.0], arp: [329.63, 392.0, 440.0] },
  // Fmaj7
  { pad: [87.31, 130.81, 164.81, 196.0], arp: [329.63, 392.0, 440.0] },
  // G6
  { pad: [98.0, 123.47, 146.83, 196.0], arp: [293.66, 392.0, 493.88] },
];

class AmbientMusicEngine {
  constructor() {
    this.master = null;
    this.filter = null;
    this.loopTimer = null;
    this.audioEl = null;
    this.trackUrl = "";
    this.fadeTimer = null;
    this.isPlaying = false;
    this.volume = 0.22;
    this.chordIdx = 0;
  }

  configure(url) {
    const clean = typeof url === "string" ? url.trim() : "";
    if (clean === this.trackUrl) return;
    this.stop();
    this.trackUrl = clean;
    this.audioEl = null;
  }

  setVolume(value) {
    const next = Math.min(1, Math.max(0, Number(value)));
    if (Number.isNaN(next)) return;
    this.volume = next;

    if (this.audioEl && this.isPlaying) {
      this.audioEl.volume = next;
    }
    if (this.master && audioCtx && this.isPlaying) {
      const now = audioCtx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setTargetAtTime(Math.max(0.0001, next * 0.65), now, 0.08);
    }
  }

  ensureBus(ctx) {
    if (!this.master) {
      this.filter = ctx.createBiquadFilter();
      this.filter.type = "lowpass";
      this.filter.frequency.setValueAtTime(620, ctx.currentTime);
      this.filter.Q.setValueAtTime(0.6, ctx.currentTime);

      this.master = ctx.createGain();
      this.master.gain.setValueAtTime(0.0001, ctx.currentTime);

      this.filter.connect(this.master);
      this.master.connect(ctx.destination);
    }
  }

  scheduleChord(ctx) {
    if (!this.isPlaying || ctx.state !== "running") return;
    const chord = CHORDS[this.chordIdx % CHORDS.length];
    this.chordIdx += 1;
    const now = ctx.currentTime;
    const barDuration = 6.0;

    // Warm breathing ambient pad
    chord.pad.forEach((freq) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      osc.detune.setValueAtTime((Math.random() - 0.5) * 4, now);

      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.04, now + 1.6);
      g.gain.setValueAtTime(0.04, now + barDuration - 1.6);
      g.gain.exponentialRampToValueAtTime(0.0001, now + barDuration + 0.4);

      osc.connect(g);
      g.connect(this.filter);
      osc.start(now);
      osc.stop(now + barDuration + 0.5);
    });

    // Sparse, calm lo-fi notes
    chord.arp.forEach((freq, i) => {
      const t = now + i * 1.75 + 0.55;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);

      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.022, t + 0.08);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 2.1);

      osc.connect(g);
      g.connect(this.filter);
      osc.start(t);
      osc.stop(t + 2.2);
    });
  }

  fadeAudioElement(target, ms = 600) {
    if (!this.audioEl) return;
    if (this.fadeTimer) clearInterval(this.fadeTimer);
    const steps = 15;
    const start = this.audioEl.volume;
    let i = 0;
    this.fadeTimer = setInterval(() => {
      i += 1;
      const ratio = i / steps;
      this.audioEl.volume = Math.min(1, Math.max(0, start + (target - start) * ratio));
      if (i >= steps) {
        clearInterval(this.fadeTimer);
        this.fadeTimer = null;
        if (target <= 0.001 && !this.isPlaying) {
          this.audioEl?.pause();
        }
      }
    }, Math.max(16, Math.round(ms / steps)));
  }

  startSynth() {
    const ctx = unlockAudio();
    if (!ctx) return;
    this.ensureBus(ctx);

    const now = ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(Math.max(0.0001, this.master.gain.value), now);
    this.master.gain.linearRampToValueAtTime(Math.max(0.0001, this.volume * 0.65), now + 1.4);

    this.scheduleChord(ctx);
    this.loopTimer = setInterval(() => {
      this.scheduleChord(ctx);
    }, 6000);
  }

  start() {
    if (this.isPlaying) return;
    this.isPlaying = true;

    if (this.trackUrl) {
      if (!this.audioEl) {
        const el = new Audio(this.trackUrl);
        el.loop = true;
        el.preload = "auto";
        el.volume = 0;
        el.addEventListener("error", () => {
          if (this.isPlaying && !this.loopTimer) {
            this.audioEl = null;
            this.startSynth();
          }
        }, { once: true });
        this.audioEl = el;
      }
      this.audioEl
        .play()
        .then(() => {
          this.fadeAudioElement(this.volume, 800);
        })
        .catch(() => {
          // Autoplay blocked or file missing — fall back silently to chill synth
          if (this.isPlaying && !this.loopTimer) this.startSynth();
        });
      return;
    }

    this.startSynth();
  }

  stop() {
    this.isPlaying = false;
    if (this.loopTimer) {
      clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
    if (this.audioEl) {
      this.fadeAudioElement(0, 350);
    }
    if (this.master && audioCtx) {
      const now = audioCtx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setValueAtTime(Math.max(0.0001, this.master.gain.value), now);
      this.master.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
    }
  }
}

export const bgm = new AmbientMusicEngine();
