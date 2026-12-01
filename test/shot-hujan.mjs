import { chromium } from 'playwright';
const errs = [];
const b = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--autoplay-policy=no-user-gesture-required'] });
const p = await b.newPage({ viewport: { width: 1100, height: 640 } });
p.on('pageerror', e => errs.push('PE: ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CE: ' + m.text()); });
await p.goto('file:///home/user/majapahit-war-extinction/greybox-babak-1.html');
await p.waitForTimeout(900);
await p.evaluate(() => {
  const g = window.__game;
  document.getElementById('titleScreen').classList.remove('on');
  g.hud.root.classList.add('on');
  g.mode = 'play';
});
await p.waitForTimeout(300);
await p.evaluate(() => window.__game.enterArena('hujan'));
await p.waitForTimeout(1400);
await p.screenshot({ path: 'shots/y-hujan-1.png' });
console.log('rain:', await p.evaluate(() => !!window.__game.arena.state.rain),
  'kilat:', await p.evaluate(() => !!window.__game.arena.state.kilat));
await p.waitForTimeout(2500);
await p.screenshot({ path: 'shots/y-hujan-2.png' });
// paksa kilat
await p.evaluate(() => { window.__game.arena.state.kilat.timer = 0; });
await p.waitForTimeout(250);
await p.screenshot({ path: 'shots/y-hujan-kilat.png' });
console.log('thunder count:', await p.evaluate(() => window.__game.arena.state.thunder || 0));
console.log('errors:', errs.length ? errs.slice(0,3) : 'tidak ada');
await b.close();
