// test/headless/flow.test.mjs — ALUR PENUH tanpa browser: Game asli di Node
// (WebGLRenderer di-stub, DOM palsu). Memainkan seluruh 11 arena + selingan NG+,
// dengan musuh "dibunuh" otomatis, dialog diklik otomatis, adegan dikonfirmasi otomatis.
//
//   node --import ./test/headless/register.mjs --test test/headless/flow.test.mjs
//
// Yang diuji di sini adalah yang tidak bisa dilihat dari build: urutan alur,
// pembatalan alur saat retry / keluar ke menu (dulu: bos hantu muncul di arena baru),
// jeda, target Tab, dan bisu-suara.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom, resetFakeDom } from '../unit/fakedom.mjs';

installFakeDom();

const { Game } = await import('../../src/game.js');
const { LANG } = await import('../../src/i18n.js');
const { Enemy, PARAMS } = await import('../../src/enemy.js');
const { RUN_ABORTED } = await import('../../src/runabort.js');

const tick = (ms) => new Promise((r) => setTimeout(r, ms));
// PENTING: untuk objek game (Player/Enemy/Ally) pakai assert.ok(a === b, pesan), BUKAN assert.equal(a, b):
// saat gagal, assert.equal membuat diff dengan util.inspect terhadap graf THREE + DOM → memori membengkak (OOM).
const isSame = (a, b, msg) => assert.ok(a === b, msg);

/** Jadikan permainan berjalan sendiri: frame 60 Hz, klik dialog, konfirmasi adegan, bunuh musuh. */
function autopilot(game, { kill = true } = {}) {
  const log = { arenas: [], bosses: [], runs: [], bossSpeeds: [], lastBossId: -1, alliesMax: 0, siegeFrames: 0, buildTier: null };
  const opt = { kill, clickDialogue: true, spareBoss: false };
  const origArena = game.enterArena.bind(game);
  game.enterArena = async (kind) => { log.arenas.push(kind); return origArena(kind); };
  const origBoss = game.runBoss.bind(game);
  game.runBoss = async (key, label) => { log.bosses.push(key); return origBoss(key, label); };
  const origRun = game.startRun.bind(game);
  game.startRun = async (act, ng) => { log.runs.push(act); return origRun(act, ng); };
  log.dialogues = [];
  const origSay = game.dialogue.play.bind(game.dialogue);
  game.dialogue.play = (key, lang, cb) => { log.dialogues.push(key); return origSay(key, lang, cb); };

  game.cutscene.fast = true;          // cutscene: tanpa jeda (seperti LEWATI di mode teater)
  game.timeScale = 25;                // wait() antar gelombang: 25× lebih cepat

  let frames = 0;
  const iv = setInterval(() => {
    frames++;
    try { game.frame(); } catch (e) { log.frameError = e; return; }
    const b = game.boss;
    if (b && b.id !== log.lastBossId) { log.lastBossId = b.id; log.bossSpeeds.push({ type: b.type, speed: b.p.speed }); }
    if (game.siege) log.siegeFrames++;
    log.alliesMax = Math.max(log.alliesMax, game.allies.filter((a) => a.alive).length);
    if (game.buildResult) log.buildTier = game.buildResult.tier;
    // dialog: dua klik per baris (selesaikan ketik + lanjut)
    if (opt.clickDialogue && game.dialogue.active) game.dialogue.advance();
    // adegan non-tempur: pilih & konfirmasi
    confirmScenes(game);
    // musuh: tumbang
    if (opt.kill) for (const e of game.enemies) {
      if (opt.spareBoss && e === game.boss) continue;
      if (e.alive) { e.hp = 0; e.dead = true; e.deadT = 0; e.state = 'dead'; }
    }
  }, 16);
  return { log, opt, stop: () => clearInterval(iv), frames: () => frames };
}

function confirmScenes(game) {
  const g = game;
  if (g.courtOpen && g.court.resolve) {
    g.court.picked = { patih: 'nambi', senopati: 'sora' }; g.court.btn.disabled = false; g.court.confirm(); return;
  }
  if (g.mapOpen && g.warMap.resolve) {
    g.warMap.plan = 'ganding'; g.warMap.envoyEl.checked = true; g.warMap.btn.disabled = false; g.warMap.confirm(); return;
  }
  if (g.guardOpen && g.nightWatch.resolve) {
    g.nightWatch.picked = ['gerbang', 'pasar', 'pendopo']; g.nightWatch.btn.disabled = false; g.nightWatch.confirm(); return;
  }
  if (g.kartaOpen && g.karta.resolve) {
    g.karta.labor = { kanal: 1, pasar: 1, benteng: 1 }; g.karta.tax = 'ringan'; g.karta.btn.disabled = false; g.karta.confirm(); return;
  }
  if (g.protokolOpen && g.protokol.resolve) { g.protokol.choice = 'adat'; g.protokol.btn.disabled = false; g.protokol.confirm(); return; }
  if (g.suratOpen && g.surat.resolve) { g.surat.choice = 'barat'; g.surat.btn.disabled = false; g.surat.confirm(); return; }
  if (g.arsipOpen && g.arsip.resolve) { g.arsip.choice = 'silsilah'; g.arsip.btn.disabled = false; g.arsip.confirm(); return; }
  if (g.buildOpen && g.build.resolve) { g.build.auto(); return; }        // MEMBANGUN TROWULAN: dimainkan otomatis
  if (g.ringkasan.resolve) { g.ringkasan.close(); return; }
}

async function waitFor(pred, ms, what, ap = null) {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) {
    if (ap && ap.log.frameError) assert.fail('error di frame(): ' + (ap.log.frameError.stack || ap.log.frameError));
    if (await pred()) return true;
    await tick(20);
  }
  assert.fail('timeout menunggu: ' + what);
}

// 'alun' kedua = latar babak MEMBANGUN TROWULAN (bukan pertarungan; tidak ada bos)
const FULL_ARENAS = ['hutan', 'gerbang', 'pantai', 'alun', 'pejarakan', 'istana', 'sadeng', 'alun', 'bubat', 'paregreg', 'sirna'];
const FULL_BOSSES = ['hutan', 'gerbang', 'pantai', 'alun', 'pejarakan', 'istana', 'sadeng', 'bubat', 'paregreg', 'sirna'];

function newGame() {
  LANG.current = 'ID';
  resetFakeDom();                       // DOM palsu segar: tiap Game terisolasi
  localStorage.clear();                  // progress bersih (Object.keys tidak melihat storage palsu)
  return new Game();
}

test('alur penuh NG+: 11 arena + selingan hujan sampai TAMAT tanpa error', async () => {
  const game = newGame();
  const ap = autopilot(game);
  try {
    game.startRun('hutan', true);
    await waitFor(() => game.mode === 'end' && game.finalEnd, 90_000, 'layar TAMAT', ap);
    assert.equal(game.ui.end.classList.contains('on'), true);
    assert.equal(ap.log.frameError, undefined, 'tidak ada error di frame(): ' + (ap.log.frameError && ap.log.frameError.stack));
    assert.deepEqual(ap.log.arenas, ['hutan', 'gerbang', 'pantai', 'alun', 'pejarakan', 'istana', 'sadeng', 'alun', 'bubat', 'paregreg', 'hujan', 'sirna']);
    // babak MEMBANGUN TROWULAN dijalankan & hasilnya dipakai; PERANG BESAR dengan prajurit sekutu terjadi
    assert.ok(game.buildResult && game.buildResult.tier >= 0 && game.buildResult.tier <= 3, 'mini-game kota selesai: ' + JSON.stringify(game.buildResult));
    assert.ok(game.buildResult.makmur >= 10, 'kemakmuran ≥ 10');
    assert.ok(game.siegeAllies >= 2 && game.siegeAllies <= 6, 'prajurit sekutu: ' + game.siegeAllies);
    assert.ok(ap.log.alliesMax >= 2, 'prajurit sekutu muncul di 1478: ' + ap.log.alliesMax);
    assert.ok(ap.log.siegeFrames > 10, 'pengepungan berjalan: ' + ap.log.siegeFrames + ' frame');
    assert.ok(game.healBonus >= game.buildResult.heal, 'bonus pulih dari kota diterapkan (+' + game.buildResult.heal + ', total ' + game.healBonus + ' bersama adegan lain)');
    assert.equal(game.player.maxHp, 100 + game.buildResult.hp, 'darah maksimum dari kota diterapkan');
    assert.ok(game.ringkasan.bodyEl.children.some((r) => String(r.innerHTML).includes(game.buildResult.name)), 'ringkasan mencantumkan kota');
    assert.deepEqual(ap.log.bosses, ['hutan', 'gerbang', 'pantai', 'alun', 'pejarakan', 'istana', 'sadeng', 'bubat', 'paregreg', 'hujan', 'sirna']);
    assert.equal(typeof game.survivors, 'number');
    assert.ok(game.survivors >= 0 && game.survivors <= 9);
    assert.ok(game.renderer.frames > 60, 'renderer.render dipanggil');
    assert.equal(game._pending.size, 0, 'tidak ada wait() menggantung');

    // selesai → MENU: tombol NG+ kini terlihat (progress.finished > 0), alur bersih
    game.ui.btnMenu.click();
    assert.equal(game.mode, 'title');
    assert.equal(game.ui.title.classList.contains('on'), true);
    assert.equal(game.ui.btnNg.style.display, '');
    assert.equal(game.enemies.length, 0);
  } finally {
    ap.stop();
  }
});

/**
 * Skenario pemain sungguhan: mati di gelombang 1 → (tidak ada yang membunuh musuh) → ULANGI.
 * Dalam kode lama, alur lama terparkir di waitForClear; saat arena baru dibangun musuh dibuang,
 * alur lama "bangkit": healPlayer → tightenStage (arena BARU disempitkan, obor BARU dipadamkan)
 * → say('wave2') (menimpa dialog intro run baru) → runBoss (bos hantu di tengah gelombang 1).
 * Deteksi: begitu gelombang pertama run baru muncul (musuh belum dibunuh), arena harus masih perawan
 * (radius 15,5 · belum ada obor padam · kabut awal), belum ada bos / pindah arena, dan dialog pertama
 * run baru harus 'intro' (bukan 'wave2' dari alur lama).
 */
async function deathThenRestart(game, ap, restart) {
  game.startRun('hutan', false);
  await waitFor(() => game.enemies.some((e) => e.alive) && game.mode === 'play', 20_000, 'gelombang pertama', ap);
  ap.opt.kill = false;                                   // pemain sungguhan: musuh tetap hidup saat pemain mati
  game.player.hp = 0; game.player.dead = true;
  await waitFor(() => game.mode === 'end', 20_000, 'layar tewas', ap);
  assert.equal(game.finalEnd, false);
  const dialoguesBefore = ap.log.dialogues.length;
  restart();                                             // ULANGI / MENU→MULAI
  assert.equal(game._clearReject, null, 'waitForClear alur lama sudah tidak menggantung');
  // gelombang pertama run baru — musuh BELUM dibunuh, supaya yang kita periksa benar-benar gelombang 1
  // (dengan kode lama, alur hantu tetap terpicu: enterArena mengosongkan enemies → polling lama resolve)
  await waitFor(() => game.enemies.some((e) => e.alive) && game.act === 'hutan' && game.mode === 'play', 20_000, 'gelombang pertama run baru', ap);
  await tick(300);                                       // beri kesempatan bagi alur hantu untuk bertindak
  const st = game.arena.state;
  assert.equal(st.radius, 15.5, 'arena baru tidak disempitkan oleh alur lama (tightenStage hantu)');
  assert.equal(st.outCount, 0, 'tidak ada obor arena baru yang dipadamkan alur lama');
  assert.equal(st.fogNear, 24, 'kabut arena baru tidak ditebalkan alur lama');
  assert.equal(ap.log.dialogues[dialoguesBefore], 'intro', 'dialog pertama run baru adalah intro (bukan wave2 alur lama)');
  assert.equal(game.boss, null, 'belum ada bos saat gelombang 1 run baru');
  assert.equal(ap.log.arenas.length, 2, 'belum pindah arena saat gelombang 1 run baru');
  ap.opt.kill = true;
  // sampai TAMAT: setiap arena & bos tepat satu kali
  await waitFor(() => game.mode === 'end' && game.finalEnd, 90_000, 'layar TAMAT setelah restart', ap);
  assert.equal(ap.log.frameError, undefined);
  assert.deepEqual(ap.log.runs, ['hutan', 'hutan']);
  assert.deepEqual(ap.log.bosses, FULL_BOSSES, 'setiap bos tepat sekali');
  const afterRestart = ap.log.arenas.slice(1);
  assert.deepEqual(afterRestart, FULL_ARENAS, 'urutan arena run baru');
}

test('REGRESI: mati → ULANGI → alur lama tidak mencemari run baru, tidak ada bos hantu', async () => {
  const game = newGame();
  const ap = autopilot(game);
  try {
    await deathThenRestart(game, ap, () => game.ui.btnAgain.click());
  } finally {
    game.toTitle();
    ap.stop();
  }
});

test('REGRESI: mati → MENU → MULAI → alur lama benar-benar mati', async () => {
  const game = newGame();
  const ap = autopilot(game);
  try {
    await deathThenRestart(game, ap, () => { game.ui.btnMenu.click(); assert.equal(game.mode, 'title'); assert.equal(game.ui.btnNg.style.display, 'none', 'NG+ belum terbuka (belum pernah TAMAT)'); game.ui.btnStart.click(); });
  } finally {
    game.toTitle();
    ap.stop();
  }
});

test('REGRESI: mati saat bos fase 2 → bos di run berikutnya mulai dengan statistik normal', async () => {
  const game = newGame();
  const ap = autopilot(game);
  let ap2 = null;
  ap.opt.spareBoss = true;                      // prajurit tumbang, bos dibiarkan hidup
  try {
    const driver = setInterval(() => {
      const b = game.boss;
      if (b && b.alive && !b.phase2) {
        // paksa masuk fase 2 (arah minimal: hanya butuh x/y/z + clone/setY/normalize)
        b.hp = b.maxHp * 0.4;
        const dir = { x: 1, y: 0, z: 0, clone() { return this; }, setY() { return this; }, normalize() { return this; } };
        b.takeDamage(1, dir, 0, 'heavy');
      }
      if (b && b.phase2 && game.player.alive) { game.player.hp = 0; game.player.dead = true; }
    }, 16);
    game.startRun('hutan', false);
    await waitFor(() => game.mode === 'end', 30_000, 'layar tewas di bos', ap);
    clearInterval(driver);
    assert.equal(ap.log.bossSpeeds.length, 1);
    assert.equal(ap.log.bossSpeeds[0].speed, PARAMS.boss.speed, 'kecepatan awal bos pertama');
    assert.equal(game.boss.p.speed, 3.35, 'bos lama berakhir dalam fase 2');

    ap2 = autopilot(game);
    game.ui.btnAgain.click();
    await waitFor(() => game.mode === 'end' && game.finalEnd, 90_000, 'layar TAMAT', ap2);
    // bos pertama di run baru: kecepatan NORMAL, bukan 3,35 peninggalan fase 2
    assert.equal(ap2.log.bossSpeeds[0].type, 'boss');
    assert.equal(ap2.log.bossSpeeds[0].speed, PARAMS.boss.speed);
    assert.equal(ap2.log.bosses.length, 10);
  } finally {
    ap.stop();
    ap2 && ap2.stop();
  }
});

test('jeda: hanya saat bertarung; frame berhenti; lanjut; tidak bisa saat dialog', async () => {
  const game = newGame();
  const ap = autopilot(game, { kill: false });
  try {
    game.startRun('hutan', false);
    await waitFor(() => game.enemies.some((e) => e.alive) && game.mode === 'play' && !game.cutsceneActive && !game.dialogue.active, 20_000, 'gelombang pertama', ap);
    assert.equal(game.canPause(), true);
    const framesBefore = game.renderer.frames;
    game.setPaused(true);
    assert.equal(game.paused, true);
    assert.equal(game.ui.pause.classList.contains('on'), true);
    for (let i = 0; i < 5; i++) game.frame();
    assert.equal(game.renderer.frames, framesBefore + 5, 'saat jeda hanya render, tanpa update');
    game.setPaused(false);
    assert.equal(game.paused, false);
    assert.equal(game.ui.pause.classList.contains('on'), false);

    // biarkan gelombang selesai; dialog berikutnya dibiarkan terbuka → tidak boleh menjeda
    ap.opt.kill = true;
    ap.opt.clickDialogue = false;
    await waitFor(() => game.dialogue.active, 20_000, 'dialog gelombang 2', ap);
    assert.equal(game.canPause(), false);
    game.setPaused(true);
    assert.equal(game.paused, false, 'jeda ditolak saat dialog aktif');
    ap.opt.clickDialogue = true;
  } finally {
    game.toTitle();                      // batalkan alur (hentikan polling waitForClear) supaya proses uji bisa keluar
    ap.stop();
  }
});

test('Tab: ganti target saat ada ≥2 musuh', async () => {
  const game = newGame();
  const ap = autopilot(game, { kill: false });
  try {
    game.startRun('hutan', false);
    await waitFor(() => game.enemies.filter((e) => e.alive).length >= 2, 20_000, '≥2 musuh', ap);
    game.player.targetLock = null;
    game.frame();
    const first = game.player.targetLock;
    assert.ok(first && first.alive, 'ada target awal');
    game.player.forceRetarget = true;
    game.frame();
    assert.ok(game.player.targetLock !== first, 'target berpindah ke musuh lain');
  } finally {
    game.toTitle();
    ap.stop();
  }
});

test('PERANG BESAR: prajurit sekutu berperang & bisa tewas, musuh berpindah sasaran, pengepungan selesai saat waktu habis & musuh habis', async () => {
  const game = newGame();
  const ap = autopilot(game, { kill: false });
  try {
    await game.enterArena('sirna');
    game.mode = 'play';
    assert.equal(game.spawnAllies(3), 3);
    game.spawnAt([['bayaran', { x: 0, z: -3 }], ['bayaran', { x: 2.5, z: -3 }]], 0);
    await waitFor(() => game.enemies[0] && game.enemies[0].hp < game.enemies[0].maxHp, 8_000, 'sekutu melukai musuh', ap);
    // musuh memilih sasaran terdekat: sekutu di depan pemain
    const e0 = game.enemies[0];
    game.allies[0].pos.set(e0.pos.x, 0, e0.pos.z + 1.2);
    game.player.pos.set(0, 0, 6);
    isSame(game.targetFor(e0), game.allies[0], 'prajurit sekutu yang lebih dekat menjadi sasaran');
    game.enemies.push(new Enemy(game.scene, 'komandan', new (game.player.pos.constructor)(0, 0, -5)));
    const boss = game.enemies[game.enemies.length - 1];
    assert.equal(boss.isBoss, true);
    isSame(game.targetFor(boss), game.player, 'bos selalu mendatangi pemain');
    game.enemies.pop(); boss.dispose();
    // sekutu yang dipukul mati → dibuang setelah animasi, HUD pasukan menghitung yang hidup
    game.allies[0].receiveHit(999, e0.pos);
    assert.equal(game.allies[0].alive, false);
    assert.ok(game.targetFor(e0) !== game.allies[0], 'mayat tidak pernah jadi sasaran (yang hidup saja)');
    // pengepungan: 2 dtk waktu permainan, satu gelombang, pemanah gerbang; selesai setelah waktu habis & musuh tumbang
    ap.opt.kill = true;
    let done = false;
    game.runSiege(2, [[['bayaran', { x: -2, z: -4 }], ['kota', { x: 2, z: -4 }]]], { archers: [{ x: 0, y: 3, z: 8 }] }).then(() => { done = true; }, () => { done = 'rejected'; });
    await waitFor(() => game.siege && game.siege.gi >= 1, 5_000, 'gelombang pengepungan', ap);
    assert.equal(game.hud.allyWrap.classList.contains('on'), true);
    assert.equal(game.hud.siegeBar.classList.contains('on'), true);
    assert.match(game.hud.allyPips.textContent, /^●●$/, '2 prajurit masih berdiri saat pengepungan dimulai');
    assert.match(game.hud.wave.textContent, /PERANG BESAR/);
    await waitFor(() => done !== false, 15_000, 'pengepungan selesai', ap);
    assert.equal(done, true, 'bukan ditolak');
    assert.equal(ap.log.frameError, undefined);
    game.endSiege();
    assert.equal(game.hud.siegeBar.classList.contains('on'), false);
    // pembatalan: pengepungan yang menggantung ditolak abortRun()
    game.siege = null;
    const p2 = game.runSiege(30, [[['bayaran', { x: 0, z: -4 }]]]);
    const r2 = p2.then(() => 'resolved', (e) => e);
    game.abortRun();
    assert.equal(await r2, RUN_ABORTED);
  } finally {
    game.toTitle();
    ap.stop();
  }
});

test('REGRESI: mati terbakar bara — frame() tidak melempar, pemain tewas, layar tewas muncul', async () => {
  // Player.alive adalah getter hanya-baca; kode lama menugaskan this.player.alive = false → TypeError → loop Three berhenti
  const game = newGame();
  const ap = autopilot(game, { kill: false });
  try {
    game.startRun('hutan', false);
    await waitFor(() => game.mode === 'play' && game.arena && !game.cutsceneActive, 20_000, 'masuk arena', ap);
    game.player.hp = 5;
    const f = game.spawnFire(game.player.pos, 30);
    assert.ok(f && game.fires.length === 1);
    for (let i = 0; i < 12; i++) { game.updateFires(0.1); game._burnT += 0; }
    assert.equal(game.player.hp, 0);
    assert.equal(game.player.dead, true, 'berdiri di bara sampai darah habis → tewas');
    assert.equal(ap.log.frameError, undefined);
    await waitFor(() => game.mode === 'end', 5_000, 'mode end', ap);
  } finally {
    game.toTitle();
    ap.stop();
  }
});

test('NG+: banner selingan hujan punya catatan pinggir halaman', () => {
  const game = newGame();
  game.ngPlus = true;
  const b = game.ban('HJ', false);
  assert.equal(b.num, 'SELINGAN');
  assert.match(b.note, /Salinan lain/, 'NG_QUOTES.HJ tersedia');
  game.ngPlus = false;
  assert.equal(game.ban('HJ', false).note, '');
});

test('suara: setMuted menyala/mati label & preferensi tersimpan', () => {
  const game = newGame();
  game.setMuted(true);
  assert.equal(game.sfx.muted, true);
  assert.match(game.ui.btnMute.textContent, /MATI/);
  game.setMuted(false);
  assert.equal(game.sfx.muted, false);
  assert.match(game.ui.btnMute.textContent, /NYALA/);
});
