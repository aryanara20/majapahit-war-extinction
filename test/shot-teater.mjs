import { chromium } from 'playwright';
const errs = [];
const b = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--autoplay-policy=no-user-gesture-required'] });
const p = await b.newPage({ viewport: { width: 1100, height: 640 } });
p.on('pageerror', e => errs.push('PE: ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CE: ' + m.text()); });
await p.goto('file:///home/user/majapahit-war-extinction/greybox-babak-1.html');
await p.waitForTimeout(1000);
await p.screenshot({ path: 'shots/x-title-teater.png' });
await p.click('#btnTeater');
await p.waitForTimeout(3200);
await p.screenshot({ path: 'shots/x-teater-line.png' });
// tunggu banner pertama
for (let i = 0; i < 30; i++) {
  const on = await p.evaluate(() => document.getElementById('chapterBanner').classList.contains('on'));
  if (on) break;
  await p.waitForTimeout(400);
}
await p.screenshot({ path: 'shots/x-teater-banner.png' });
console.log('banner:', await p.evaluate(() => document.getElementById('cbTitle').textContent));
await p.click('#teaterSkip');
await p.waitForTimeout(2000);
console.log('kembali ke judul:', await p.evaluate(() => document.getElementById('titleScreen').classList.contains('on')));
await p.screenshot({ path: 'shots/x-teater-back.png' });
console.log('errors:', errs.length ? errs.slice(0,3) : 'tidak ada');
await b.close();
