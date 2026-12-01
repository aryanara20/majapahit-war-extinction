import { chromium } from 'playwright';
const errors = [];
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1100, height: 640 } });
p.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message));
p.on('console', (m) => { if (m.type() === 'error') errors.push('CONSOLE: ' + m.text()); });
await p.goto('file:///home/user/majapahit-war-extinction/greybox-babak-1.html');
await p.waitForTimeout(1000);

await p.evaluate(async () => {
  const g = window.__game;
  document.getElementById('titleScreen').classList.remove('on');
  g.hud.root.classList.add('on');
  await g.enterArena('paregreg');
  g.mode = 'play'; g.busy = false;
  g.suratPick = 'barat';
});
await p.waitForTimeout(2000);
await p.screenshot({ path: 'shots/p-paregreg-arena.png' });

// pemetaan pihak: surat apa → musuh siapa
const mapping = await p.evaluate(() => {
  const g = window.__game;
  const out = {};
  for (const pick of ['barat', 'timur', 'bakar']) {
    g.suratPick = pick;
    out[pick] = [g.paregregType('prajaK', 0), g.paregregType('prajaK', 1), g.paregregType('panahKota', 0)];
  }
  return out;
});
console.log('PEMETAAN PIHAK:', JSON.stringify(mapping));

// ulang sekali untuk screenshot arena bertempur
await p.evaluate(async () => {
  const g = window.__game;
  await g.enterArena('paregreg');
  g.mode = 'play'; g.busy = false;
  g.suratPick = 'timur';
  g.wave1Plus = 0; g.wave1Minus = 0; g.wave2Plus = 0; g.wave2Minus = 0;
  g.spawnAt([
    ['prajaB', { x: -3.6, z: -5.4 }], ['prajaB', { x: 3.6, z: -5.4 }],
    ['prajaB', { x: 0, z: -2.4 }], ['panahKota', { x: 5.2, z: -7.2 }],
  ], 0.2);
});
await p.waitForTimeout(2400);
await p.screenshot({ path: 'shots/p-paregreg-w1.png' });

// SURAT UI
await p.evaluate(() => { const g = window.__game; g.mode = 'pause'; g.surat.open('ID'); });
await p.waitForTimeout(600);
await p.evaluate(() => document.querySelector('#surat .ccard[data-surat="bakar"]').click());
await p.waitForTimeout(250);
const st = await p.evaluate(() => ({
  btn: document.getElementById('suratBtn').textContent,
  dis: document.getElementById('suratBtn').disabled,
  choice: window.__game.surat.choice,
}));
console.log('SURAT:', JSON.stringify(st));
await p.screenshot({ path: 'shots/p-surat.png' });
await p.evaluate(() => document.getElementById('suratBtn').click());
await p.waitForTimeout(300);

// BOS
await p.evaluate(async () => {
  const g = window.__game; const V = g.player.pos.constructor;
  g.enemies.forEach((e) => { if (e.alive) e.takeDamage(9999, new V(0, 0, 1), 1); });
  g.mode = 'play'; g.player.pos.set(0, 0, 4.2);
  g.suratPick = 'timur';
  g.bossAddsPlus = 1;
  await new Promise((r) => setTimeout(r, 500));
  // samakan dengan yang dilakukan playParegreg sebelum duel
  const foe = g.paregregFoe();
  const B = g.BOSSES.paregreg;
  B.name = 'KI JURU BARAT';
  B.title = { ID: 'PANGLIMA ISTANA BARAT · TROWULAN', EN: 'WESTERN PALACE COMMANDER' };
  B.adds = [[foe, { x: -4.4, z: -8.4 }], [foe, { x: 4.4, z: -8.4 }]];
  g.runBoss('paregreg', '8');
});
await p.waitForTimeout(2000);
for (let i = 0; i < 12; i++) { await p.click('#dlgBox', { force: true }).catch(() => {}); await p.waitForTimeout(220); }
await p.waitForTimeout(2000);
await p.screenshot({ path: 'shots/p-paregreg-boss.png' });
console.log('BOSS:', JSON.stringify(await p.evaluate(() => ({
  name: window.__game.boss && window.__game.boss.type,
  hud: document.getElementById('bossName').textContent,
  hp: window.__game.boss && window.__game.boss.hp,
}))));
console.log('errors:', errors.length ? errors.slice(0, 5) : 'tidak ada');
await b.close();
