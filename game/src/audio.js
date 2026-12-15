// audio.js — procedural WebAudio sounds. No audio files, no network.
let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const ac = ensure();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  const t = ac.currentTime + at;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(gain, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

export const sound = {
  get muted() { return muted; },
  toggleMute() { muted = !muted; return muted; },
  unlock() { ensure(); },
  find(combo = 0) {
    const base = 660 * Math.pow(1.059, Math.min(combo, 8));
    tone(base, 0, 0.22, 'sine', 0.18);
    tone(base * 1.335, 0.07, 0.3, 'sine', 0.16);
    tone(base * 2, 0.14, 0.34, 'triangle', 0.1);
  },
  miss() {
    tone(196, 0, 0.2, 'square', 0.06);
    tone(147, 0.08, 0.26, 'square', 0.06);
  },
  hint() {
    tone(1180, 0, 0.35, 'sine', 0.1);
    tone(1560, 0.12, 0.4, 'sine', 0.08);
  },
  tick() { tone(990, 0, 0.07, 'triangle', 0.07); },
  win() {
    [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.13, 0.42, 'triangle', 0.16));
    tone(1319, 0.55, 0.6, 'sine', 0.14);
  },
  lose() {
    [392, 330, 262].forEach((f, i) => tone(f, i * 0.18, 0.4, 'triangle', 0.13));
  },
  click() { tone(740, 0, 0.08, 'triangle', 0.08); },
};
