// audio.js — every sound is synthesized with WebAudio: a pentatonic
// chime that climbs with each find, a soft thud for a wrong click,
// a sparkle for hints and a little arpeggio for a cleared picture.

const LADDER = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];

export class SoundBank {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  wake() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  }

  tone(freq, at, dur, type = 'sine', gain = 0.16) {
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime + at;
    const osc = this.ctx.createOscillator();
    const amp = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    amp.gain.setValueAtTime(0, t);
    amp.gain.linearRampToValueAtTime(gain, t + 0.015);
    amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(amp).connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.05);
  }

  find(step) {
    const base = LADDER[Math.min(step, LADDER.length - 1)];
    this.tone(base, 0, 0.5, 'sine', 0.2);
    this.tone(base * 2, 0.02, 0.35, 'triangle', 0.07);
    this.tone(base * 1.5, 0.09, 0.4, 'sine', 0.1);
  }

  wrong() {
    this.tone(140, 0, 0.22, 'triangle', 0.18);
    this.tone(98, 0.03, 0.28, 'sine', 0.14);
  }

  hint() {
    [1567.98, 2093.0, 2637.02].forEach((f, i) => this.tone(f, i * 0.07, 0.3, 'sine', 0.08));
  }

  tick() {
    this.tone(1174.66, 0, 0.08, 'square', 0.035);
  }

  clear() {
    [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((f, i) =>
      this.tone(f, i * 0.11, 0.55, 'triangle', 0.16));
  }

  lose() {
    [392, 329.63, 261.63].forEach((f, i) => this.tone(f, i * 0.16, 0.5, 'triangle', 0.14));
  }

  click() {
    this.tone(783.99, 0, 0.09, 'triangle', 0.08);
  }
}
