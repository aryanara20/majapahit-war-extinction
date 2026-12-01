import { chromium } from 'playwright';
const errs = [];
const b = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1100, height: 640 } });
p.on('pageerror', e => errs.push('PE: ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CE: ' + m.text()); });
await p.goto('file:///home/user/majapahit-war-extinction/greybox-babak-1.html');
await p.waitForTimeout(900);
await p.evaluate(() => { localStorage.setItem('mwe.progress.v1', JSON.stringify({ furthest: 6, lastKey: 'VI', runs: 3, finished: 0 })); });
await p.reload();
await p.waitForTimeout(900);
await p.screenshot({ path: 'shots/w-title-kronik-btn.png' });
await p.click('#btnKronik');
await p.waitForTimeout(500);
await p.screenshot({ path: 'shots/w-kronik.png' });
console.log('rows:', await p.evaluate(() => document.querySelectorAll('#kronik .krow').length),
  'dim:', await p.evaluate(() => document.querySelectorAll('#kronik .krow.dim').length),
  'meta:', await p.evaluate(() => document.getElementById('kronikMeta').textContent));
await p.click('#kronikClose');
await p.waitForTimeout(300);
console.log('closed:', await p.evaluate(() => !document.getElementById('kronik').classList.contains('on')));
await p.evaluate(() => {
  const g = window.__game;
  g.appoint = { patih: 'nambi', senopati: 'sora' };
  g.plan = 'pejarakan'; g.guardPosts = ['gerbang','pasar','pendopo'];
  g.kartaPicks = { labor: { kanal: 2, benteng: 1 }, tax: 'sedang' };
  g.protokolPick = 'diri'; g.suratPick = 'barat'; g.arsipPick = 'silsilah';
  g.mode = 'pause'; g.ringkasan.show('ID');
});
await p.waitForTimeout(600);
await p.screenshot({ path: 'shots/w-ringkasan-total.png' });
console.log('survivors:', await p.evaluate(() => window.__game.survivors));
console.log('errors:', errs.length ? errs.slice(0,3) : 'tidak ada');
await b.close();
