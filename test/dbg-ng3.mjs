import { chromium } from 'playwright';
const b = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--autoplay-policy=no-user-gesture-required'] });
const p = await b.newPage({ viewport: { width: 1100, height: 640 } });
p.on('pageerror', e => console.log('PE:', e.message));
await p.goto('file:///home/user/majapahit-war-extinction/greybox-babak-1.html');
await p.waitForTimeout(700);
await p.evaluate(() => localStorage.setItem('mwe.progress.v1', JSON.stringify({ furthest: 9, lastKey: 'IX', runs: 1, finished: 1 })));
await p.reload();
await p.waitForTimeout(800);
await p.click('#btnNg');
for (let i = 0; i < 120; i++) {
  await p.waitForTimeout(600);
  const st = await p.evaluate(() => ({
    on: document.getElementById('chapterBanner').classList.contains('on'),
    note: document.getElementById('cbNote').textContent,
    title: document.getElementById('titleScreen').classList.contains('on'),
  }));
  if (st.on) { console.log('banner:', st); break; }
}
await p.screenshot({ path: 'shots/z-ng-banner.png' });
await b.close();
