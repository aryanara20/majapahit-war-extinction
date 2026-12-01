import { chromium } from 'playwright';
const b = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1100, height: 640 } });
p.on('pageerror', e => console.log('PE:', e.message));
p.on('console', m => console.log('CONSOLE', m.type(), m.text().slice(0,200)));
await p.goto('file:///home/user/majapahit-war-extinction/greybox-babak-1.html');
await p.waitForTimeout(900);
console.log(await p.evaluate(() => ({
  hasBtn: !!document.getElementById('btnKronik'),
  hasRoot: !!document.getElementById('kronik'),
  hasGame: !!window.__game,
  hasKronik: !!(window.__game && window.__game.kronik),
  body: document.getElementById('kronikBody') ? document.getElementById('kronikBody').id : null,
})));
await p.evaluate(() => window.__game.kronik.open());
await p.waitForTimeout(400);
console.log(await p.evaluate(() => ({
  on: document.getElementById('kronik').classList.contains('on'),
  rows: document.querySelectorAll('#kronik .krow').length,
  html: document.getElementById('kronikBody').innerHTML.slice(0,120),
  disp: getComputedStyle(document.getElementById('kronik')).display,
  z: getComputedStyle(document.getElementById('kronik')).zIndex,
})));
await p.screenshot({ path: 'shots/w-kronik.png' });
await b.close();
