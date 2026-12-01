import { chromium } from 'playwright';
const b = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--autoplay-policy=no-user-gesture-required'] });
const p = await b.newPage({ viewport: { width: 1100, height: 640 } });
p.on('pageerror', e => console.log('PE:', e.message));
await p.goto('file:///home/user/majapahit-war-extinction/greybox-babak-1.html');
await p.waitForTimeout(900);
await p.click('#btnTeater');
await p.waitForTimeout(2000);
await p.click('#teaterSkip');
console.log('immediately:', await p.evaluate(() => ({ skip: window.__game.teater.skip, fast: window.__game.cutscene.fast, running: window.__game.teater.running })));
for (let i = 0; i < 8; i++) {
  await p.waitForTimeout(500);
  console.log(i, await p.evaluate(() => ({ running: window.__game.teater.running, mode: window.__game.mode, title: document.getElementById('titleScreen').classList.contains('on'), label: document.getElementById('teaterLabel').textContent })));
}
await b.close();
