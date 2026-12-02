// test/unit/data.test.mjs — konsistensi data antar modul (tanpa DOM).
// Menjalankan:  npm test   (atau: node --test test/unit/)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { SCENES } from '../../src/dialogue.js';
import { t, LANG } from '../../src/i18n.js';
import { NG_QUOTES } from '../../src/ngplus.js';
import { PARAMS } from '../../src/enemy.js';
import { POSTS as COURT_POSTS } from '../../src/court.js';
import { PLANS } from '../../src/map.js';
import { POSTS as GUARD_POSTS } from '../../src/guard.js';
import { PROJECTS, TAXES } from '../../src/karta.js';
import { PROTOKOL } from '../../src/protokol.js';
import { SURAT } from '../../src/surat.js';
import { ARSIP } from '../../src/arsip.js';

const here = dirname(fileURLToPath(import.meta.url));
const src = (n) => readFileSync(join(here, '..', '..', 'src', n), 'utf8');
const game = src('game.js');

test('semua kunci dialog yang dipakai game.js ada di SCENES (ID & EN)', () => {
  const referenced = new Set([
    ...[...game.matchAll(/scene:\s*'([A-Za-z0-9_]+)'/g)].map((m) => m[1]),
    ...[...game.matchAll(/this\.say\('([A-Za-z0-9_]+)'\)/g)].map((m) => m[1]),
  ]);
  assert.ok(referenced.size > 30, 'harus ada puluhan referensi dialog');
  for (const key of referenced) {
    assert.ok(SCENES[key], `scene "${key}" dirujuk game.js tapi tidak ada di dialogue.js`);
    assert.ok(Array.isArray(SCENES[key].ID) && SCENES[key].ID.length, `scene "${key}" tanpa baris ID`);
    assert.equal(SCENES[key].ID.length, SCENES[key].EN.length, `scene "${key}": jumlah baris ID ≠ EN`);
    SCENES[key].ID.forEach((l, i) => assert.ok(l.text && l.who !== undefined, `scene "${key}" baris ${i} rusak`));
  }
});

test('i18n: kunci t() yang dipakai game.js ada di ID & EN, dan ID/EN punya kunci yang sama', () => {
  const ij = src('i18n.js');
  const iID = ij.indexOf('ID: {'), iEN = ij.indexOf('EN: {');
  const keys = (b) => new Set([...b.matchAll(/^\s{4}([A-Za-z0-9_]+):/gm)].map((m) => m[1]));
  const kID = keys(ij.slice(iID, iEN)), kEN = keys(ij.slice(iEN));
  assert.deepEqual([...kID].filter((k) => !kEN.has(k)), []);
  assert.deepEqual([...kEN].filter((k) => !kID.has(k)), []);
  for (const [, k] of game.matchAll(/\bt\('([A-Za-z0-9_]+)'/g)) {
    assert.ok(kID.has(k), `t('${k}') dipakai game.js tapi tidak ada di i18n.js`);
  }
  // fungsi bertanda t() harus aman dipanggil
  for (const lang of ['ID', 'EN']) {
    LANG.current = lang;
    assert.equal(typeof t('waveOf', 1, 2, '3'), 'string');
    assert.equal(typeof t('soundBtn', true), 'string');
    assert.equal(typeof t('hint'), 'string');
  }
  LANG.current = 'ID';
});

test('setiap babak yang diberi banner punya kutipan NG+ (ID & EN)', () => {
  for (const [, key] of game.matchAll(/this\.ban\('([A-Za-z0-9]+)'/g)) {
    if (key === 'HJ') continue; // selingan: banner sendiri, tanpa kutipan pinggir
    assert.ok(NG_QUOTES[key], `NG_QUOTES.${key} hilang`);
    assert.ok(NG_QUOTES[key].ID && NG_QUOTES[key].EN);
  }
});

test('jenis musuh yang di-spawn ada di PARAMS, dan PARAMS tidak punya kunci ganda', () => {
  const types = new Set([...game.matchAll(/\['([A-Za-z0-9_]+)',\s*(?:\{|[0-9-])/g)].map((m) => m[1]));
  const ignore = new Set(['prajaK', 'sundaPanah']); // prajaK dipetakan ke prajaB/prajaT sebelum spawn
  for (const ty of types) {
    if (ignore.has(ty)) continue;
    assert.ok(PARAMS[ty], `jenis musuh "${ty}" tidak ada di PARAMS`);
  }
  // kunci ganda di literal objek = definisi pertama diam-diam mati
  const ej = src('enemy.js');
  const names = [...ej.slice(ej.indexOf('export const PARAMS')).matchAll(/^\s{2}([A-Za-z0-9_]+):\s*\{ hp:/gm)].map((m) => m[1]);
  assert.equal(new Set(names).size, names.length, 'PARAMS punya kunci ganda: ' + names.filter((n, i) => names.indexOf(n) !== i));
});

test('kartu adegan non-tempur punya teks ID & EN lengkap', () => {
  const need = (o, fields, where) => {
    for (const f of fields) assert.ok(o[f] && String(o[f]).trim(), `${where}: kolom "${f}" kosong`);
  };
  COURT_POSTS.forEach((p) => { need(p, ['name', 'nameEn', 'sub', 'subEn'], 'court ' + p.id); p.candidates.forEach((c) => need(c, ['name', 'desc', 'descEn', 'effect', 'effectEn'], 'court ' + c.id)); });
  PLANS.forEach((p) => need(p, ['name', 'nameEn', 'desc', 'descEn', 'effect', 'effectEn'], 'map ' + p.id));
  GUARD_POSTS.forEach((p) => need(p, ['name', 'nameEn', 'desc', 'descEn', 'effect', 'effectEn'], 'guard ' + p.id));
  PROJECTS.forEach((p) => need(p, ['name', 'nameEn', 'desc', 'descEn', 'perPoint', 'perPointEn'], 'karta ' + p.id));
  TAXES.forEach((p) => need(p, ['name', 'nameEn', 'desc', 'descEn', 'effect', 'effectEn'], 'karta tax ' + p.id));
  PROTOKOL.forEach((p) => need(p, ['name', 'nameEn', 'desc', 'descEn', 'effect', 'effectEn'], 'protokol ' + p.id));
  SURAT.forEach((p) => need(p, ['name', 'nameEn', 'desc', 'descEn', 'effect', 'effectEn'], 'surat ' + p.id));
  ARSIP.forEach((p) => need(p, ['name', 'nameEn', 'desc', 'descEn', 'effect', 'effectEn'], 'arsip ' + p.id));
});
