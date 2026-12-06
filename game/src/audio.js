// Sound: tiny synthesized effects through WebAudio, no audio files.
// Everything is a few oscillators, so the game stays fully offline.
let ctx = null;
let muted = false;

function audio() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  return ctx;
}

export function setMuted(m) {
  muted = m;
}

export function isMuted() {
  return muted;
}

function tone(freq, dur, type, vol, when = 0, slideTo = null) {
  if (muted) return;
  const ac = audio();
  if (!ac) return;
  const t0 = ac.currentTime + when;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(vol, t0 + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export const sfx = {
  // A soft footstep tick while Wren walks.
  step() { tone(180, 0.06, 'triangle', 0.05, 0, 120); },
  // Clicking a hotspot.
  click() { tone(660, 0.08, 'sine', 0.12, 0, 520); },
  // Picking something up: a little two-note chime.
  pickup() { tone(523, 0.12, 'sine', 0.14); tone(784, 0.18, 'sine', 0.12, 0.09); },
  // A door creaking open.
  door() { tone(140, 0.4, 'sawtooth', 0.05, 0, 90); tone(220, 0.3, 'triangle', 0.05, 0.15, 160); },
  // The flint spark: a bright snap.
  spark() { tone(2400, 0.05, 'square', 0.06); tone(1800, 0.07, 'square', 0.05, 0.04); },
  // The lantern catching: a warm rising arpeggio.
  lantern() {
    [392, 494, 587, 784, 988].forEach((f, i) => tone(f, 0.35, 'sine', 0.13, i * 0.09));
    tone(131, 1.2, 'triangle', 0.06, 0.1, 130);
  },
  // Winning: the festival theme, five notes and a low drum.
  win() {
    [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.4, 'triangle', 0.12, i * 0.12));
    tone(98, 0.5, 'sine', 0.2, 0);
    tone(98, 0.5, 'sine', 0.2, 0.6);
  },
  // A gentle refusal blip.
  nope() { tone(220, 0.15, 'sine', 0.08, 0, 180); },
};
