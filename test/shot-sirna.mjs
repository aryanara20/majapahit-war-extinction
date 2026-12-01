import { chromium } from 'playwright';
const errors = [];
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1100, height: 640 } });
p.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message));
p.on('console', (m) => { if (m.type() === 'error') errors.push('CONSOLE: ' + m.text()); });
await p.goto('file:///home/user/majapahit-war-extinction/greybox-babak-1.html');
await p.waitForTimeout(1000);

await p.evaluate(async () => {
  const g = window.__game;
  document.getElementById('titleScreen').classList.remove('on');
  g.hud.root.classList.add('on');
  await g.enterArena('sirna');
  g.mode = 'play'; g.busy = false;
});
await p.waitForTimeout(2200);
await p.screenshot({ path: 'shots/r-sirna-arena.png' });

await p.evaluate(() => {
  window.__game.spawnAt([
    ['bayaran', { x: -4.2, z: -5.8 }], ['bayaran', { x: 4.2, z: -5.8 }],
    ['kota', { x: -1.6, z: -3.0 }], ['panahKota', { x: 5.6, z: -7.2 }],
  ], 0.2);
});
await p.waitForTimeout(2400);
await p.screenshot({ path: 'shots/r-sirna-w1.png' });

// ARSIP
await p.evaluate(() => { const g = window.__game; g.mode = 'pause'; g.arsip.open('ID'); });
await p.waitForTimeout(600);
await p.evaluate(() => document.querySelector('#arsip .ccard[data-arsip="prasasti"]').click());
await p.waitForTimeout(250);
console.log('ARSIP:', JSON.stringify(await p.evaluate(() => ({
  btn: document.getElementById('arsipBtn').textContent,
  dis: document.getElementById('arsipBtn').disabled,
  choice: window.__game.arsip.choice,
}))));
await p.screenshot({ path: 'shots/r-arsip.png' });
await p.evaluate(() => document.getElementById('arsipBtn').click());
await p.waitForTimeout(300);

// BOS
await p.evaluate(async () => {
  const g = window.__game; const V = g.player.pos.constructor;
  g.enemies.forEach((e) => { if (e.alive) e.takeDamage(9999, new V(0, 0, 1), 1); });
  g.mode = 'play'; g.player.pos.set(0, 0, 4.2);
  await new Promise((r) => setTimeout(r, 500));
  g.runBoss('sirna', '9');
});
await p.waitForTimeout(2200);
for (let i = 0; i < 12; i++) { await p.click('#dlgBox', { force: true }).catch(() => {}); await p.waitForTimeout(220); }
await p.waitForTimeout(2000);
await p.screenshot({ path: 'shots/r-sirna-boss.png' });
console.log('BOSS:', JSON.stringify(await p.evaluate(() => ({
  type: window.__game.boss && window.__game.boss.type,
  hud: document.getElementById('bossName').textContent,
  hp: window.__game.boss && window.__game.boss.hp,
}))));
console.log('errors:', errors.length ? errors.slice(0, 5) : 'tidak ada');
await b.close();
