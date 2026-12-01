import { chromium } from 'playwright';
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1100, height: 640 } });
await page.goto('file:///home/user/majapahit-war-extinction/greybox-babak-1.html');
await page.waitForTimeout(900);
await page.evaluate(async () => {
  const g = window.__game;
  document.getElementById('titleScreen').classList.remove('on');
  g.hud.root.classList.add('on');
  await g.enterArena('istana');
  g.cutscene.play([
    { fade: 1, fadeDur: 0.2 },
    { cam: { x: -8.5, y: 7.5, z: 13, lx: 0, ly: 2, lz: -6, dur: 0.2 } },
    { fade: 0, fadeDur: 0.6 },
    { narration: g.n('Trowulan, 1319. Malam ini tujuh pengawal istana berjalan masuk membawa obor. Mereka tidak datang untuk menyerang kerajaan. Mereka datang untuk menagih.', 'x'), hold: 2600 },
    { cam: { x: 6.5, y: 3.8, z: 4.5, lx: 0, ly: 1.7, lz: -6, dur: 2.2 } },
    { fade: 1, fadeDur: 0.4 },
    { banner: { ...g.ban('V'), dur: 9000 } },
  ]);
});
await page.waitForTimeout(2600);
await page.screenshot({ path: 'shots/k-cut5-narr.png' });
await page.waitForTimeout(7000);
await page.screenshot({ path: 'shots/k-cut5-banner.png' });
await browser.close();
