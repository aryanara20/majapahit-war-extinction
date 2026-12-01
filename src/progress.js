// src/progress.js — catatan kecil di perangkat: sampai babak mana pemain pernah masuk.
// Tidak dipakai untuk mengubah permainan; hanya untuk menandai arsip di layar judul.
const KEY = 'mwe.progress.v1';

export function loadProgress() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { furthest: 0, lastKey: null, runs: 0, finished: 0 };
    const o = JSON.parse(raw);
    return { furthest: o.furthest || 0, lastKey: o.lastKey || null, runs: o.runs || 0, finished: o.finished || 0 };
  } catch (e) {
    return { furthest: 0, lastKey: null, runs: 0, finished: 0 };
  }
}

function save(o) {
  try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { /* mode privat: abaikan */ }
}

/** dipanggil setiap banner babak tampil */
export function markChapter(index, key) {
  const p = loadProgress();
  if (index > p.furthest || key) save({ ...p, furthest: Math.max(index, p.furthest), lastKey: key || p.lastKey });
}

export function markRun() {
  const p = loadProgress();
  save({ ...p, runs: p.runs + 1 });
}

export function markFinished() {
  const p = loadProgress();
  save({ ...p, finished: p.finished + 1, furthest: 9 });
}
