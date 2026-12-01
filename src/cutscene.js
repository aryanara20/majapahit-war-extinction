// src/cutscene.js — cutscene antar babak: banner chapter, kamera sinematik, narasi
// Semua langkah ditulis sebagai data agar mudah disusun per babak.
import * as THREE from 'three';

export class Cutscene {
  constructor(game) {
    this.g = game;
    this.el = {
      root: document.getElementById('cut'),
      fade: document.getElementById('cutFade'),
      textWrap: document.getElementById('cutTextWrap'),
      speaker: document.getElementById('cutSpeaker'),
      text: document.getElementById('cutText'),
      banner: document.getElementById('chapterBanner'),
      cbNum: document.getElementById('cbNum'),
      cbTitle: document.getElementById('cbTitle'),
      cbDate: document.getElementById('cbDate'),
      cbNote: document.getElementById('cbNote'),
    };
    this.cam = null;      // { from, to, look, t, dur }
    this.fast = false;
    this.abort = false;
    this.active = false;
  }

  show(on = true) {
    this.el.root.classList.toggle('on', on);
    this.el.root.classList.toggle('letter', on);
  }

  async play(steps) {
    this.active = true;
    this.g.cutsceneActive = true;
    this.hideRing(false);
    this.show(true);
    for (const step of steps) {
      if (this.abort) break;
      await this.step(step);
    }
    this.abort = false;
    this.hideText();
    this.el.fade.style.opacity = '0';
    this.g.cutsceneActive = false;
    this.g.cutCam = null;
    this.cam = null;
    this.show(false);
    this.hideRing(true);
    this.active = false;
  }

  hideRing(on) {
    const r = this.g.arena && this.g.arena.state && this.g.arena.state.ring;
    if (r) r.visible = !!on;
  }

  async step(s) {
    if (s.fade !== undefined) {
      this.el.fade.style.transition = `opacity ${s.fadeDur || 0.5}s`;
      this.el.fade.style.opacity = String(s.fade);
      await this.wait((s.fadeDur || 0.5) * 1000 + 60);
      return;
    }
    if (s.banner) {
      this.el.cbNum.textContent = s.banner.num || '';
      this.el.cbTitle.textContent = s.banner.title || '';
      // judul panjang (mis. "SIRNA ILANG KERTANING BHUMI") dikecilkan agar tidak menabrak baris lain
      this.el.cbTitle.classList.toggle('long', (s.banner.title || '').length > 14);
      this.el.cbDate.textContent = s.banner.date || '';
      // NG+: kutipan "salinan lain" di bawah tanggal
      this.el.cbNote.textContent = s.banner.note || '';
      const b = this.el.banner;
      b.classList.add('on');
      const inner = document.getElementById('cbInner');
      inner.style.animation = 'none';
      void inner.offsetWidth;
      inner.style.animation = '';
      try { this.g.sfx.gong(); } catch (e) { /* audio belum siap */ }
      await this.wait(s.banner.dur || 3200);
      b.classList.remove('on');
      return;
    }
    if (s.snap) {
      const g = this.g;
      const p = g.player.pos;
      g.camPos.set(p.x + Math.sin(g.camYaw) * 10.4, 5.75, p.z + Math.cos(g.camYaw) * 10.4);
      g.camera.position.copy(g.camPos);
      g.camera.lookAt(p.x, 1.42, p.z);
      this.cam = null;
      g.cutCam = null;
      await this.wait(120);
      return;
    }
    if (s.cam) {
      const c = s.cam;
      const from = this.g.camera.position.clone();
      const to = new THREE.Vector3(c.x, c.y, c.z);
      const look = new THREE.Vector3(c.lx, c.ly, c.lz);
      this.cam = { from, to, look, t: 0, dur: c.dur || 1.6 };
      this.g.cutCam = this.cam;
      await this.wait((c.dur || 1.6) * 1000);
      return;
    }
    if (s.line || s.narration) {
      const isNarr = !!s.narration;
      this.el.speaker.textContent = s.line ? s.line.who : '';
      this.el.text.className = isNarr ? 'narr' : '';
      this.el.textWrap.classList.add('on');
      await this.type((s.line ? s.line.text : s.narration), s.cps || 42);
      await this.wait((s.hold || 1.5) * 1000);
      this.el.textWrap.classList.remove('on');
      await this.wait(320);
      return;
    }
    if (s.wait) await this.wait(s.wait);
    if (s.sfx && this.g.sfx[s.sfx]) this.g.sfx[s.sfx]();
  }

  type(text, cps = 42) {
    if (this.fast) { this.el.text.textContent = text; return Promise.resolve(); }
    return new Promise((res) => {
      let i = 0;
      this.el.text.textContent = '';
      const iv = setInterval(() => {
        i += 2;
        this.el.text.textContent = text.slice(0, i);
        if (i >= text.length) { clearInterval(iv); res(); }
      }, 1000 / (cps * 2));
    });
  }

  hideText() {
    this.el.textWrap.classList.remove('on');
  }

  // fast = true → semua jeda dipotong (dipakai tombol LEWATI di mode teater).
  // Jeda dicek tiap 60 ms supaya tombol LEWATI langsung bereaksi, bukan menunggu
  // banner 3 detik selesai dulu.
  wait(ms) {
    if (this.fast) return Promise.resolve();
    return new Promise((res) => {
      const start = performance.now();
      const tick = () => {
        if (this.fast || performance.now() - start >= ms) { res(); return; }
        setTimeout(tick, 60);
      };
      tick();
    });
  }

  /** dipanggil tiap frame dari game untuk menggerakkan kamera sinematik */
  update(dt) {
    if (!this.cam) return;
    const c = this.cam;
    c.t = Math.min(1, c.t + dt / c.dur);
    const k = 1 - Math.pow(1 - c.t, 3);
    this.g.camera.position.lerpVectors(c.from, c.to, k);
    this.g.camera.lookAt(c.look);
  }
}
