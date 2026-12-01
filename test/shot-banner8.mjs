import { chromium } from 'playwright';
const errs = [];
const b = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1100, height: 640 } });
p.on('pageerror', e => errs.push(e.message));
await p.goto('file:///home/user/majapahit-war-extinction/greybox-babak-1.html');
await p.waitForTimeout(1000);
await p.evaluate(async () => {
  const g = window.__game;
  document.getElementById('titleScreen').classList.remove('on');
  g.hud.root.classList.add('on');
  await g.enterArena('paregreg');
  g.mode = 'play'; g.busy = false;
  g.cutscene.play([
    { cam: { x: 0, y: 8.6, z: 15, lx: 0, ly: 2, lz: -3, dur: 0.2 } },
    { banner: { ...g.ban('VIII'), dur: 3600 } },
    { snap: true },
  ]);
});
await p.waitForTimeout(1200);
await p.screenshot({ path: 'shots/q-cut8-banner.png' });
console.log('errors:', errs.length ? errs : 'tidak ada');
await b.close();
