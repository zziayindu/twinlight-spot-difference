// audio.js — small WebAudio chimes, synthesized live. No audio files.

let ctx = null;
let muted = false;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = "sine", gain = 0.12) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t = ac.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(0.0001, t);
  amp.gain.exponentialRampToValueAtTime(gain, t + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

export function soundFound(streak = 1) {
  const base = 660 + Math.min(streak, 6) * 55;
  tone(base, 0, 0.22, "sine", 0.14);
  tone(base * 1.335, 0.07, 0.26, "sine", 0.12);
  tone(base * 2, 0.14, 0.3, "triangle", 0.07);
}

export function soundMiss() {
  tone(196, 0, 0.2, "triangle", 0.1);
  tone(147, 0.09, 0.26, "triangle", 0.09);
}

export function soundHint() {
  tone(1046, 0, 0.18, "sine", 0.08);
  tone(1568, 0.1, 0.24, "sine", 0.06);
}

export function soundWin() {
  [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, i * 0.11, 0.42, "triangle", 0.11));
  tone(2093, 0.58, 0.6, "sine", 0.06);
}

export function soundClick() {
  tone(880, 0, 0.07, "triangle", 0.05);
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

export function isMuted() {
  return muted;
}
