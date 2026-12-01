// src/audio.js — semua suara dibuat prosedural (tanpa file aset)
// Drum perang, degup jantung, benturan baja, tangkisan.

// ---- ambience per arena: angin, air, drone (prosedural, tanpa file) ----
const AMB = {
  hutan:     { cut: 520, gain: 0.055, note: 'wind' },
  gerbang:   { cut: 430, gain: 0.045, note: 'wind' },
  pantai:    { cut: 980, gain: 0.075, note: 'sea' },
  alun:      { cut: 620, gain: 0.048, note: 'wind' },
  sawah:     { cut: 760, gain: 0.055, note: 'wind' },
  pejarakan: { cut: 360, gain: 0.050, note: 'drum' },
  istana:    { cut: 250, gain: 0.042, note: 'drone' },
  sadeng:    { cut: 840, gain: 0.062, note: 'wind' },
  bubat:     { cut: 900, gain: 0.052, note: 'drone' },
  paregreg:  { cut: 780, gain: 0.062, note: 'sea' },
  sirna:     { cut: 640, gain: 0.058, note: 'wind' },
};
// nada gamelan (pendekatan slendro): dipakai satu nada setiap gelombang naik
const NOTES = [261.6, 293.7, 349.2, 392.0, 440.0, 523.3];

export class Sfx {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.tension = 0;
    this.step = 0;
    this.nextNoteTime = 0;
    this.running = false;
  }

  init() {
    if (this.ctx) return;
    const C = window.AudioContext || window.webkitAudioContext;
    this.ctx = new C();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.55;
    this.master.connect(this.ctx.destination);

    // reverb-ish: short delay feedback untuk rasa ruang hutan
    this.delay = this.ctx.createDelay(0.4);
    this.delay.delayTime.value = 0.19;
    this.fb = this.ctx.createGain();
    this.fb.gain.value = 0.22;
    this.delay.connect(this.fb);
    this.fb.connect(this.delay);
    this.delay.connect(this.master);
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  }

  _tone(freq, dur, type = 'sine', gain = 0.5, slideTo = null) {
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t + dur);
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g);
    g.connect(this.master);
    g.connect(this.delay);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  _noise(dur, freq = 1200, q = 1, gain = 0.4, type = 'bandpass') {
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime;
    const len = Math.floor(this.ctx.sampleRate * dur);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const f = this.ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    src.connect(f); f.connect(g); g.connect(this.master); g.connect(this.delay);
    src.start(t);
  }

  // ---- ambience prosedural ----
  ambience(kind) {
    if (!this.ctx) return;
    const A = AMB[kind] || { cut: 600, gain: 0.045, note: 'wind' };
    this.ambKind = A.note;
    if (!this.amb) {
      const len = Math.floor(this.ctx.sampleRate * 4);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        last = 0.975 * last + 0.025 * w;      // noise "coklat": angin, bukan desis
        d[i] = last * 7;
      }
      const src = this.ctx.createBufferSource();
      src.buffer = buf; src.loop = true;
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass'; lp.frequency.value = A.cut; lp.Q.value = 0.7;
      const g = this.ctx.createGain(); g.gain.value = 0.0001;
      const lfo = this.ctx.createOscillator(); lfo.frequency.value = 0.06;
      const lfoGain = this.ctx.createGain(); lfoGain.gain.value = A.gain * 0.45;
      lfo.connect(lfoGain); lfoGain.connect(g.gain);
      src.connect(lp); lp.connect(g); g.connect(this.master);
      src.start(); lfo.start();
      this.amb = { src, lp, g, lfo, lfoGain };
      this.ambBase = A.gain;
    }
    const t = this.ctx.currentTime;
    this.ambBase = A.gain;
    this.amb.lp.frequency.setTargetAtTime(A.cut, t, 0.9);
    this.amb.lfoGain.gain.setTargetAtTime(A.gain * 0.45, t, 0.9);
    this.amb.g.gain.setTargetAtTime(this.muted ? 0 : A.gain, t, 1.4);
  }

  ambienceStop() {
    if (!this.amb || !this.ctx) return;
    this.amb.g.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.7);
  }

  /** satu nada gamelan: dipakai saat gelombang naik (tension naik) */
  note(level = 1) {
    if (!this.ctx || this.muted) return;
    const f = NOTES[Math.max(0, Math.min(NOTES.length - 1, level))];
    this._tone(f, 1.6, 'triangle', 0.055, f * 0.998);
    this._tone(f * 2.004, 1.1, 'sine', 0.028, f * 1.99);
  }

  // ---- haptic ringan: getar pendek supaya pukulan terasa di tangan ----
  // Diabaikan diam-diam bila perangkat tidak mendukung (desktop) atau diblokir.
  buzz(p) {
    try {
      if (this.noHaptic) return;
      if (navigator && typeof navigator.vibrate === 'function') navigator.vibrate(p);
    } catch (e) { /* tanpa getar pun jalan */ }
  }

  // ---- efek ----
  swing() { this._noise(0.13, 2600, 0.7, 0.16, 'highpass'); }
  hit() { this._noise(0.16, 380, 0.6, 0.5); this._tone(120, 0.14, 'sine', 0.5, 60); this.buzz(16); }
  heavyHit() { this._noise(0.28, 260, 0.5, 0.6); this._tone(80, 0.3, 'square', 0.35, 38); this.buzz(40); }
  parry() { this._tone(1750, 0.16, 'square', 0.16, 2300); this._noise(0.09, 5200, 2, 0.28, 'highpass'); this.buzz([12, 34, 22]); }
  block() { this._noise(0.12, 900, 1.2, 0.34); this.buzz(12); }
  hurt() { this._tone(180, 0.26, 'sawtooth', 0.22, 70); this._noise(0.18, 300, 0.8, 0.3); this.buzz([28, 28, 30]); }
  fizzle() { this._noise(0.45, 2400, 0.6, 0.22, 'highpass'); this._tone(140, 0.3, 'sine', 0.12, 60); }
  death() { this._tone(90, 0.7, 'triangle', 0.3, 30); this._noise(0.5, 200, 0.6, 0.3); this.buzz([60, 50, 90]); }
  roar() { this._tone(70, 0.9, 'sawtooth', 0.25, 110); this._noise(0.8, 320, 0.7, 0.22); this.buzz([34, 46, 34]); }
  gong() {
    [180, 268, 402, 604].forEach((f, i) => setTimeout(() => this._tone(f, 1.5 - i * 0.2, 'sine', 0.16 - i * 0.03), i * 12));
    this._noise(0.5, 800, 0.4, 0.2);
    this.buzz(22);
  }
  heartbeat() { this._tone(58, 0.16, 'sine', 0.5, 40); setTimeout(() => this._tone(48, 0.2, 'sine', 0.3, 32), 150); }

  // ---- sequencer drum perang ----
  startMusic() {
    if (this.running || !this.ctx) return;
    this.running = true;
    this.nextNoteTime = this.ctx.currentTime + 0.1;
    this._timer = setInterval(() => this._scheduler(), 25);
  }
  stopMusic() {
    this.running = false;
    clearInterval(this._timer);
  }
  setTension(level) {
    const prev = this.tension;
    this.tension = Math.max(0, Math.min(3, level));
    if (this.tension > prev) this.note(this.tension + 1);
  }

  _scheduler() {
    if (!this.ctx || this.muted) return;
    const tempo = [72, 88, 104, 128][this.tension];
    const stepDur = 60 / tempo / 2;
    while (this.nextNoteTime < this.ctx.currentTime + 0.12) {
      this._playStep(this.step, this.nextNoteTime);
      this.step = (this.step + 1) % 16;
      this.nextNoteTime += stepDur;
    }
  }

  _playStep(s, time) {
    const T = this.tension;
    const kickPat = [
      [0, 8], [0, 6, 8], [0, 4, 6, 10, 12], [0, 3, 4, 6, 8, 11, 12, 14],
    ][T];
    const tomPat = [
      [], [12], [2, 10, 14], [2, 7, 10, 13, 15],
    ][T];
    if (kickPat.includes(s)) this._toneAt(56, 0.2, 'sine', 0.5, time, 34);
    if (tomPat.includes(s)) this._noiseAt(0.11, 210, 1.4, 0.3, time);
    if (T >= 2 && s % 8 === 4) this._toneAt(120, 0.09, 'square', 0.09, time, 80);
    if (T === 3 && (s === 7 || s === 15)) this._noiseAt(0.16, 3200, 2, 0.16, time, 'highpass');
  }

  _toneAt(freq, dur, type, gain, time, slideTo) {
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, time);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, time + dur);
    g.gain.setValueAtTime(gain, time);
    g.gain.exponentialRampToValueAtTime(0.001, time + dur);
    o.connect(g); g.connect(this.master); g.connect(this.delay);
    o.start(time); o.stop(time + dur + 0.02);
  }
  _noiseAt(dur, freq, q, gain, time, type = 'bandpass') {
    const len = Math.floor(this.ctx.sampleRate * dur);
    const bw = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = bw.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = this.ctx.createBufferSource(); src.buffer = bw;
    const f = this.ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(gain, time);
    g.gain.exponentialRampToValueAtTime(0.001, time + dur);
    src.connect(f); f.connect(g); g.connect(this.master);
    src.start(time);
  }
}
