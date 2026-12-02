// test/unit/cutscene.test.mjs — lewati satu langkah (SPASI) & pembatalan alur.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { el, installFakeDom } from './fakedom.mjs';

installFakeDom();
const THREE = await import('three');
const { Cutscene } = await import('../../src/cutscene.js');
const { RUN_ABORTED } = await import('../../src/runabort.js');

const tick = (ms) => new Promise((r) => setTimeout(r, ms));

function make() {
  const g = {
    cutsceneActive: false, cutCam: null, paused: false,
    arena: { state: {} },
    player: { pos: new THREE.Vector3() },
    camera: { position: new THREE.Vector3(), lookAt() {} },
    camYaw: 0, camPos: new THREE.Vector3(),
    sfx: { gong() {} },
  };
  return { g, c: new Cutscene(g) };
}

test('narasi: satu skip() menyelesaikan ketikan tanpa memotong jeda baca; skip() kedua memotong jeda', async () => {
  const { g, c } = make();
  const long = 'Kalimat panjang yang butuh waktu untuk diketik huruf demi huruf oleh efek mesin tik.';
  const t0 = Date.now();
  const p = c.play([{ narration: long, hold: 0.4 }]);   // hold dalam DETIK (0.4 dtk = 400 ms)
  await tick(60);
  assert.equal(c.active, true);
  c.skip();                                   // 1: selesaikan ketikan
  await tick(40);
  assert.equal(c.el.text.textContent, long);
  const t1 = Date.now();
  c.skip();                                   // 2: potong jeda tahan (400 ms) → hanya sisa jeda tutup 320 ms
  await p;
  assert.ok(Date.now() - t1 < 650, 'jeda tahan dipotong (tanpa skip: ≥ 400 + 320 ms)');
  assert.equal(g.cutsceneActive, false);
  assert.ok(Date.now() - t0 < 2000);
});

test('tanpa skip, langkah narasi berjalan penuh (hold dihormati)', async () => {
  const { c } = make();
  const t0 = Date.now();
  await c.play([{ narration: 'Pendek.', hold: 0.25 }]);
  assert.ok(Date.now() - t0 >= 250 + 320 - 60, 'hold + jeda tutup dihormati');
});

test('cancel() saat aktif → play() menolak RUN_ABORTED dan membersihkan status', async () => {
  const { g, c } = make();
  const p = c.play([{ narration: 'A', hold: 5 }, { narration: 'B', hold: 5 }]);
  await tick(50);
  c.cancel();
  await assert.rejects(p, (e) => e === RUN_ABORTED);
  assert.equal(c.active, false);
  assert.equal(c.cancelled, false);
  assert.equal(c.fast, false, 'fast dikembalikan (milik mode teater)');
  assert.equal(c.skipStep, false);
  assert.equal(g.cutsceneActive, false);
});

test('cancel() saat tidak aktif tidak melakukan apa-apa', () => {
  const { c } = make();
  c.cancel();
  assert.equal(c.cancelled, false);
});

test('mode teater (fast=true): semua langkah segera lewat, tidak melempar', async () => {
  const { c } = make();
  c.fast = true;
  const t0 = Date.now();
  await c.play([{ fade: 1, fadeDur: 2 }, { narration: 'A', hold: 5 }, { banner: { title: 'X', dur: 5000 } }]);
  assert.ok(Date.now() - t0 < 300);
  assert.equal(c.fast, true, 'fast tetap milik teater');
});

test('wait cutscene berhenti saat permainan dijeda', async () => {
  const { g, c } = make();
  g.paused = true;
  let done = false;
  const p = c.wait(50).then(() => { done = true; });
  await tick(200);
  assert.equal(done, false);
  g.paused = false;
  await p;
  assert.equal(done, true);
});
