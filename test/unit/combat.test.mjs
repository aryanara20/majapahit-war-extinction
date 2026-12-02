// test/unit/combat.test.mjs — Enemy & karakter: parameter per instance, skala bos, dispose.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { el, installFakeDom } from './fakedom.mjs';

installFakeDom();
const THREE = await import('three');
const { Enemy, PARAMS, separationFor, shareAllies } = await import('../../src/enemy.js');
const { buildFighter, disposeFighter, BOSS_TYPES } = await import('../../src/characters.js');
const { survivorsOf, legacyOf } = await import('../../src/ringkasan.js');

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

test('fase 2 bos tidak mengubah PARAMS bersama (regresi: retry/bos berikutnya jadi permanen lebih cepat)', () => {
  const before = { ...PARAMS.kuti };
  const e = new Enemy(new THREE.Scene(), 'kuti', V());
  e.takeDamage(e.maxHp * 0.6, V(1, 0, 0), 0, 'heavy');
  assert.equal(e.phase2, true);
  assert.equal(e.p.speed, 3.35, 'instance memasuki fase 2');
  assert.equal(PARAMS.kuti.speed, before.speed, 'PARAMS bersama tidak boleh berubah');
  assert.equal(PARAMS.kuti.windup, before.windup);
  const e2 = new Enemy(new THREE.Scene(), 'kuti', V());
  assert.equal(e2.p.speed, before.speed, 'bos baru mulai dari statistik normal');
});

test('jenis tak dikenal jatuh ke prajurit biasa, bukan crash', () => {
  const e = new Enemy(new THREE.Scene(), 'jenisTidakAda', V());
  assert.equal(e.type, 'soldier');
  assert.ok(e.p.hp > 0);
});

test('setiap jenis bos di PARAMS diperbesar oleh buildFighter (dulu hanya 3 bos pertama)', () => {
  for (const ty of BOSS_TYPES) {
    assert.ok(PARAMS[ty], `PARAMS.${ty} hilang`);
    const f = buildFighter(ty);
    assert.equal(f.root.scale.x, 1.22, ty);
    disposeFighter(f);
  }
  assert.equal(buildFighter('soldier').root.scale.x, 1);
  assert.ok(BOSS_TYPES.has('terakhir') && BOSS_TYPES.has('komandan') && BOSS_TYPES.has('tandang'));
});

test('dispose() membuang material & panah, tidak melempar', () => {
  const scene = new THREE.Scene();
  const e = new Enemy(scene, 'archer', V(0, 0, -5));
  e.fireArrow({ pos: V(0, 0, 0) });
  assert.equal(e.arrows.length, 1);
  e.dispose();
  assert.equal(e.arrows.length, 0);
  assert.equal(scene.children.includes(e.rig.root), false);
});

test('separationFor: dua musuh bertumpuk saling mendorong, musuh jauh tidak', () => {
  const a = { p: { r: 0.4 }, pos: V(0, 0, 0), alive: true };
  const b = { p: { r: 0.4 }, pos: V(0.3, 0, 0), alive: true };
  const far = { p: { r: 0.4 }, pos: V(9, 0, 0), alive: true };
  const v = separationFor(a, [a, b, far]);
  assert.ok(v.x < 0, 'a terdorong menjauh dari b (ke -x)');
  const v2 = separationFor(a, [a, far]);
  assert.equal(v2.length(), 0);
});

test('shareAllies: pemanah di tembok tahu bila prajurit biasa sudah habis', () => {
  const archer = { p: { ranged: true }, isBoss: false, alive: true };
  const s1 = { p: {}, isBoss: false, alive: true };
  const s2 = { p: {}, isBoss: false, alive: false };
  shareAllies([archer, s1, s2]);
  assert.equal(archer._soldiersLeft, 1);
});

test('ringkasan: jumlah yang selamat selalu 0–9 dan warisan selalu terdefinisi', () => {
  assert.equal(survivorsOf({}), 3);
  const best = survivorsOf({
    appoint: { patih: 'nambi', senopati: 'sora' }, plan: 'ganding', guardPosts: ['a', 'b', 'c'],
    kartaPicks: { labor: { kanal: 1, pasar: 1 }, tax: 'ringan' }, protokolPick: 'adat', suratPick: 'barat', arsipPick: 'silsilah',
  });
  const worst = survivorsOf({ plan: 'kepung', kartaPicks: { labor: {}, tax: 'berat' }, protokolPick: 'diri', suratPick: 'bakar' });
  assert.ok(best >= 0 && best <= 9);
  assert.ok(worst >= 0 && worst <= 9);
  assert.ok(best > worst);
  for (const pick of ['silsilah', 'prasasti', 'pajak', undefined]) {
    assert.ok(typeof legacyOf({ arsipPick: pick }) === 'string');
  }
});
