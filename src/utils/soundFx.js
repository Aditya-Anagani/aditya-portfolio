// Tiny opt-in Web Audio API synthesizer for subtle game-UI feedback.
// Strictly muted by default until the visitor enables SFX in the Engine HUD.

let audioCtx = null;

function getContext() {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    audioCtx = new AudioCtx();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playTone({
  freq = 520,
  endFreq = null,
  duration = 0.06,
  gain = 0.035,
  type = "triangle",
} = {}) {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== null) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
  }

  amp.gain.setValueAtTime(0.0001, now);
  amp.gain.exponentialRampToValueAtTime(gain, now + 0.008);
  amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(amp);
  amp.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.01);
}

export const sfx = {
  click: () => playTone({ freq: 480, endFreq: 680, duration: 0.055, gain: 0.035 }),
  open: () => playTone({ freq: 340, endFreq: 620, duration: 0.11, gain: 0.04, type: "sine" }),
  close: () => playTone({ freq: 520, endFreq: 260, duration: 0.09, gain: 0.032, type: "sine" }),
  toggle: () => playTone({ freq: 620, endFreq: 860, duration: 0.05, gain: 0.028 }),
};
