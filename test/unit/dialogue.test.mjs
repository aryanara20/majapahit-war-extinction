// test/unit/dialogue.test.mjs — regresi: satu klik = satu langkah (dulu dua listener → satu klik melompati satu baris)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { el, installFakeDom } from './fakedom.mjs';

installFakeDom();
const { Dialogue, SCENES } = await import('../../src/dialogue.js');

function make() {
  const d = new Dialogue({ screen: el('div'), name: el('div'), text: el('div') });
  return d;
}
const tick = (ms) => new Promise((r) => setTimeout(r, ms));

test('satu klik saat huruf masih diketik → teks penuh, TIDAK pindah baris', () => {
  const d = make();
  let done = false;
  d.play('intro', 'ID', () => { done = true; });
  assert.equal(d.active, true);
  assert.equal(d.idx, 0);
  d.screen.click();                       // klik pertama: selesaikan ketikan saja
  assert.equal(d.idx, 0, 'klik pertama tidak boleh memindahkan baris');
  assert.equal(d.textEl.textContent, SCENES.intro.ID[0].text);
  d.screen.click();                       // klik kedua: baris berikutnya
  assert.equal(d.idx, 1);
});

test('menjelajah seluruh adegan: jumlah klik = jumlah baris × 2 (selesaikan ketik + lanjut), lalu selesai', async () => {
  const d = make();
  let done = false;
  d.play('intro', 'ID', () => { done = true; });
  const n = SCENES.intro.ID.length;
  for (let i = 0; i < n; i++) {
    d.screen.click();                     // selesaikan ketikan baris i
    assert.equal(d.idx, i);
    d.screen.click();                     // lanjut
  }
  assert.equal(done, true);
  assert.equal(d.active, false);
  await tick(30);
  d.screen.click();                       // layar sudah tutup → tidak apa-apa
  assert.equal(d.idx, n);
});

test('ketikan selesai sendiri setelah beberapa lama, lalu satu klik = satu baris', async () => {
  const d = make();
  d.play('boss', 'ID', () => {});
  await tick(1200);                       // interval 16 ms × 2 huruf → baris pendek selesai
  assert.equal(d.typing, false);
  const before = d.idx;
  d.screen.click();
  assert.equal(d.idx, before + 1);
});

test('cancel() menutup dialog tanpa memanggil onDone', () => {
  const d = make();
  let done = false;
  d.play('intro', 'ID', () => { done = true; });
  d.cancel();
  assert.equal(d.active, false);
  assert.equal(done, false);
  assert.equal(d.onDone, null);
});
