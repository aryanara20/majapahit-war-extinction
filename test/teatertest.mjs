import { chromium } from 'playwright';
const errs = [];
const b = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--autoplay-policy=no-user-gesture-required'] });
const p = await b.newPage({ viewport: { width: 1100, height: 640 } });
p.on('pageerror', e => errs.push('PE: ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CE: ' + m.text()); });
await p.goto('file:///home/user/majapahit-war-extinction/greybox-babak-1.html');
await p.waitForTimeout(1000);
await p.click('#btnTeater');
await p.waitForTimeout(2600);
await p.screenshot({ path: 'shots/x-teater-1.png' });
console.log('running:', await p.evaluate(() => window.__game.teater.running),
  'bar:', await p.evaluate(() => document.getElementById('teater').classList.contains('on')),
  'label:', await p.evaluate(() => document.getElementById('teaterLabel').textContent),
  'arena:', await p.evaluate(() => window.__game.arenaKind));
await p.waitForTimeout(5200);
await p.screenshot({ path: 'shots/x-teater-2.png' });
console.log('label 2:', await p.evaluate(() => document.getElementById('teaterLabel').textContent));
// lewati
await p.click('#teaterSkip');
await p.waitForTimeout(2500);
console.log('setelah lewati → running:', await p.evaluate(() => window.__game.teater.running),
  'mode:', await p.evaluate(() => window.__game.mode),
  'judul tampil:', await p.evaluate(() => document.getElementById('titleScreen').classList.contains('on')));
await p.screenshot({ path: 'shots/x-teater-back.png' });
console.log('errors:', errs.length ? errs.slice(0,3) : 'tidak ada');
await b.close();
