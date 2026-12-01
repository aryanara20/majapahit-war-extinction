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
  await g.enterArena('pejarakan');
  g.mode = 'play'; g.busy = false;
  g.player.pos.set(0, 0, 4);
});
await page.waitForTimeout(2200);
await page.screenshot({ path: 'shots/i-peja-arena.png' });
await page.evaluate(() => {
  window.__game.spawnAt([
    ['lamajang', { x: -3.0, z: -7.8 }], ['lamajang', { x: 3.0, z: -7.8 }], ['lamajang', { x: 0, z: -6.2 }],
  ], 0.2);
});
await page.waitForTimeout(2400);
await page.screenshot({ path: 'shots/i-peja-w1.png' });
// uji perisai: serang dari depan & dari samping
const shieldTest = await page.evaluate(() => {
  const g = window.__game;
  const e = g.enemies.find((x) => x.alive);
  const V = g.player.pos.constructor;
  e.hp = e.maxHp;
  // hadapkan musuh ke pemain di +z, lalu pukul dari arah musuh melihat (frontal)
  e.rot = 0; // menghadap +z
  const hp0 = e.hp;
  e.takeDamage(20, new V(0, 0, -1), 0.2, 'light');  // datang dari depan
  const afterFront = e.hp;
  e.takeDamage(20, new V(0, 0, 1), 0.2, 'light');   // dari belakang
  const afterBack = e.hp;
  e.hp = e.maxHp; e.state = 'chase'; e.stagger = 0;
  e.takeDamage(20, new V(0, 0, -1), 0.2, 'heavy');  // berat dari depan
  const afterHeavy = e.hp;
  return { hp0, afterFront, afterBack, afterHeavy, guarded: e.lastShieldBlock };
});
console.log('UJI PERISAI:', JSON.stringify(shieldTest));
await page.evaluate(() => {
  const g = window.__game; const V = g.player.pos.constructor;
  g.enemies.forEach((e) => { if (e.alive) e.takeDamage(9999, new V(0, 0, 1), 1); });
});
await page.waitForTimeout(700);
// gelombang 2 + bos
await page.evaluate(() => {
  window.__game.spawnAt([
    ['archer', { x: -4.4, y: 3.15, z: -7.9, onWall: true, wallTime: 99 }],
    ['archer', { x: 4.4, y: 3.15, z: -7.9, onWall: true, wallTime: 99 }],
    ['lamajang', { x: -1.8, z: -7.2 }], ['lamajang', { x: 1.8, z: -7.2 }], ['pengawal', { x: 0, z: -8.8 }],
  ], 0.2);
});
await page.waitForTimeout(2200);
await page.screenshot({ path: 'shots/i-peja-w2.png' });
await page.evaluate(() => {
  const g = window.__game; const V = g.player.pos.constructor;
  g.enemies.forEach((e) => { if (e.alive) e.takeDamage(9999, new V(0, 0, 1), 1); });
  g.player.pos.set(0, 0, 3.2);
});
await page.waitForTimeout(600);
await page.evaluate(() => {
  const g = window.__game;
  g.spawnAt([['nambi', { x: 0, z: -2.0 }], ['pengawal', { x: -3.0, z: -3.4 }]], 0.1);
  g.player.pos.set(0, 0, 3.0);
});
await page.waitForTimeout(2600);
await page.screenshot({ path: 'shots/i-peja-boss.png' });
console.log('errors:', errors.length ? errors.slice(0, 5) : 'tidak ada');
await browser.close();
