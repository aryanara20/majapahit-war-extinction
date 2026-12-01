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
  await g.enterArena('sirna');
  g.mode = 'play'; g.busy = false;
  g.cutscene.play([
    { cam: { x: 0, y: 8.4, z: 15, lx: 0, ly: 2, lz: -3, dur: 0.2 } },
    { banner: { ...g.ban('IX'), dur: 4200 } },
    { snap: true },
  ]);
});
await p.waitForTimeout(1500);
await p.screenshot({ path: 'shots/s-cut9-banner.png' });
// kartu penutup
await p.evaluate(() => { const g = window.__game; g.cutscene.play([{ fade: 1, fadeDur: 0.3 }]); });
await p.waitForTimeout(600);
await p.evaluate(() => {
  const g = window.__game;
  g.card('SIRNA ILANG KERTANING BHUMI', 'TROWULAN · 1478 — MAJAPAHIT: WAR & EXTINCTION');
});
await p.waitForTimeout(900);
await p.screenshot({ path: 'shots/s-cut9-card.png' });
console.log('errors:', errs.length ? errs : 'tidak ada');
await b.close();
