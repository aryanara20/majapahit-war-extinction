import { chromium } from 'playwright';
const errors = [];
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1100, height: 640 } });
page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push('CONSOLE: ' + m.text()); });
await page.goto('file:///home/user/majapahit-war-extinction/greybox-babak-1.html');
await page.waitForTimeout(1000);

await page.evaluate(async () => {
  const g = window.__game;
  document.getElementById('titleScreen').classList.remove('on');
  g.hud.root.classList.add('on');
  await g.enterArena('sadeng');
  g.mode = 'play'; g.busy = false;
});
await page.waitForTimeout(2200);
await page.screenshot({ path: 'shots/m-sadeng-arena.png' });

await page.evaluate(() => {
  window.__game.spawnAt([
    ['sadeng', { x: -3.4, z: -7.6 }], ['sadeng', { x: 3.4, z: -7.6 }],
    ['sadeng', { x: -1.2, z: -5.4 }], ['sadeng', { x: 1.2, z: -5.4 }], ['sadeng', { x: 0, z: -8.6 }],
  ], 0.2);
});
await page.waitForTimeout(2400);
await page.screenshot({ path: 'shots/m-sadeng-w1.png' });

// uji jaring
const netTest = await page.evaluate(async () => {
  const g = window.__game; const V = g.player.pos.constructor;
  g.enemies.forEach((e) => { if (e.alive) e.takeDamage(9999, new V(0, 0, 1), 1); });
  g.player.pos.set(0, 0, 4);
  g.player.netT = 0;
  g.spawnAt([['penjaring', { x: -5.0, z: -1.0 }], ['sadeng', { x: 2.0, z: -2.0 }]], 0.1);
  for (let i = 0; i < 40 && g.player.netT <= 0; i++) await new Promise((r) => setTimeout(r, 150));
  const netted = g.player.netT;
  const before = g.player.pos.clone();
  // coba mengelak saat terjaring
  g.player.stam = 100;
  await new Promise((r) => setTimeout(r, 250));
  return { netT: +netted.toFixed(2) };
});
console.log('UJI JARING:', JSON.stringify(netTest));
await page.screenshot({ path: 'shots/m-sadeng-net.png' });

// bos
await page.evaluate(async () => {
  const g = window.__game; const V = g.player.pos.constructor;
  g.enemies.forEach((e) => { if (e.alive) e.takeDamage(9999, new V(0, 0, 1), 1); });
  g.player.pos.set(0, 0, 4.4);
  await new Promise((r) => setTimeout(r, 400));
  g.runBoss('sadeng', '6');
});
await page.waitForTimeout(2400);
for (let i = 0; i < 14; i++) { await page.click('#dlgBox', { force: true }).catch(() => {}); await page.waitForTimeout(200); }
await page.waitForTimeout(2200);
await page.screenshot({ path: 'shots/m-sadeng-boss.png' });
const bossInfo = await page.evaluate(() => ({ type: window.__game.boss && window.__game.boss.type, hp: window.__game.boss && window.__game.boss.hp }));
console.log('BOSS:', JSON.stringify(bossInfo));

// layar KARTA
await page.evaluate(() => { const g = window.__game; g.mode = 'pause'; g.karta.open('ID', 3); });
await page.waitForTimeout(600);
await page.evaluate(() => {
  const cards = [...document.querySelectorAll('#karta .ccard[data-project]')];
  cards[0].click(); cards[0].click(); cards[2].click();      // 2 kanal + 1 benteng
  const tax = [...document.querySelectorAll('#karta .ccard[data-tax]')];
  tax[2].click();                                             // pajak berat
});
await page.waitForTimeout(400);
const kartaState = await page.evaluate(() => ({
  lav: document.getElementById('kartaPoints').textContent,
  btn: document.getElementById('kartaBtn').textContent,
  dis: document.getElementById('kartaBtn').disabled,
  labor: window.__game.karta.labor,
  tax: window.__game.karta.tax,
}));
console.log('KARTA:', JSON.stringify(kartaState));
await page.screenshot({ path: 'shots/m-karta.png' });
await page.evaluate(() => document.getElementById('kartaBtn').click());
await page.waitForTimeout(300);
console.log('errors:', errors.length ? errors.slice(0, 6) : 'tidak ada');
await browser.close();
