// src/main.js — titik masuk
import { Game, attachKeyboard } from './game.js';
import { paintFrame, KITS } from './sprites.js';
import { setupTouch } from './touch.js';

const game = new Game();
attachKeyboard(game);
setupTouch(game);

// sembunyikan note loading bila ada
const note = document.getElementById('tNote');
if (note) note.textContent = 'GREYBOX v1.0 — BABAK I–IX · 11 arena + selingan hujan (NG+) · keyboard + sentuh';

// pratinjau karakter di layar judul
const ts = document.getElementById('titleSprite');
if (ts) {
  const src = paintFrame(KITS.player, 'player', 'idle');
  const g = ts.getContext('2d');
  g.imageSmoothingEnabled = false;
  g.drawImage(src, 0, 0);
}

// Ekspos untuk debugging di konsol
window.__game = game;
// kait debug: memudahkan memeriksa sprite tanpa membuka permainan
window.__sprites = { paintFrame, KITS };
