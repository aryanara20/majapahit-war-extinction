import { chromium, devices } from 'playwright';

const errors = [];
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'] });
const ctx = await browser.newContext({ ...devices['Pixel 7 landscape'] });
const page = await ctx.newPage();
page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push('CONSOLE: ' + m.text()); });

await page.goto('file:///home/user/majapahit-war-extinction/greybox-babak-1.html');

await page.waitForTimeout(1500);
const touchMode = await page.evaluate(() => document.body.classList.contains('touch-mode'));
console.log('mode sentuh aktif:', touchMode);
await page.screenshot({ path: 'shots/t1-hp-title.png' });

await page.tap('#btnStart');
await page.waitForTimeout(800);
// tunggu sampai benar-benar masuk gameplay (lewati dialog + kartu arena)
for (let i = 0; i < 160; i++) {
  const s2 = await page.evaluate(() => ({
    dlg: window.__game.dialogue.active,
    enemies: window.__game.enemies.filter(e => e.alive).length,
  }));
  if (s2.dlg) { await page.tap('#dlgBox').catch(() => {}); await page.waitForTimeout(150); continue; }
  if (s2.enemies > 0) break;
  await page.waitForTimeout(200);
}
const before = await page.evaluate(() => ({ z: +window.__game.player.pos.z.toFixed(2), x: +window.__game.player.pos.x.toFixed(2) }));
await page.screenshot({ path: 'shots/t2-hp-wave.png' });

// ---- joystick: geser ke atas (maju) ----
const vp = page.viewportSize();
const jx = vp.width * 0.22, jy = vp.height * 0.82;
await page.mouse.move(jx, jy);
await page.mouse.down();
await page.mouse.move(jx, jy - 70, { steps: 6 });
await page.waitForTimeout(700);
const during = await page.evaluate(() => ({ x: +window.__game.touchVec.x.toFixed(2), y: +window.__game.touchVec.y.toFixed(2), z: +window.__game.player.pos.z.toFixed(2) }));
await page.mouse.up();
await page.waitForTimeout(200);
const after = await page.evaluate(() => ({ x: +window.__game.touchVec.x.toFixed(2), y: +window.__game.touchVec.y.toFixed(2) }));
console.log('joystick → vektor', during, '| posisi awal', before, '| setelah lepas', after);

// ---- tombol serang ----
const atk = await page.$('.tbtn.big');
const box = await atk.boundingBox();
await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
await page.mouse.down();
await page.waitForTimeout(120);
const atkState = await page.evaluate(() => ({ attacking: !!window.__game.player.attack, stam: Math.round(window.__game.player.stam), dlg: window.__game.dialogue.active }));
await page.mouse.up();
console.log('tombol SERANG →', atkState);

// ---- tombol blok tahan ----
const blk = await page.$('[data-act="block"]');
const bb = await blk.boundingBox();
await page.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2);
await page.mouse.down();
await page.waitForTimeout(200);
const blocking = await page.evaluate(() => window.__game.touchBlock);
await page.screenshot({ path: 'shots/t3-hp-block.png' });
await page.mouse.up();
console.log('tombol BLOK tahan →', blocking);

await page.screenshot({ path: 'shots/t4-hp-end.png' });
console.log('--- ERRORS ---');
console.log(errors.length ? errors.slice(0, 5).join('\n') : 'tidak ada error');
await browser.close();
