import { chromium } from 'playwright';
const errors = [];
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1100, height: 640 } });
p.on('pageerror', (e) => errors.push('PE: ' + e.message));
await p.goto('file:///home/user/majapahit-war-extinction/greybox-babak-1.html');
await p.waitForTimeout(1000);
await p.evaluate(async () => {
  const g = window.__game;
  document.getElementById('titleScreen').classList.remove('on');
  g.hud.root.classList.add('on');
  await g.enterArena('sadeng');
  g.mode = 'play'; g.busy = false;
  g.kartaOpen = false;
  g.cutscene.play([
    { cam: { x: -9, y: 8, z: 14, lx: 0, ly: 2, lz: -5, dur: 0.2 } },
    { banner: { ...g.ban('VI'), dur: 3600 } },
    { snap: true },
  ]);
});
await p.waitForTimeout(500);
await p.evaluate(() => {
  const g = window.__game;
  const el = [...document.querySelectorAll('.cutScene *')].find((n) => /SUMPAH/.test(n.textContent || ''));
  if (el) { const r = el.getBoundingClientRect(); window.__b = r.top + window.scrollY; }
});
await p.waitForTimeout(300);
await p.screenshot({ path: 'shots/k-cut6-banner.png' });
await p.evaluate(async () => {
  const g = window.__game;
  await g.cutscene.play([
    { fade: 1, fadeDur: 0.3 },
    { narration: g.n('1336. Di depan ratu dan seluruh pejabat, ia bersumpah tidak akan merasakan buah palapa sebelum Nusantara tunduk. Tidak ada yang bertepuk tangan. Semua orang menghitung.', '1336. Before the queen and every officer, he swears he will not taste the fruit of palapa until the archipelago submits. Nobody applauds. Everyone is counting.'), hold: 3.2 },
    { fade: 0, fadeDur: 0.4 },
  ]);
});
await p.waitForTimeout(1400);
await p.screenshot({ path: 'shots/k-cut6-narr.png' });
console.log('errors:', errors.length ? errors : 'tidak ada');
await b.close();
