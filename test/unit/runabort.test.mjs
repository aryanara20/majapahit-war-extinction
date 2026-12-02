// test/unit/runabort.test.mjs — mekanika pembatalan alur (retry setelah mati / keluar ke menu).
// Regresi: alur lama pernah "bangkit lagi" setelah pemain retry → bos lama muncul di arena baru.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { el, installFakeDom } from './fakedom.mjs';

installFakeDom();
const { Game } = await import('../../src/game.js');
const { RUN_ABORTED } = await import('../../src/runabort.js');

const tick = (ms) => new Promise((r) => setTimeout(r, ms));

/** objek serupa Game tanpa WebGL: hanya bidang yang dipakai wait/say/waitForClear/abortRun */
function fakeGame(over = {}) {
  const g = Object.create(Game.prototype);
  g._pending = new Set();
  g._clearReject = null;
  g._sayReject = null;
  g.paused = false;
  g.player = { alive: true };
  g.enemies = [];
  g.cancelledDialogue = 0;
  g.dialogue = { cancel() { g.cancelledDialogue++; }, play(_k, _l, cb) { g._dialogueCb = cb; } };
  g.cutscene = { cancel() { g.cancelledCutscene = (g.cancelledCutscene || 0) + 1; } };
  g._scenes = [];
  Object.assign(g, over);
  return g;
}

test('wait(): ditolak RUN_ABORTED saat abortRun() — tidak menunggu sampai habis', async () => {
  const g = fakeGame();
  const t0 = Date.now();
  const p = g.wait(10_000);
  setTimeout(() => g.abortRun(), 20);
  await assert.rejects(p, (e) => e === RUN_ABORTED);
  assert.ok(Date.now() - t0 < 500, 'harus ditolak segera, bukan setelah 10 detik');
  assert.equal(g._pending.size, 0);
});

test('wait(): normally resolves; pause menahan hitungan', async () => {
  const g = fakeGame();
  await g.wait(40);                                   // normal
  g.paused = true;
  let resolved = false;
  const p = g.wait(60).then(() => { resolved = true; });
  await tick(200);
  assert.equal(resolved, false, 'saat jeda, wait tidak boleh selesai');
  g.paused = false;
  await p;
  assert.equal(resolved, true);
});

test('waitForClear(): pemain mati → ditolak (dulu: menunggu selamanya, lalu bangkit saat retry)', async () => {
  const g = fakeGame({ player: { alive: false } });
  await assert.rejects(g.waitForClear(), (e) => e === RUN_ABORTED);
});

test('waitForClear(): musuh masih hidup → menunggu; abortRun() menolaknya & menghentikan polling', async () => {
  const g = fakeGame({ enemies: [{ alive: true }] });
  const p = g.waitForClear();
  let settled = false;
  p.then(() => { settled = true; }, () => { settled = true; });
  await tick(60);
  assert.equal(settled, false, 'masih ada musuh → belum selesai');
  g.abortRun();
  await assert.rejects(p, (e) => e === RUN_ABORTED);
  assert.equal(g._clearReject, null);
});

test('waitForClear(): musuh habis → selesai, lalu mayat dibuang setelah animasi tumbang', async () => {
  const g = fakeGame({ enemies: [{ alive: false, disposed: false, dispose() { this.disposed = true; } }] });
  await g.waitForClear();
  await tick(2300);                                   // jeda buang mayat 2,2 dtk
  assert.equal(g.enemies.length, 0, 'musuh mati dibuang dari daftar');
});

test('say(): abortRun() menutup dialog & menolak', async () => {
  const g = fakeGame();
  const p = g.say('intro');
  assert.ok(g._sayReject, 'say mendaftarkan reject');
  g.abortRun();
  await assert.rejects(p, (e) => e === RUN_ABORTED);
  assert.equal(g.cancelledDialogue, 1);
});

test('abortRun(): adegan yang menggantung ditutup & openScene menerjemahkannya menjadi RUN_ABORTED', async () => {
  const g = fakeGame();
  const scene = {
    root: el('div'),
    resolve: null,
    open() {
      this.root.classList.add('on');
      return new Promise((res) => { this.resolve = res; });
    },
  };
  g._scenes = [scene];
  const p = g.openScene(scene, 'ID');
  assert.equal(scene.root.classList.contains('on'), true);
  g.abortRun();
  await assert.rejects(p, (e) => e === RUN_ABORTED);
  assert.equal(scene.root.classList.contains('on'), false, 'layar adegan ditutup');
  assert.equal(scene.resolve, null);
});

test('abortRun(): cutscene dibatalkan bila aktif', async () => {
  const g = fakeGame();
  g.cutscene = { active: true, cancel() { this.cancelled = true; } };
  g.abortRun();
  assert.equal(g.cutscene.cancelled, true);
});
