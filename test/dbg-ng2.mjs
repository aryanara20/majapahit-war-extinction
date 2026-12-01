import { chromium } from 'playwright';
const b = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--autoplay-policy=no-user-gesture-required'] });
const p = await b.newPage({ viewport: { width: 1100, height: 640 } });
p.on('pageerror', e => console.log('PE:', e.message));
await p.goto('file:///home/user/majapahit-war-extinction/greybox-babak-1.html');
await p.waitForTimeout(700);
console.log('ban biasa:', await p.evaluate(() => { const g = window.__game; g.ngPlus = false; return g.ban('I'); }));
console.log('ban NG+ :', await p.evaluate(() => { const g = window.__game; g.ngPlus = true; return g.ban('I'); }));
await p.evaluate(() => {
  const g = window.__game;
  g.ngPlus = true;
  g.cutscene.play([{ banner: { ...g.ban('I'), dur: 3000 } }]);
});
await p.waitForTimeout(700);
console.log('tampil:', await p.evaluate(() => ({ on: document.getElementById('chapterBanner').classList.contains('on'), note: document.getElementById('cbNote').textContent, date: document.getElementById('cbDate').textContent })));
await p.screenshot({ path: 'shots/z-ng-banner.png' });
await b.close();
