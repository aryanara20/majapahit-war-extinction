import { chromium } from 'playwright';
const errs = [];
const b = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--autoplay-policy=no-user-gesture-required'] });
const p = await b.newPage({ viewport: { width: 1100, height: 640 } });
p.on('pageerror', e => errs.push('PE: ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CE: ' + m.text()); });
await p.goto('file:///home/user/majapahit-war-extinction/greybox-babak-1.html');
await p.waitForTimeout(800);
await p.evaluate(() => {
  const g = window.__game;
  document.getElementById('titleScreen').classList.remove('on');
  g.hud.root.classList.add('on');
  g.mode = 'play';
});
const kinds = ['hutan','gerbang','pantai','alun','sawah','pejarakan','istana','sadeng','bubat','paregreg','sirna','hujan'];
for (const k of kinds) {
  await p.evaluate((kk) => window.__game.enterArena(kk), k);
  await p.waitForTimeout(900);
  await p.screenshot({ path: `shots/tour-${k}.png` });
}
console.log('errors:', errs.length ? errs.slice(0,3) : 'tidak ada');
await b.close();
