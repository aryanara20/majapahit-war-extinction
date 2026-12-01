import { chromium } from 'playwright';
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1100, height: 640 } });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
await page.goto('file:///home/user/majapahit-war-extinction/greybox-babak-1.html');
await page.waitForTimeout(1000);
await page.click('#btnStart');
let n = 0, lastCut = false;
for (let i = 0; i < 60; i++) {
  const s = await page.evaluate(() => ({ cut: !!window.__game.cutsceneActive, dlg: window.__game.dialogue.active, act: window.__game.act }));
  if (s.cut) {
    await page.waitForTimeout(1400);
    await page.screenshot({ path: `shots/e-cut-${String(++n).padStart(2, '0')}.png` });
    if (n >= 14) break;
  } else {
    await page.waitForTimeout(400);
    if (s.dlg) await page.click('#dlgBox', { force: true }).catch(() => {});
  }
}
console.log('frames:', n, 'errors:', errors.length ? errors.slice(0, 3) : 'tidak ada');
await browser.close();
