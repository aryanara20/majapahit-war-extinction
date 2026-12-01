import { chromium } from 'playwright';
const b = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1100, height: 640 } });
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto('file:///home/user/majapahit-war-extinction/greybox-babak-1.html');
await p.waitForTimeout(1000);
await p.evaluate(async () => {
  const g = window.__game;
  document.getElementById('titleScreen').classList.remove('on');
  g.hud.root.classList.add('on');
  await g.enterArena('sadeng');
  g.mode = 'play'; g.busy = false;
  g.cutscene.play([
    { fade: 1, fadeDur: 0.3 },
    { narration: g.n('1336. Di depan ratu dan seluruh pejabat, ia bersumpah tidak akan merasakan buah palapa sebelum Nusantara tunduk. Tidak ada yang bertepuk tangan. Semua orang menghitung.', '1336. Before the queen and every officer, he swears he will not taste the fruit of palapa until the archipelago submits. Nobody applauds. Everyone is counting.'), hold: 6 },
  ]);
});
await p.waitForTimeout(1600);
await p.screenshot({ path: 'shots/k-cut6-narr.png' });
await p.waitForTimeout(2200);
await p.screenshot({ path: 'shots/m-sadeng-arena2.png' });
console.log('errors:', errs.length ? errs : 'tidak ada');
await b.close();
