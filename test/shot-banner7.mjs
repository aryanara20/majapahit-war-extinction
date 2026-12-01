import { chromium } from 'playwright';
const errs = [];
const b = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1100, height: 640 } });
p.on('pageerror', e => errs.push(e.message));
await p.goto('file:///home/user/majapahit-war-extinction/greybox-babak-1.html');
await p.waitForTimeout(1000);
await p.evaluate(async () => {
  const g = window.__game;
  document.getElementById('titleScreen').classList.remove('on');
  g.hud.root.classList.add('on');
  await g.enterArena('bubat');
  g.mode = 'play'; g.busy = false;
  g.cutscene.play([
    { cam: { x: 0, y: 9, z: 15, lx: 0, ly: 2, lz: -4, dur: 0.2 } },
    { banner: { ...g.ban('VII'), dur: 3600 } },
    { snap: true },
  ]);
});
await p.waitForTimeout(1200);
await p.screenshot({ path: 'shots/o-cut7-banner.png' });
// epilog narasi (tanpa await supaya tertangkap di tengah)
await p.evaluate(() => {
  const g = window.__game;
  g.cutscene.play([
    { fade: 1, fadeDur: 0.3 },
    { narration: g.n('1357. Rombongan Sunda musnah di lapangan yang mereka kira akan menjadi tempat pernikahan. Dyah Pitaloka memilih mengakhiri hidupnya sendiri daripada menjadi bagian dari perjanjian itu.', '1357. The Sunda party is wiped out on the field they believed would host a wedding. Dyah Pitaloka chooses to end her own life rather than be part of that agreement.'), hold: 6 },
  ]);
});
await p.waitForTimeout(1700);
await p.screenshot({ path: 'shots/o-cut7-narr.png' });
console.log('errors:', errs.length ? errs : 'tidak ada');
await b.close();
