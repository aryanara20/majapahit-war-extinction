import { chromium } from 'playwright';
const errs = [];
const b = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1100, height: 640 } });
p.on('pageerror', e => errs.push('PE: ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CE: ' + m.text()); });
await p.goto('file:///home/user/majapahit-war-extinction/greybox-babak-1.html');
await p.waitForTimeout(1200);
await p.screenshot({ path: 'shots/v-title.png' });
await p.click('#btnStart');
await p.waitForTimeout(2600);
await p.screenshot({ path: 'shots/v-prolog.png' });

// ringkasan: isi state buatan lalu tampilkan
await p.waitForTimeout(1500);
await p.evaluate(() => {
  const g = window.__game;
  g.appoint = { patih: 'nambi', senopati: 'sora' };
  g.plan = 'pejarakan';
  g.guardPosts = ['gerbang', 'pasar', 'pendopo'];
  g.kartaPicks = { labor: { kanal: 2, benteng: 1 }, tax: 'sedang' };
  g.protokolPick = 'diri';
  g.suratPick = 'barat';
  g.arsipPick = 'silsilah';
  document.querySelectorAll('.screen.on').forEach((el) => el.classList.remove('on'));
  document.querySelectorAll('#dlgBox').forEach(() => {});
  g.dialogue.active = false;
  g.mode = 'pause';
  g.ringkasan.show('ID');
});
await p.waitForTimeout(700);
await p.screenshot({ path: 'shots/v-ringkasan.png' });
console.log('ringkasan rows:', await p.evaluate(() => document.querySelectorAll('#ringkasan .rrow').length));
await p.evaluate(() => document.getElementById('ringkasanBtn').click());
await p.waitForTimeout(300);
console.log('closed:', await p.evaluate(() => !document.getElementById('ringkasan').classList.contains('on')));
console.log('errors:', errs.length ? errs.slice(0, 4) : 'tidak ada');
await b.close();
