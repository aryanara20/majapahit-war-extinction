import { chromium } from 'playwright';

const errors = [];
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1100, height: 640 } });
page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push('CONSOLE: ' + m.text()); });

await page.goto('file:///home/user/majapahit-war-extinction/greybox-babak-1.html');
await page.waitForTimeout(1200);

// --- render sheet sprite: kuda, pemberontak, Ranggalawe ---
const sheet = await page.evaluate(async () => {
  const mod = await import('/assets/sprite-sheet-probe.js').catch(() => null);
  return mod ? 'ok' : 'no-module';
});

// --- masuk langsung ke arena sawah ---
await page.click('#btnStart');
await page.waitForTimeout(500);

// Lompat ke babak sawah: reload state via game API
await page.evaluate(() => { window.__game.startRun('sawah'); });
await page.waitForTimeout(1500);

// lewati dialog pembuka
for (let i = 0; i < 60; i++) {
  const dlg = await page.evaluate(() => window.__game.dialogue.active);
  if (!dlg) break;
  await page.click('#dlgBox', { force: true }).catch(() => {});
  await page.waitForTimeout(140);
}
await page.waitForTimeout(2200);
await page.screenshot({ path: 'shots/c-sawah-w1.png' });

// spawn semua tipe musuh untuk inspeksi visual
await page.evaluate(() => {
  const g = window.__game;
  const V = g.player.pos.constructor;
  g.enemies.forEach(e => e.takeDamage(9999, new V(0, 0, 1), 1));
});
await page.waitForTimeout(1600);

// paksa spawnYea各类 musuh
await page.evaluate(async () => {
  const g = window.__game;
  const m = await import('/assets/enemy-probe.js').catch(() => null);
});
await page.waitForTimeout(200);

// spawn manual
await page.evaluate(() => {
  const g = window.__game;
  const V = g.player.pos.constructor;
  const mk = (type, x, z) => {
    const E = g.enemies.constructor;
    return null;
  };
});

// gunakan API internal: buat musuh lewat constructor Enemy yang tersimpan di g.enemies? gunakan spawnAt
await page.evaluate(() => {
  const g = window.__game;
  g.spawnAt([
    ['horse', { x: -2.2, z: -4.0 }],
    ['horse', { x: 2.4, z: -4.6 }],
    ['rebel', { x: 0.0, z: -3.2 }],
    ['ranggalawe', { x: 0.4, z: -6.6 }],
  ], 0.1);
});
await page.waitForTimeout(2200);
await page.screenshot({ path: 'shots/c-sawah-units.png' });

// zoom dekat
await page.evaluate(() => {
  const g = window.__game;
  g.camPos.set(0, 3.2, 2.0);
  g.camYaw = 0.0;
});
await page.waitForTimeout(600);
await page.screenshot({ path: 'shots/c-sawah-close.png' });

// snapshot info sprite
const info = await page.evaluate(() => {
  const g = window.__game;
  return {
    act: g.act,
    enemies: g.enemies.map(e => ({ t: e.type, hp: Math.round(e.hp), st: e.state })),
  };
});
console.log('INFO:', JSON.stringify(info, null, 1));

console.log('--- ERRORS ---');
console.log(errors.length ? errors.slice(0, 8).join('\n') : 'tidak ada error');
await browser.close();
