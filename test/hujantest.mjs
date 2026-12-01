import { chromium } from 'playwright';
const errs = [];
const b = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--autoplay-policy=no-user-gesture-required'] });
const p = await b.newPage({ viewport: { width: 1100, height: 640 } });
p.on('pageerror', e => errs.push('PE: ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CE: ' + m.text()); });
await p.goto('file:///home/user/majapahit-war-extinction/greybox-babak-1.html');
await p.waitForTimeout(800);

// siapkan: mode main, NG+ aktif, lalu jalankan selingan hujan
await p.evaluate(() => {
  const g = window.__game;
  g.sfx.init();
  document.getElementById('titleScreen').classList.remove('on');
  g.hud.root.classList.add('on');
  g.mode = 'play';
  g.ngPlus = true;
  g.cutscene.fast = true;
  g.playHujan();
});
await p.waitForTimeout(2500);
console.log('fase 1:', await p.evaluate(() => ({ arena: window.__game.arenaKind, enemies: window.__game.enemies.filter(e=>e.alive).length, hud: document.getElementById('waveInfo').textContent })));
await p.screenshot({ path: 'shots/z-hujan-wave.png' });

// habiskan gelombang
await p.evaluate(() => window.__game.enemies.forEach((e) => { e.hp = 0; e.dead = true; }));
for (let i = 0; i < 40; i++) {
  const dlg = await p.evaluate(() => window.__game.dialogue.active);
  if (dlg) { await p.click('#dlgBox', { force: true }).catch(() => {}); }
  const hasBoss = await p.evaluate(() => !!window.__game.boss);
  if (hasBoss) break;
  await p.waitForTimeout(300);
}
console.log('fase 2 (bos):', await p.evaluate(() => ({ enemies: window.__game.enemies.filter(e=>e.alive).length, boss: window.__game.boss ? window.__game.boss.type : null, bossHp: window.__game.boss ? window.__game.boss.hp : null })));
await p.screenshot({ path: 'shots/z-hujan-boss.png' });

// habiskan bos
await p.evaluate(() => { const g = window.__game; if (g.boss) { g.boss.hp = 0; g.boss.dead = true; } });
await p.waitForTimeout(2500);
await p.evaluate(() => { window.__game.cutscene.fast = false; });
await p.waitForTimeout(1200);
console.log('selesai:', await p.evaluate(() => ({ mode: window.__game.mode, cut: window.__game.cutsceneActive, boss: window.__game.boss ? window.__game.boss.alive : null })));
console.log('errors:', errs.length ? errs.slice(0,3) : 'tidak ada');
await b.close();
