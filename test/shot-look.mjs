import { chromium } from 'playwright';
const errs = [];
const b = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--autoplay-policy=no-user-gesture-required'] });
const p = await b.newPage({ viewport: { width: 1100, height: 640 } });
p.on('pageerror', e => errs.push('PE: ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CE: ' + m.text()); });
await p.goto('file:///home/user/majapahit-war-extinction/greybox-babak-1.html');
await p.waitForTimeout(800);
await p.screenshot({ path: 'shots/look-title.png' });
await p.evaluate(() => {
  const g = window.__game;
  document.getElementById('titleScreen').classList.remove('on');
  g.hud.root.classList.add('on');
  g.mode = 'play';
  g.enterArena('sirna');
});
await p.waitForTimeout(900);
// banner dengan jeda cukup agar animasi selesai
await p.evaluate(() => {
  const g = window.__game;
  g.cutscene.play([
    { fade: 1, fadeDur: 0.3 },
    { banner: { ...g.ban('IX'), dur: 3800 } },
  ]);
});
await p.waitForTimeout(1500);
await p.screenshot({ path: 'shots/look-banner.png' });
await p.waitForTimeout(3000);
// kartu arena
await p.evaluate(() => { const g = window.__game; g.card('BABAK IX', 'SIRNA ILANG KERTANING BHUMI'); });
await p.waitForTimeout(1400);
await p.screenshot({ path: 'shots/look-card.png' });
console.log('errors:', errs.length ? errs.slice(0,3) : 'tidak ada');
await b.close();
