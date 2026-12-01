import { chromium } from 'playwright';

const errors = [];
const logs = [];
const browser = await chromium.launch({
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'],
});
const page = await browser.newPage({ viewport: { width: 1100, height: 640 } });
page.on('console', (m) => { logs.push(`[${m.type()}] ${m.text()}`); if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message));

await page.goto('file:///home/user/majapahit-war-extinction/greybox-babak-1.html');
await page.waitForTimeout(1500);
await page.screenshot({ path: 'shots/01-title.png' });

await page.click('#btnStart');
await page.waitForTimeout(1200);
await page.screenshot({ path: 'shots/02-intro-dialog.png' });

// lewati dialog intro (klik 2x per baris)
for (let i = 0; i < 12; i++) {
  await page.click('#dlgBox', { force: true }).catch(() => {});
  await page.waitForTimeout(180);
}
await page.waitForTimeout(2600);
await page.screenshot({ path: 'shots/03-wave-start.png' });

// state
const st = () => page.evaluate(() => {
  const g = window.__game;
  return {
    mode: g.mode, wave: g.wave, enemies: g.enemies.length,
    alive: g.enemies.filter(e => e.alive).length,
    hp: Math.round(g.player.hp), stam: Math.round(g.player.stam),
    pos: [g.player.pos.x.toFixed(2), g.player.pos.z.toFixed(2)],
    dlg: g.dialogue.active,
  };
});
console.log('state awal:', await st());

// gerak + serang
await page.keyboard.down('KeyW');
await page.waitForTimeout(600);
await page.keyboard.up('KeyW');
await page.mouse.move(550, 320);
for (let i = 0; i < 8; i++) { await page.mouse.click(550, 320); await page.waitForTimeout(220); }
await page.keyboard.press('Space');
await page.waitForTimeout(300);
await page.screenshot({ path: 'shots/04-combat.png' });
console.log('setelah combat:', await st());

// paksa bunuh semua musuh untuk menguji alur gelombang
await page.evaluate(() => {
  const g = window.__game;
  g.enemies.forEach(e => e.takeDamage(999, new (e.pos.constructor)(0, 0, 1), 1));
});
await page.waitForTimeout(2500);
console.log('setelah clear wave1:', await st());
await page.screenshot({ path: 'shots/05-wave-clear.png' });

// lanjut dialog wave2 & spawn
for (let i = 0; i < 10; i++) {
  await page.click('#dlgBox', { force: true }).catch(() => {});
  await page.waitForTimeout(160);
}
await page.waitForTimeout(2500);
console.log('wave2:', await st());
await page.screenshot({ path: 'shots/06-wave2.png' });

// bunuh semua → boss
await page.evaluate(() => {
  const g = window.__game;
  g.enemies.forEach(e => e.takeDamage(999, new (e.pos.constructor)(0, 0, 1), 1));
});
await page.waitForTimeout(2200);
for (let i = 0; i < 10; i++) {
  await page.click('#dlgBox', { force: true }).catch(() => {});
  await page.waitForTimeout(160);
}
await page.waitForTimeout(2800);
console.log('boss phase:', await st());
await page.screenshot({ path: 'shots/07-boss.png' });

// serang boss sebentar
await page.mouse.click(550, 320);
await page.waitForTimeout(500);
await page.screenshot({ path: 'shots/08-boss-fight.png' });

// bunuh boss → ending
await page.evaluate(() => { window.__game.enemies.forEach(e => e.takeDamage(9999, new (e.pos.constructor)(0,0,1), 1)); });
await page.waitForTimeout(2000);
for (let i = 0; i < 10; i++) {
  await page.click('#dlgBox', { force: true }).catch(() => {});
  await page.waitForTimeout(160);
}
await page.waitForTimeout(1500);
await page.screenshot({ path: 'shots/09-end.png' });
console.log('ending:', await page.evaluate(() => ({ mode: window.__game.mode, endShown: document.getElementById('endScreen').classList.contains('on') })));

console.log('--- ERRORS ---');
console.log(errors.length ? errors.join('\n') : 'tidak ada error');
console.log('--- LOGS (10 terakhir) ---');
console.log(logs.slice(-10).join('\n'));
await browser.close();
