import { chromium } from 'playwright';
const errors = [];
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1100, height: 640 } });
page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message));
await page.goto('file:///home/user/majapahit-war-extinction/greybox-babak-1.html');
await page.waitForTimeout(1200);
await page.evaluate(async () => {
  const g = window.__game;
  document.getElementById('titleScreen').classList.remove('on');
  g.hud.root.classList.add('on');
  await g.enterArena('alun');
  g.mode = 'play'; g.busy = false;
  g.player.pos.set(0, 0, 4);
});
await page.waitForTimeout(2500);
console.log(await page.evaluate(() => {
  const g = window.__game;
  return {
    cam: g.camera.position.toArray().map(n => +n.toFixed(2)),
    fog: g.scene.fog ? g.scene.fog.color.getHexString() : null,
    bg: g.scene.background ? g.scene.background.getHexString() : null,
    player: g.player.pos.toArray().map(n => +n.toFixed(2)),
    bounds: g.arena.state.bounds,
    kind: g.arena.kind,
    objs: g.scene.children.length,
  };
}));
await page.screenshot({ path: 'shots/d-alun-arena.png' });
// spawn wave 1 langsung
await page.evaluate(() => {
  const g = window.__game;
  g.spawnAt([['lancer', { x: -3.2, z: -8.2 }], ['lancer', { x: 3.2, z: -8.2 }], ['soldier', { x: 0, z: -6.4 }]], 0.2);
});
await page.waitForTimeout(2500);
await page.screenshot({ path: 'shots/d-alun-w1.png' });
await page.waitForTimeout(2000);
await page.screenshot({ path: 'shots/d-alun-w1b.png' });
console.log('errors:', errors.length ? errors.slice(0, 5) : 'tidak ada');
await browser.close();
