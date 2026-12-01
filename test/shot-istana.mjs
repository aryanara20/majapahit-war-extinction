import { chromium } from 'playwright';
const errors = [];
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1100, height: 640 } });
page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push('CONSOLE: ' + m.text()); });
await page.goto('file:///home/user/majapahit-war-extinction/greybox-babak-1.html');
await page.waitForTimeout(1000);

// ---- arena ----
await page.evaluate(async () => {
  const g = window.__game;
  document.getElementById('titleScreen').classList.remove('on');
  g.hud.root.classList.add('on');
  await g.enterArena('istana');
  g.mode = 'play'; g.busy = false;
});
await page.waitForTimeout(2200);
await page.screenshot({ path: 'shots/l-istana-arena.png' });

// ---- gelombang 1 ----
await page.evaluate(() => {
  window.__game.spawnAt([
    ['dharmaputra', { x: -3.2, z: -4.2 }], ['dharmaputra', { x: 3.2, z: -4.2 }],
    ['dharmaputra', { x: 0, z: -2.6 }], ['dharmaputra', { x: -1.4, z: 0.4 }],
  ], 0.2);
});
await page.waitForTimeout(2400);
await page.screenshot({ path: 'shots/l-istana-w1.png' });

// ---- pembakar + bara ----
const fireTest = await page.evaluate(async () => {
  const g = window.__game;
  const V = g.player.pos.constructor;
  g.enemies.forEach((e) => { if (e.alive) e.takeDamage(9999, new V(0, 0, 1), 1); });
  g.player.pos.set(0, 0, 4);
  g.spawnAt([['pembakar', { x: -5.0, z: -1.2 }], ['pembakar', { x: 5.0, z: -1.2 }]], 0.1);
  await new Promise((r) => setTimeout(r, 3800));
  const fires = g.fires.length;
  // taruh pemain di dalam bara
  if (fires) {
    const f = g.fires[0];
    g.player.pos.set(f.group.position.x, 0, f.group.position.z);
  }
  const hp0 = g.player.hp;
  await new Promise((r) => setTimeout(r, 1600));
  return { fires, hp0, hpAfter: Math.round(g.player.hp) };
});
console.log('UJI API:', JSON.stringify(fireTest));
await page.screenshot({ path: 'shots/l-istana-fire.png' });

// ---- bos + fase 2 ----
await page.evaluate(async () => {
  const g = window.__game; const V = g.player.pos.constructor;
  g.enemies.forEach((e) => { if (e.alive) e.takeDamage(9999, new V(0, 0, 1), 1); });
  g.clearFires();
  g.player.pos.set(0, 0, 4.4);
  await new Promise((r) => setTimeout(r, 500));
  g.bossAddsMinus = 1;
  g.runBoss('istana', '5');
});
await page.waitForTimeout(2500);
// lewati dialog bos
for (let i = 0; i < 14; i++) { await page.click('#dlgBox', { force: true }).catch(() => {}); await page.waitForTimeout(220); }
await page.waitForTimeout(2600);
await page.screenshot({ path: 'shots/l-istana-boss.png' });
const bossState = await page.evaluate(() => {
  const g = window.__game;
  if (!g.boss) return { boss: null };
  const V = g.player.pos.constructor;
  g.boss.hp = g.boss.maxHp * 0.52;
  for (let i = 0; i < 10 && !g.boss.phase2; i++) g.boss.takeDamage(4, new V(0, 0, 1), 0.1, 'heavy');
  return { boss: g.boss.type, phase2: g.boss.phase2 };
});
await page.waitForTimeout(2200);
const after = await page.evaluate(() => ({
  fires: window.__game.fires.length,
  adds: window.__game.enemies.filter((e) => e.alive && !e.isBoss).length,
}));
console.log('FASE 2:', JSON.stringify(bossState), JSON.stringify(after));
await page.screenshot({ path: 'shots/l-istana-phase2.png' });

// ---- layar penjagaan ----
await page.evaluate(() => {
  const g = window.__game;
  g.mode = 'pause';
  g.nightWatch.open('ID', 3);
});
await page.waitForTimeout(700);
await page.screenshot({ path: 'shots/l-guard.png' });
await page.evaluate(() => {
  const cards = [...document.querySelectorAll('#guard .ccard')];
  cards[0].click(); cards[1].click(); cards[2].click();
});
await page.waitForTimeout(300);
const btn = await page.evaluate(() => ({ txt: document.getElementById('guardBtn').textContent, dis: document.getElementById('guardBtn').disabled }));
console.log('TOMBOL PENJAGAAN:', JSON.stringify(btn));
await page.evaluate(() => document.getElementById('guardBtn').click());
await page.waitForTimeout(300);
console.log('errors:', errors.length ? errors.slice(0, 6) : 'tidak ada');
await browser.close();
