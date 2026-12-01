import { chromium } from 'playwright';
const errs = [];
const b = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--autoplay-policy=no-user-gesture-required'] });
const p = await b.newPage({ viewport: { width: 1100, height: 640 } });
p.on('pageerror', e => errs.push('PE: ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CE: ' + m.text()); });
await p.goto('file:///home/user/majapahit-war-extinction/greybox-babak-1.html');
await p.waitForTimeout(800);
// 1) tombol NG+ tersembunyi sebelum tamat
console.log('NG+ sebelum tamat:', await p.evaluate(() => getComputedStyle(document.getElementById('btnNg')).display));
// 2) tandai pernah tamat, reload → tombol muncul
await p.evaluate(() => localStorage.setItem('mwe.progress.v1', JSON.stringify({ furthest: 9, lastKey: 'IX', runs: 1, finished: 1 })));
await p.reload();
await p.waitForTimeout(900);
console.log('NG+ sesudah tamat:', await p.evaluate(() => getComputedStyle(document.getElementById('btnNg')).display));
await p.screenshot({ path: 'shots/z-title-ng.png' });
// 3) mulai NG+ → prolog tambahan & flag
await p.click('#btnNg');
await p.waitForTimeout(2400);
console.log('ngPlus:', await p.evaluate(() => window.__game.ngPlus));
for (let i = 0; i < 40; i++) {
  const on = await p.evaluate(() => document.getElementById('chapterBanner').classList.contains('on'));
  if (on) break;
  await p.waitForTimeout(400);
}
await p.screenshot({ path: 'shots/z-ng-banner.png' });
console.log('note banner:', await p.evaluate(() => document.getElementById('cbNote').textContent));
// 4) selingan hujan: panggil langsung
await p.evaluate(() => { window.__game.cutscene.fast = true; window.__game.cutscene.abort = true; });
await p.waitForTimeout(800);
await p.evaluate(() => { const g = window.__game; g.cutscene.fast = false; g.mode='play'; g.playHujan(); });
await p.waitForTimeout(3000);
await p.screenshot({ path: 'shots/z-hujan-cut.png' });
await p.evaluate(() => { window.__game.cutscene.fast = true; });
await p.waitForTimeout(4000);
console.log('arena:', await p.evaluate(() => window.__game.arenaKind),
  'mode:', await p.evaluate(() => window.__game.mode),
  'boss:', await p.evaluate(() => window.__game.boss ? window.__game.boss.type : null),
  'enemies:', await p.evaluate(() => window.__game.enemies.filter(e=>e.alive).length));
await p.screenshot({ path: 'shots/z-hujan-fight.png' });
console.log('errors:', errs.length ? errs.slice(0,3) : 'tidak ada');
await b.close();
