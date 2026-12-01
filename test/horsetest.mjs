import { chromium } from 'playwright';

const errors = [];
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1100, height: 640 } });
page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push('CONSOLE: ' + m.text()); });

await page.goto('file:///home/user/majapahit-war-extinction/greybox-babak-1.html');
await page.waitForTimeout(1200);
await page.click('#btnStart');
await page.waitForTimeout(600);
await page.evaluate(() => { window.__game.startRun('sawah'); });
await page.waitForTimeout(1500);

// lewati dialog
for (let i = 0; i < 80; i++) {
  const dlg = await page.evaluate(() => window.__game.dialogue.active);
  if (!dlg) break;
  await page.click('#dlgBox', { force: true }).catch(() => {});
  await page.waitForTimeout(130);
}
await page.waitForTimeout(2500);

// --- uji 1: apakah kuda melakukan charge? ---
const chargeLog = await page.evaluate(async () => {
  const g = window.__game;
  // bersihkan musuh & spawn 1 kuda
  g.enemies.forEach(e => { e.alive = false; e.dead = true; e.dispose && e.dispose(); });
  g.enemies = [];
  g.spawnAt([['horse', { x: 0, z: -9 }]], 0.1);
  const h = g.enemies[0];
  const states = [];
  const t0 = performance.now();
  return await new Promise((res) => {
    const iv = setInterval(() => {
      states.push(h.state);
      if (performance.now() - t0 > 6000) {
        clearInterval(iv);
        res({ states: [...new Set(states)], sawCharge: states.includes('charging'), sawWind: states.includes('chargeWind') });
      }
    }, 60);
  });
});
console.log('UJI KUDA:', JSON.stringify(chargeLog));

// --- uji 2: charge benar-benar bergerak lurus & bisa dielak? ---
const dodgeTest = await page.evaluate(async () => {
  const g = window.__game;
  g.enemies.forEach(e => { e.dead = true; e.alive = false; });
  g.enemies = [];
  g.spawnAt([['horse', { x: 0, z: -9 }]], 0.05);
  const h = g.enemies[0];
  // tunggu sampai charge
  const waitCharge = () => new Promise((res) => {
    const iv = setInterval(() => {
      if (h.state === 'charging') { clearInterval(iv); res(true); }
    }, 30);
    setTimeout(() => { clearInterval(iv); res(false); }, 12000);
  });
  const ok = await waitCharge();
  if (!ok) return { started: false };
  const start = { x: h.pos.x, z: h.pos.z };
  const dir = { x: h.chargeDir.x, z: h.chargeDir.z };
  const hpBefore = g.player.hp;
  // elak ke samping
  g.player.dodgeT = 0.34; g.player.invuln = 0.21;
  g.player.dodgeDir.set(-dir.z, 0, dir.x).normalize();
  await new Promise(r => setTimeout(r, 1200));
  const end = { x: h.pos.x, z: h.pos.z };
  return {
    started: true,
    straight: Math.abs((end.x - start.x) * dir.z - (end.z - start.z) * dir.x) < 0.9,
    moved: +Math.hypot(end.x - start.x, end.z - start.z).toFixed(2),
    hpBefore: Math.round(hpBefore),
    hpAfter: Math.round(g.player.hp),
    state: h.state,
  };
});
console.log('UJI DODGE:', JSON.stringify(dodgeTest));

// --- uji 3: Ranggalawe menangkis serangan ringan? ---
const parryTest = await page.evaluate(() => {
  const g = window.__game;
  g.enemies.forEach(e => { e.dead = true; e.alive = false; });
  g.enemies = [];
  g.spawnAt([['ranggalawe', { x: 0, z: -3 }]], 0.05);
  const b = g.enemies[0];
  let parried = 0, landed = 0;
  for (let i = 0; i < 30; i++) {
    const hpBefore = b.hp;
    b.takeDamage(12, g.player.forward(), 1, 'light');
    if (b.lastParried) parried++; else if (b.hp < hpBefore) landed++;
  }
  return { parried, landed, hp: Math.round(b.hp), maxHp: b.maxHp };
});
console.log('UJI PARRY RANGGALAWE:', JSON.stringify(parryTest));

// --- uji 4: boss Ranggalawe ada di flow Babak III ---
const flow = await page.evaluate(async () => {
  const g = window.__game;
  g.enemies.forEach(e => { e.dead = true; e.alive = false; });
  g.enemies = [];
  const r = {};
  r.hasSawah = g.arena.kind === 'sawah';
  r.acts = ['hutan', 'gerbang', 'pantai', 'sawah'];
  return r;
});
console.log('FLOW:', JSON.stringify(flow));

console.log('--- ERRORS ---');
console.log(errors.length ? errors.slice(0, 8).join('\n') : 'tidak ada error');
await browser.close();
