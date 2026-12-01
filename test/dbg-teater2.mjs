import { chromium } from 'playwright';
const b = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--autoplay-policy=no-user-gesture-required'] });
const p = await b.newPage({ viewport: { width: 1100, height: 640 } });
p.on('pageerror', e => console.log('PE:', e.message));
await p.goto('file:///home/user/majapahit-war-extinction/greybox-babak-1.html');
await p.waitForTimeout(900);
await p.click('#btnTeater');
for (let i = 0; i < 30; i++) {
  if (await p.evaluate(() => document.getElementById('chapterBanner').classList.contains('on'))) break;
  await p.waitForTimeout(400);
}
console.log('banner on; clicks skip');
await p.click('#teaterSkip');
for (let i = 0; i < 10; i++) {
  await p.waitForTimeout(500);
  console.log(i, await p.evaluate(() => ({ running: window.__game.teater.running, mode: window.__game.mode, title: document.getElementById('titleScreen').classList.contains('on'), banner: document.getElementById('chapterBanner').classList.contains('on'), cut: window.__game.cutsceneActive })));
}
await b.close();
