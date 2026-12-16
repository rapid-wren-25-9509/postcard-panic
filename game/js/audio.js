// POSTCARD PANIC! — tiny WebAudio synth: stamp thumps, chimes, fanfares.
let ctx = null, muted = false;
function ac() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, t0, dur, type = 'sine', vol = 0.16) {
  const a = ac(); if (!a || muted) return;
  const osc = a.createOscillator(), gain = a.createGain();
  osc.type = type; osc.frequency.setValueAtTime(freq, a.currentTime + t0);
  gain.gain.setValueAtTime(vol, a.currentTime + t0);
  gain.gain.exponentialRampToValueAtTime(0.001, a.currentTime + t0 + dur);
  osc.connect(gain).connect(a.destination);
  osc.start(a.currentTime + t0); osc.stop(a.currentTime + t0 + dur + 0.02);
}
export const sfx = {
  get muted() { return muted; },
  toggleMute() { muted = !muted; return muted; },
  stamp(combo = 1) {
    tone(140, 0, 0.14, 'triangle', 0.3);
    const base = 523 * Math.pow(1.059, Math.min(combo, 8));
    tone(base, 0.03, 0.16, 'sine', 0.18);
    tone(base * 1.5, 0.1, 0.2, 'sine', 0.16);
  },
  wrong() { tone(160, 0, 0.22, 'sawtooth', 0.12); tone(120, 0.08, 0.26, 'sawtooth', 0.12); },
  hint() { tone(880, 0, 0.14, 'sine', 0.12); tone(1174, 0.09, 0.2, 'sine', 0.12); },
  tick() { tone(1046, 0, 0.06, 'square', 0.05); },
  swap() { tone(392, 0, 0.12, 'triangle', 0.14); tone(587, 0.08, 0.16, 'triangle', 0.14); },
  fanfare() { [523, 659, 784, 1046, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.32, 'triangle', 0.18)); },
  lose() { [392, 330, 262].forEach((f, i) => tone(f, i * 0.18, 0.3, 'triangle', 0.16)); },
  click() { tone(660, 0, 0.07, 'triangle', 0.1); },
};
