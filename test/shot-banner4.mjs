import { chromium } from 'playwright';
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1100, height: 640 } });
await page.goto('file:///home/user/majapahit-war-extinction/greybox-babak-1.html');
await page.waitForTimeout(900);
await page.evaluate(async () => {
  const g = window.__game;
  document.getElementById('titleScreen').classList.remove('on');
  g.hud.root.classList.add('on');
  await g.enterArena('pejarakan');
  g.cutscene.play([
    { fade: 1, fadeDur: 0.2 },
    { cam: { x: -9, y: 8.5, z: 15, lx: 0, ly: 2, lz: -4, dur: 0.2 } },
    { fade: 0, fadeDur: 0.6 },
    { narration: g.n('Lamajang, 1316. Pagar bambu, parit, dan asap. Sebuah benteng yang dibangun bukan untuk menyerang, tapi karena seseorang takut.', 'x'), hold: 2600 },
    { cam: { x: 7, y: 4.2, z: 5.5, lx: 0, ly: 1.6, lz: -7, dur: 2.2 } },
    { fade: 1, fadeDur: 0.4 },
    { banner: { ...g.ban('IV'), dur: 9000 } },
  ]);
});
await page.waitForTimeout(2600);
await page.screenshot({ path: 'shots/k-cut4-narr.png' });
await page.waitForTimeout(7000);
await page.screenshot({ path: 'shots/k-cut4-banner.png' });
await browser.close();
