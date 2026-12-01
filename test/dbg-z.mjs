import { chromium } from 'playwright';
const b = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 900, height: 500 } });
await p.goto('file:///home/user/majapahit-war-extinction/greybox-babak-1.html');
await p.waitForTimeout(500);
console.log(await p.evaluate(() => ({
  screen: getComputedStyle(document.getElementById('titleScreen')).zIndex,
  cut: getComputedStyle(document.getElementById('cut')).zIndex,
  hud: getComputedStyle(document.getElementById('hud')).zIndex,
  banner: getComputedStyle(document.getElementById('chapterBanner')).zIndex,
  inner: getComputedStyle(document.getElementById('cbInner')).zIndex,
  screens: [...document.querySelectorAll('.screen')].map(e => e.id + ':' + getComputedStyle(e).zIndex).slice(0,6),
})));
await b.close();
