// test/unit/build.test.mjs — ekonomi MEMBANGUN TROWULAN (src/build.js): murni & deterministik.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom, resetFakeDom } from './fakedom.mjs';
import {
  createCity, canPlace, place, demolish, endYear, incomeOf, scoreCity, genTerrain,
  BUILDINGS, EVENTS, TIERS, YEARS, W, H,
} from '../../src/build.js';

const ev = (id) => EVENTS.find((e) => e.id === id);
const firstTile = (c, pred) => c.tiles.find(pred);

test('peta deterministik & layak: seed sama → peta sama; ada sungai, sawah, dan tanah kosong yang cukup', () => {
  const a = genTerrain(1334), b = genTerrain(1334), d = genTerrain(1335);
  assert.deepEqual(a.map((t) => t.terr), b.map((t) => t.terr));
  assert.notDeepEqual(a.map((t) => t.terr), d.map((t) => t.terr));
  const c = createCity(1334);
  assert.equal(c.tiles.length, W * H);
  for (const k of ['hutan', 'sadeng', 'bubat', 'sirna', 'paregreg', 'alun']) {
    const cc = createCity(1000 + k.length * 37);
    const n = (t) => cc.tiles.filter((q) => q.terr === t).length;
    assert.ok(n('sungai') >= 4, k + ': sungai');
    assert.ok(n('sawah') >= 4, k + ': sawah');
    assert.ok(n('tanah') >= 10, k + ': tanah');
  }
});

test('aturan penempatan: bendung hanya di sungai, bangunan lain hanya di tanah; kas berkurang sesuai biaya', () => {
  const c = createCity(1334);
  const river = firstTile(c, (t) => t.terr === 'sungai');
  const ground = firstTile(c, (t) => t.terr === 'tanah');
  const farm = firstTile(c, (t) => t.terr === 'sawah');
  assert.equal(canPlace(c, 'bendung', river.x, river.y).ok, true);
  assert.equal(canPlace(c, 'pasar', river.x, river.y).ok, false);
  assert.equal(canPlace(c, 'pasar', farm.x, farm.y).ok, false, 'sawah bukan tanah kosong');
  const k0 = c.kas;
  assert.equal(place(c, 'pasar', ground.x, ground.y), true);
  assert.equal(c.kas, k0 - 3);
  assert.equal(canPlace(c, 'pedudan', ground.x, ground.y).ok, false, 'petak sudah terisi');
});

test('kas tidak cukup → ditolak; bongkar mengembalikan kas penuh', () => {
  const c = createCity(1334);
  c.kas = 1;
  const g = firstTile(c, (t) => t.terr === 'tanah');
  assert.equal(place(c, 'pasar', g.x, g.y), false);
  c.kas = 10;
  assert.equal(place(c, 'pasar', g.x, g.y), true);
  assert.equal(c.kas, 7);
  assert.equal(demolish(c, g.x, g.y), true);
  assert.equal(c.kas, 10);
});

test('sawah terairi bendung menghasilkan; sawah kering tidak; pasar & pedudan saling menguatkan', () => {
  const c = createCity(1334);
  // cari sungai yang punya sawah di sekelilingnya
  let best = null;
  for (const t of c.tiles) {
    if (t.terr !== 'sungai') continue;
    const farms = c.neighbors(t.x, t.y).filter((n) => n.terr === 'sawah').length;
    if (!best || farms > best.farms) best = { t, farms };
  }
  assert.ok(best && best.farms >= 1);
  place(c, 'bendung', best.t.x, best.t.y);
  const inc = incomeOf(c);
  assert.ok(inc.irrigated >= best.farms, 'sawah terairi terhitung');
  assert.ok(inc.kas >= 1 + 2 * best.farms);
  // tanpa bendung → sawah tidak menghasilkan apa pun
  const d = createCity(1334);
  assert.equal(incomeOf(d).irrigated, 0);
  // pasar + pedudan bersebelahan: cari dua tanah kosong yang bertetangga
  let g = null, n = null;
  for (const t of c.tiles) {
    if (t.terr !== 'tanah' || t.b) continue;
    const q = c.neighbors(t.x, t.y).find((q2) => q2.terr === 'tanah' && !q2.b);
    if (q) { g = t; n = q; break; }
  }
  assert.ok(g && n, 'ada dua tanah kosong bertetangga');
  place(c, 'pasar', g.x, g.y);
  place(c, 'pedudan', n.x, n.y);
  const inc2 = incomeOf(c);
  assert.ok(inc2.makmur >= 2 + 1 + 1, 'pasar+pedudan: kemakmuran bertambah dari ketetanggan');
});

test('kejadian tahunan: bangunan yang tepat menahan akibatnya (razia←benteng, banjir←bendung, wabah←pasar, utusan←candi)', () => {
  const mk = (eventId, buildId) => {
    const c = createCity(1334);
    c.events = [ev(eventId)];
    if (buildId) {
      const t = c.tiles.find((q) => !q.b && q.terr === BUILDINGS.find((b) => b.id === buildId).need);
      c.kas = 20;
      assert.equal(place(c, buildId, t.x, t.y), true);
      c.kas = 10;
    }
    const before = { kas: c.kas, makmur: c.makmur };
    const rec = endYear(c);
    return { rec, dkas: c.kas - before.kas, c };
  };
  const raid = mk('razia', null), raidWalled = mk('razia', 'benteng');
  assert.equal(raid.rec.protectedBy, null);
  assert.equal(raidWalled.rec.protectedBy, 'benteng');
  assert.ok(raidWalled.dkas > raid.dkas, 'benteng menyimpan kas dari razia');
  const flood = mk('banjir', null), floodWeir = mk('banjir', 'bendung');
  assert.equal(floodWeir.rec.protectedBy, 'bendung');
  assert.ok(floodWeir.dkas > flood.dkas, 'bendung menyimpan kas dari banjir');
  assert.equal(mk('wabah', 'pasar').rec.protectedBy, 'pasar');
  assert.equal(mk('utusan', 'candi').rec.protectedBy, 'candi');
  // tahun bertambah; lima tahun lalu habis
  const c = createCity(1334);
  for (let i = 0; i < YEARS; i++) endYear(c);
  assert.equal(c.year, YEARS + 1);
  assert.equal(c.log.length, YEARS);
});

test('skor: tier turun monotonic terhadap kemakmuran; prajurit sekutu = min(4, tier + benteng)', () => {
  const c = createCity(1334);
  c.makmur = 40; c.tiles[0].b = 'benteng'; c.tiles[1].b = 'benteng';
  const hi = scoreCity(c);
  assert.equal(hi.tier, 0);
  assert.equal(hi.allies, 4);
  c.makmur = 0; c.tiles[1].b = null;
  const lo = scoreCity(c);
  assert.equal(lo.tier, 3);
  assert.equal(lo.allies, 1);
  assert.ok(hi.heal > lo.heal && hi.hp > lo.hp);
  for (let i = 1; i < TIERS.length; i++) assert.ok(TIERS[i].min < TIERS[i - 1].min);
});

test('UI + auto(): lima tahun dimainkan sendiri lewat DOM palsu, resolve dengan skor yang masuk akal', async () => {
  resetFakeDom(); installFakeDom();
  const { Build } = await import('../../src/build.js');
  const sfx = { gong() {}, note() {} };
  const b = new Build({ sfx });
  const p = b.open('ID');
  assert.equal(b.root.classList.contains('on'), true);
  const r = b.auto();
  const out = await p;
  assert.deepEqual(out, r);
  assert.equal(r.tier >= 0 && r.tier <= 3, true);
  assert.ok(r.makmur >= 10, 'pembangunan otomatis minimal "kota yang bertahan": ' + r.makmur);
  assert.ok(r.counts.bendung >= 1 && r.counts.pasar >= 1);
  assert.equal(b.resolve, null, 'selesai: tidak ada promise menggantung');
  // EN: teks berbeda, logika sama
  const b2 = new Build({ sfx });
  const p2 = b2.open('EN');
  const r2 = b2.auto();
  assert.equal((await p2).nameEn, r2.nameEn);
  assert.notEqual(r2.nameEn, r.name);
});
