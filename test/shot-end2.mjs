import { chromium } from 'playwright';
const errs = [];
const b = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1100, height: 640 } });
p.on('pageerror', e => errs.push('PE: ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CE: ' + m.text()); });
await p.goto('file:///home/user/majapahit-war-extinction/greybox-babak-1.html');
await p.waitForTimeout(900);
await p.evaluate(() => {
  const g = window.__game;
  g.survivors = 8; g.finalEnd = true;
  document.getElementById('titleScreen').classList.remove('on');
  g.showEnd(true);
});
await p.waitForTimeout(400);
await p.screenshot({ path: 'shots/w-end-survivors.png' });
console.log('errors:', errs.length ? errs : 'tidak ada');
await b.close();
