import { chromium } from 'playwright';
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1100, height: 640 } });
await page.goto('file:///home/user/majapahit-war-extinction/greybox-babak-1.html');
await page.waitForTimeout(1000);
await page.evaluate(async () => {
  const g = window.__game;
  document.getElementById('titleScreen').classList.remove('on');
  g.hud.root.classList.add('on');
  await g.enterArena('alun');
  g.mode = 'play'; g.busy = false;
  g.player.pos.set(0, 0, 2.5);
  g.spawnAt([['ranggalawe', { x: 0, z: -2.2 }], ['lancer', { x: -2.6, z: -2.6 }]], 0.1);
});
await page.waitForTimeout(2600);
await page.screenshot({ path: 'shots/h-boss-ranggalawe.png' });
await browser.close();
