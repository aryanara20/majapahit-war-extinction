import { chromium } from 'playwright';
const errors = [];
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1100, height: 640 } });
p.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message));
p.on('console', (m) => { if (m.type() === 'error') errors.push('CONSOLE: ' + m.text()); });
await p.goto('file:///home/user/majapahit-war-extinction/greybox-babak-1.html');
await p.waitForTimeout(1500);
await p.screenshot({ path: 'shots/n-title.png' });

await p.evaluate(async () => {
  const g = window.__game;
  document.getElementById('titleScreen').classList.remove('on');
  g.hud.root.classList.add('on');
  await g.enterArena('bubat');
  g.mode = 'play'; g.busy = false;
});
await p.waitForTimeout(2200);
await p.screenshot({ path: 'shots/n-bubat-arena.png' });

await p.evaluate(() => {
  window.__game.spawnAt([
    ['sunda', { x: -3.6, z: -7.0 }], ['sunda', { x: 3.6, z: -7.0 }],
    ['sunda', { x: -1.4, z: -4.6 }], ['sundaPanah', { x: 5.0, z: -6.2 }],
  ], 0.2);
});
await p.waitForTimeout(2600);
await p.screenshot({ path: 'shots/n-bubat-w1.png' });

// PROTOKOL
await p.evaluate(() => { const g = window.__game; g.mode = 'pause'; g.protokol.open('ID'); });
await p.waitForTimeout(600);
await p.evaluate(() => document.querySelector('#protokol .ccard[data-choice="patih"]').click());
await p.waitForTimeout(300);
const st = await p.evaluate(() => ({
  btn: document.getElementById('protokolBtn').textContent,
  dis: document.getElementById('protokolBtn').disabled,
  choice: window.__game.protokol.choice,
}));
console.log('PROTOKOL:', JSON.stringify(st));
await p.screenshot({ path: 'shots/n-protokol.png' });
await p.evaluate(() => document.getElementById('protokolBtn').click());
await p.waitForTimeout(300);

// bos
await p.evaluate(async () => {
  const g = window.__game; const V = g.player.pos.constructor;
  g.enemies.forEach((e) => { if (e.alive) e.takeDamage(9999, new V(0, 0, 1), 1); });
  g.mode = 'play';
  g.player.pos.set(0, 0, 4.2);
  await new Promise((r) => setTimeout(r, 400));
  g.bossAddsPlus = 1;
  g.runBoss('bubat', '7');
});
await p.waitForTimeout(2400);
for (let i = 0; i < 14; i++) { await p.click('#dlgBox', { force: true }).catch(() => {}); await p.waitForTimeout(200); }
await p.waitForTimeout(2600);
await p.screenshot({ path: 'shots/n-bubat-boss.png' });
console.log('BOSS:', JSON.stringify(await p.evaluate(() => ({ type: window.__game.boss && window.__game.boss.type, hp: window.__game.boss && window.__game.boss.hp }))));

// fase 2: pengawal tambahan muncul?
const adds = await p.evaluate(async () => {
  const g = window.__game;
  if (!g.boss) return null;
  g.boss.takeDamage(200, g.player.pos.clone(), 1);
  await new Promise((r) => setTimeout(r, 900));
  return g.enemies.filter((e) => e.alive && !e.isBoss).map((e) => e.type);
});
console.log('ADDS fase2:', JSON.stringify(adds));
await p.waitForTimeout(600);
await p.screenshot({ path: 'shots/n-bubat-boss2.png' });
console.log('errors:', errors.length ? errors.slice(0, 5) : 'tidak ada');
await b.close();
