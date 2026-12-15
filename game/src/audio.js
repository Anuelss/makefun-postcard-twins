// Tiny WebAudio chimes, synthesized on the spot — no audio files to load.
// The context is created lazily on the first user gesture, as browsers ask.

let ctx = null;
let muted = false;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const env = ac.createGain();
  const start = ac.currentTime + at;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  env.gain.setValueAtTime(0, start);
  env.gain.linearRampToValueAtTime(gain, start + 0.015);
  env.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  osc.connect(env).connect(ac.destination);
  osc.start(start);
  osc.stop(start + dur + 0.05);
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

export function isMuted() {
  return muted;
}

// A rising two-note chime; higher streaks ring a little brighter.
export function playFind(streak) {
  const lift = Math.min(streak, 8) * 30;
  tone(660 + lift, 0, 0.16, 'sine', 0.18);
  tone(990 + lift, 0.09, 0.24, 'sine', 0.18);
  tone(1320 + lift, 0.18, 0.3, 'triangle', 0.1);
}

export function playWrong() {
  tone(196, 0, 0.2, 'square', 0.07);
  tone(147, 0.1, 0.26, 'square', 0.07);
}

export function playHint() {
  tone(880, 0, 0.14, 'triangle', 0.13);
  tone(1175, 0.12, 0.2, 'triangle', 0.13);
}

export function playWin() {
  [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.13, 0.42, 'triangle', 0.16));
}

export function playLose() {
  [392, 330, 262, 196].forEach((f, i) => tone(f, i * 0.17, 0.4, 'sine', 0.15));
}

export function playTick() {
  tone(1047, 0, 0.07, 'sine', 0.06);
}
