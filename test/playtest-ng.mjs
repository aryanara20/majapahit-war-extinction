import { chromium } from 'playwright';

const errors = [];
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1100, height: 640 } });
page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push('CONSOLE: ' + m.text()); });

const st = () => page.evaluate(() => {
  const g = window.__game;
  return {
    act: g.act, kind: g.arena.kind, mode: g.mode, wave: g.wave,
    radius: +g.arena.state.radius.toFixed(2),
    bx: [g.arena.state.bounds.xMin, g.arena.state.bounds.xMax],
    torchesOut: g.arena.state.outCount,
    hp: Math.round(g.player.hp),
    enemies: g.enemies.filter(e => e.alive).length,
    ranged: g.enemies.filter(e => e.alive && e.p.ranged).length,
    onWall: g.enemies.filter(e => e.alive && e.onWall).length,
    bossHp: g.boss ? Math.round(g.boss.hp) : null,
    armored: g.enemies.filter(e => e.alive && e.p.armored).length,
    bossPhase2: g.boss ? g.boss.phase2 : null,
    dlg: g.dialogue.active,
    end: document.getElementById('endScreen').classList.contains('on'),
    cut: !!g.cutsceneActive,
    court: document.getElementById('court').classList.contains('on'),
    map: document.getElementById('map').classList.contains('on'),
    guard: document.getElementById('guard').classList.contains('on'),
    karta: document.getElementById('karta').classList.contains('on'),
    protokol: document.getElementById('protokol').classList.contains('on'),
    surat: document.getElementById('surat').classList.contains('on'),
    arsip: document.getElementById('arsip').classList.contains('on'),
    ringkasan: document.getElementById('ringkasan').classList.contains('on'),
    plan: g.plan,
    bossName: g.boss ? g.boss.type : null,
    ng: g.ngPlus,
    arena: g.arenaKind,
    survivors: g.survivors === undefined ? null : g.survivors,
    endText: document.getElementById('endText').textContent.slice(-60),
  };
});

await page.goto('file:///home/user/majapahit-war-extinction/greybox-babak-1.html');
await page.evaluate(() => localStorage.setItem('mwe.progress.v1', JSON.stringify({ furthest: 9, lastKey: 'IX', runs: 1, finished: 1 })));
await page.reload();
await page.waitForTimeout(1200);
await page.screenshot({ path: 'shots/a1-title.png' });

await page.click('#btnNg');
console.log('NG+ dimulai, ngPlus =', await page.evaluate(() => window.__game.ngPlus));
await page.waitForTimeout(600);


let realPlay = false;
const shots = {};
let lastKey = '';
for (let tick = 0; tick < 2400; tick++) {
  const s = await st();
  if (s.end) break;

  if (s.ringkasan) {
    await page.screenshot({ path: 'shots/h-ringkasan.png' });
    const rows = await page.evaluate(() => document.querySelectorAll('#ringkasan .rrow').length);
    console.log('   ringkasan rows:', rows);
    await page.click('#ringkasanBtn', { force: true });
    await page.waitForTimeout(900);
    continue;
  }

  if (s.arsip) {
    await page.screenshot({ path: 'shots/h-arsip.png' });
    await page.evaluate(() => document.querySelector('#arsip .ccard[data-arsip="silsilah"]').click());
    await page.waitForTimeout(250);
    await page.screenshot({ path: 'shots/h-arsip-picked.png' });
    await page.click('#arsipBtn', { force: true });
    await page.waitForTimeout(400);
    const g8 = await page.evaluate(() => ({
      pick: window.__game.arsipPick,
      w2minus: window.__game.wave2Minus,
      regen: +window.__game.player.regenMult.toFixed(2),
      heal: window.__game.healBonus,
    }));
    console.log('   arsip:', JSON.stringify(g8));
    continue;
  }

  if (s.surat) {
    await page.screenshot({ path: 'shots/g-surat.png' });
    await page.evaluate(() => document.querySelector('#surat .ccard[data-surat="barat"]').click());
    await page.waitForTimeout(250);
    await page.screenshot({ path: 'shots/g-surat-picked.png' });
    await page.click('#suratBtn', { force: true });
    await page.waitForTimeout(400);
    const g7 = await page.evaluate(() => ({
      pick: window.__game.suratPick,
      foe: window.__game.paregregFoe(),
      w1minus: window.__game.wave1Minus,
      w2plus: window.__game.wave2Plus,
      heal: window.__game.healBonus,
    }));
    console.log('   surat:', JSON.stringify(g7));
    continue;
  }

  if (s.protokol) {
    await page.screenshot({ path: 'shots/f-protokol.png' });
    await page.evaluate(() => document.querySelector('#protokol .ccard[data-choice="diri"]').click());
    await page.waitForTimeout(250);
    await page.screenshot({ path: 'shots/f-protokol-picked.png' });
    await page.click('#protokolBtn', { force: true });
    await page.waitForTimeout(400);
    const g6 = await page.evaluate(() => ({
      pick: window.__game.protokolPick,
      w1plus: window.__game.wave1Plus,
      w2plus: window.__game.wave2Plus,
      w2minus: window.__game.wave2Minus,
      cleave: +window.__game.player.cleaveCdMult.toFixed(2),
    }));
    console.log('   protokol:', JSON.stringify(g6));
    continue;
  }

  if (s.karta) {
    await page.screenshot({ path: 'shots/e-karta.png' });
    await page.evaluate(() => {
      const pick = (id) => document.querySelector(`#karta .ccard[data-project="${id}"]`);
      pick('kanal').click(); pick('kanal').click(); pick('benteng').click();
      document.querySelector('#karta .ccard[data-tax="sedang"]').click();
    });
    await page.waitForTimeout(250);
    const btn = await page.evaluate(() => {
      const b = document.getElementById('kartaBtn');
      return { txt: b.textContent, dis: b.disabled };
    });
    await page.screenshot({ path: 'shots/e-karta-picked.png' });
    await page.click('#kartaBtn', { force: true });
    await page.waitForTimeout(400);
    const g5 = await page.evaluate(() => ({
      picks: window.__game.kartaPicks,
      heal: window.__game.healBonus,
      w1minus: window.__game.wave1Minus,
      w2minus: window.__game.wave2Minus,
      w1plus: window.__game.wave1Plus,
      regen: +window.__game.player.regenMult.toFixed(2),
      cleave: +window.__game.player.cleaveCdMult.toFixed(2),
    }));
    console.log('   karta (btn ' + btn.txt + ', disabled ' + btn.dis + '):', JSON.stringify(g5));
    continue;
  }

  if (s.guard) {
    await page.screenshot({ path: 'shots/d-guard.png' });
    await page.evaluate(() => {
      const cards = [...document.querySelectorAll('#guard .ccard')];
      cards.slice(0, 3).forEach((c) => c.click());
    });
    await page.waitForTimeout(200);
    await page.click('#guardBtn', { force: true });
    await page.waitForTimeout(300);
    const g4 = await page.evaluate(() => ({
      posts: window.__game.guardPosts,
      w1minus: window.__game.wave1Minus,
      w2minus: window.__game.wave2Minus,
      bossAddsMinus: window.__game.bossAddsMinus,
      heal: window.__game.healBonus,
    }));
    console.log('   penjagaan:', JSON.stringify(g4));
    continue;
  }

  if (s.map) {
    await page.screenshot({ path: 'shots/d-map.png' });
    await page.evaluate(() => {
      const el = document.querySelector('#map .ccard');
      if (el) el.click();
    });
    await page.waitForTimeout(200);
    await page.click('#mapBtn', { force: true });
    await page.waitForTimeout(300);
    const g3 = await page.evaluate(() => ({
      plan: window.__game.plan,
      bossHpMult: window.__game.bossHpMult,
      w1minus: window.__game.wave1Minus,
      w1plus: window.__game.wave1Plus,
      w2plus: window.__game.wave2Plus,
      heal: window.__game.healBonus,
    }));
    console.log('   rencana perang:', JSON.stringify(g3));
    continue;
  }

  if (s.court) {
    await page.screenshot({ path: 'shots/c-court.png' });
    await page.evaluate(() => {
      const seen = new Set();
      document.querySelectorAll('#court .ccard').forEach((el) => {
        if (!seen.has(el.dataset.post)) { seen.add(el.dataset.post); el.click(); }
      });
    });
    await page.waitForTimeout(200);
    await page.click('#courtBtn', { force: true });
    await page.waitForTimeout(300);
    await page.screenshot({ path: 'shots/c-court-done.png' });
    const g2 = await page.evaluate(() => ({ appoint: window.__game.appoint, heal: window.__game.healBonus }));
    console.log('   court picks:', JSON.stringify(g2));
    continue;
  }

  if (s.cut) { await page.waitForTimeout(300); continue; }

  if (s.dlg) {
    await page.click('#dlgBox', { force: true }).catch(() => {});
    await page.waitForTimeout(120);
    continue;
  }

  const key = `${s.act}-w${s.wave}-e${s.enemies > 0 ? 1 : 0}`;
  if (key !== lastKey) {
    lastKey = key;
    if (s.bossName) console.log(`[${tick}] BOSS ${s.bossName} hp ${s.bossHp} fase2 ${s.bossPhase2}`);
    console.log(`[${tick}] ${s.act} wave ${s.wave} | musuh ${s.enemies} (pemanah ${s.ranged}, tembok ${s.onWall}, zirah ${s.armored}) | radius ${s.radius} | obor padam ${s.torchesOut} | hp ${s.hp}`);
    const name = `shots/b-${s.act}-w${s.wave}-${s.enemies > 0 ? 'fight' : 'clear'}.png`;
    if (!shots[name]) { shots[name] = 1; await page.screenshot({ path: name }); }
  }

  if (s.enemies > 0) {
    if (!realPlay) {
      // main sungguhan sebentar di gelombang 1 untuk menguji input
      realPlay = true;
      await page.mouse.move(550, 320);
      await page.keyboard.down('KeyW'); await page.waitForTimeout(320); await page.keyboard.up('KeyW');
      for (let i = 0; i < 4; i++) { await page.mouse.click(550, 320); await page.waitForTimeout(190); }
      await page.keyboard.press('Space');
      await page.keyboard.down('KeyL'); await page.waitForTimeout(250); await page.keyboard.up('KeyL');
      await page.keyboard.press('KeyQ');
      await page.waitForTimeout(300);
      await page.screenshot({ path: 'shots/b-real-combat.png' });
      console.log('   (uji input nyata selesai, hp', (await st()).hp, ')');
    }
    // sisa musuh dibersihkan cepat supaya uji alur selesai
    await page.evaluate(() => {
      const g = window.__game; const V = g.player.pos.constructor;
      g.enemies.forEach(e => { if (e.alive) e.takeDamage(9999, new V(0, 0, 1), 1); });
    });
    await page.waitForTimeout(400);
  } else {
    await page.waitForTimeout(250);
  }
}

console.log('ENDING:', await st());
await page.screenshot({ path: 'shots/b-end.png' });

console.log('--- ERRORS ---');
console.log(errors.length ? errors.slice(0, 8).join('\n') : 'tidak ada error');
await browser.close();
