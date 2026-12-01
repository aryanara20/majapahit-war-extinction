// src/pixeltex.js — tekstur & sprite piksel prosedural untuk dunia (tanah, pohon, obor, ilalang)
// Semua digambar ke canvas kecil lalu diperbesar dengan NearestFilter → terlihat piksel.

const OUT = '#150f14';

function mk(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d');
  g.imageSmoothingEnabled = false;
  return { c, g };
}
function r(g, x, y, w, h, col) { g.fillStyle = col; g.fillRect(x, y, w, h); }

// ---------- TANAH (tile 32x32, bisa diulang) ----------
export function groundTile(seed = 7) {
  const { c, g } = mk(32, 32);
  let s = seed;
  const rnd = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; };
  r(g, 0, 0, 32, 32, '#54482e');
  // bercak besar
  for (let i = 0; i < 26; i++) {
    const x = Math.floor(rnd() * 32), y = Math.floor(rnd() * 32);
    const w = 1 + Math.floor(rnd() * 4), h = 1 + Math.floor(rnd() * 2);
    r(g, x, y, w, h, rnd() > 0.5 ? '#5d5134' : '#4b4029');
  }
  // kerikil & bintik gelap
  for (let i = 0; i < 40; i++) {
    const x = Math.floor(rnd() * 32), y = Math.floor(rnd() * 32);
    r(g, x, y, 1, 1, rnd() > 0.6 ? '#6b5f3e' : '#3d3423');
  }
  // rumpun rumput kering
  for (let i = 0; i < 14; i++) {
    const x = Math.floor(rnd() * 32), y = Math.floor(rnd() * 32);
    r(g, x, y, 1, 1, '#6a743f');
    r(g, x + 1, y - 1, 1, 1, '#586130');
  }
  return c;
}

// ---------- LAPANGAN RUMPUT (tile 32x32) ----------
export function lawnTile(seed = 3) {
  const { c, g } = mk(32, 32);
  let s = seed;
  const rnd = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; };
  r(g, 0, 0, 32, 32, '#4e5c33');
  // bercak rumput lebih terang / lebih gelap
  for (let i = 0; i < 34; i++) {
    const x = Math.floor(rnd() * 32), y = Math.floor(rnd() * 32);
    const w = 1 + Math.floor(rnd() * 5), h = 1 + Math.floor(rnd() * 2);
    r(g, x, y, w, h, rnd() > 0.5 ? '#5a6a39' : '#43512c');
  }
  // helai rumput
  for (let i = 0; i < 46; i++) {
    const x = Math.floor(rnd() * 32), y = Math.floor(rnd() * 32);
    r(g, x, y, 1, 1, rnd() > 0.55 ? '#6d7d44' : '#3b4726');
    if (rnd() > 0.7) r(g, x, y - 1, 1, 1, '#7d8d4e');
  }
  // tanah tipis yang mengintip
  for (let i = 0; i < 10; i++) {
    const x = Math.floor(rnd() * 32), y = Math.floor(rnd() * 32);
    r(g, x, y, 2 + Math.floor(rnd() * 2), 1, '#6a6242');
  }
  return c;
}

// ---------- POHON RAWA (bakau) — 3 varian, 48x64 ----------
export function treeSprite(variant = 0) {
  const { c, g } = mk(48, 64);
  let s = 900 + variant * 77;
  const rnd = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; };

  const trunk = '#3a2b1f', trunkLit = '#52402c', root = '#2b2018';
  const leafDark = '#26331f', leaf = '#354528', leafLit = '#465c33', leafTop = '#556d3c';

  // ---- akar penopang (bakau) ----
  const baseY = 62;
  for (let i = 0; i < 5; i++) {
    const dir = i % 2 ? 1 : -1;
    const len = 7 + Math.floor(rnd() * 8);
    for (let k = 0; k < len; k++) {
      const x = 24 + dir * (2 + k);
      const y = baseY - Math.floor(Math.pow(k / len, 0.5) * 9);
      r(g, x, y, 2, 2, k < len * 0.5 ? root : trunk);
    }
  }

  // ---- batang ----
  const lean = variant === 1 ? -1 : variant === 2 ? 1 : 0;
  for (let y = 26; y < baseY; y++) {
    const t = (y - 26) / (baseY - 26);
    const bw = 4 + Math.round(t * 3);
    const bx = 24 - Math.round(bw / 2) + Math.round(lean * (1 - t) * 3);
    r(g, bx, y, bw, 1, trunk);
    r(g, bx, y, 1, 1, trunkLit);
    if (y % 9 === 0 && bw > 4) r(g, bx + 2, y, 1, 1, root);
  }
  // cabang pendek ke kanopi
  [-1, 1].forEach((dir, i) => {
    for (let k = 0; k < 7; k++) {
      const x = 24 + dir * (2 + k), y = 30 - Math.floor(k * 1.1);
      r(g, x, y, 2, 2, trunk);
    }
  });

  // ---- kanopi besar ----
  const blobs = [
    [24, 13, 15], [13, 18, 11], [35, 18, 11], [24, 7, 12], [17, 10, 10], [31, 10, 10],
  ];
  blobs.forEach(([cx, cy, rr]) => {
    for (let y = -rr; y <= rr; y++) {
      for (let x = -rr; x <= rr; x++) {
        if (x * x + y * y > rr * rr) continue;
        if (rnd() > 0.9) continue;             // lubang dedaunan
        const px = cx + x, py = cy + y;
        if (px < 0 || px > 47 || py < 0 || py > 63) continue;
        let col = leaf;
        if (y < -rr * 0.45) col = leafTop;
        else if (y < -rr * 0.1) col = leafLit;
        else if (y > rr * 0.4) col = leafDark;
        r(g, px, py, 1, 1, col);
      }
    }
  });
  // aksen daun terang
  for (let i = 0; i < 26; i++) {
    const x = 6 + Math.floor(rnd() * 36), y = 3 + Math.floor(rnd() * 18);
    g.fillStyle = leafTop;
    if (g.getImageData(x, y, 1, 1).data[3] > 40) r(g, x, y, 1, 1, leafLit);
  }

  outline(c);
  return c;
}

// ---------- ILALANG (12x16) ----------
export function grassSprite(variant = 0) {
  const { c, g } = mk(12, 16);
  const cols = ['#5c6b34', '#6a7a3c', '#48562a'];
  let s = 31 + variant * 13;
  const rnd = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; };
  for (let i = 0; i < 6; i++) {
    const x0 = 2 + Math.floor(rnd() * 8);
    const h = 6 + Math.floor(rnd() * 8);
    const dir = rnd() > 0.5 ? 1 : -1;
    for (let y = 0; y < h; y++) {
      const x = x0 + Math.round(dir * (y / h) * 2.2);
      r(g, x, 15 - y, 1, 1, cols[i % 3]);
    }
  }
  outline(c, '#1b1712');
  return c;
}

// ---------- API OBOR (12x16, 3 frame) ----------
export function flameSprite(frame = 0) {
  const { c, g } = mk(12, 16);
  // bentuk nyala: (x, y, w)
  const shapes = [
    [[5, 1, 2], [4, 3, 4], [3, 6, 6], [3, 9, 6], [4, 12, 4], [4, 14, 4]],
    [[6, 1, 1], [5, 3, 3], [4, 6, 5], [3, 9, 6], [3, 12, 5], [4, 14, 4]],
    [[4, 1, 2], [3, 3, 4], [3, 6, 6], [2, 9, 7], [3, 12, 5], [4, 14, 4]],
  ];
  const sh = shapes[frame % 3];
  // lapisan luar (merah-oranye)
  sh.forEach(([x, y, w], i) => r(g, x, y, w, 2, i < 2 ? '#d9531e' : '#e8701f'));
  // lapisan tengah
  r(g, 4, 6, 4, 8, '#ff9a2b');
  r(g, 5, 3, 2, 4, '#ff9a2b');
  // inti terang
  r(g, 4, 10, 4, 3, '#ffd24a');
  r(g, 5, 7, 2, 4, '#ffe27a');
  r(g, 5, 11, 2, 2, '#fff3c0');
  // nyala kecil terlepas
  if (frame === 1) r(g, 8, 2, 1, 1, '#ffb43c');
  if (frame === 2) r(g, 2, 4, 1, 1, '#ffb43c');
  return c;
}

// ---------- BAYANGAN BULAT (16x16) ----------
export function shadowSprite() {
  const { c, g } = mk(16, 16);
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const d = Math.hypot(x - 7.5, y - 7.5) / 7.5;
      if (d > 1) continue;
      g.fillStyle = `rgba(0,0,0,${(1 - d) * 0.5})`;
      g.fillRect(x, y, 1, 1);
    }
  }
  return c;
}

// ---------- BARA / PERCIKAN (4x4) ----------
export function sparkSprite() {
  const { c, g } = mk(4, 4);
  r(g, 1, 0, 2, 4, '#ffb43c');
  r(g, 0, 1, 4, 2, '#ff8a2b');
  r(g, 1, 1, 2, 2, '#ffe6a0');
  return c;
}

// ---------- outline otomatis (4 arah) ----------
function outline(canvas, col = OUT) {
  const g = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const img = g.getImageData(0, 0, W, H);
  const d = img.data;
  const solid = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? false : d[(y * W + x) * 4 + 3] > 40);
  const pts = [];
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      if (solid(x, y)) continue;
      if (solid(x - 1, y) || solid(x + 1, y) || solid(x, y - 1) || solid(x, y + 1)) pts.push([x, y]);
    }
  }
  g.fillStyle = col;
  for (const [x, y] of pts) g.fillRect(x, y, 1, 1);
  g.putImageData(img, 0, 0);
}

// ---------- BATA MERAH MAJAPAHIT (tile 32x32) ----------
export function brickTile(seed = 3) {
  const { c, g } = mk(32, 32);
  let s = seed;
  const rnd = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; };
  r(g, 0, 0, 32, 32, '#7a3a2a');
  const bh = 8, bw = 16;
  for (let row = 0; row < 32 / bh; row++) {
    const off = row % 2 ? bw / 2 : 0;
    for (let col = -1; col < 32 / bw + 1; col++) {
      const x = col * bw + off + 1;
      const y = row * bh + 1;
      const base = ['#a4523a', '#9a4a34', '#8f4630', '#ab5a40'][Math.floor(rnd() * 4)];
      r(g, x, y, bw - 2, bh - 2, base);
      r(g, x, y, bw - 2, 1, '#c2704f');
      r(g, x, y + bh - 3, bw - 2, 1, '#6d3225');
      if (rnd() > 0.6) r(g, x + Math.floor(rnd() * (bw - 4)) + 1, y + 2 + Math.floor(rnd() * 3), 1, 1, '#7d3a2b');
    }
  }
  return c;
}

// ---------- POHON KELAPA (sprite 28x48) ----------
export function palmSprite(variant = 0) {
  const W = 32, H = 56;
  const { c, g } = mk(W, H);
  const rnd = (() => { let s = 7 + variant * 13; return () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; }; })();
  const cx = 15 + (variant % 2 ? 1 : -1);
  // batang melengkung (tipis, hanya bawah-tengah)
  for (let y = 14; y < H; y++) {
    const t = (y - 14) / (H - 14);
    const x = Math.round(cx + Math.pow(t, 2) * (variant % 2 ? 5 : -5));
    r(g, x, y, 3, 1, y % 6 === 0 ? '#8a6a3a' : '#6f5230');
    r(g, x, y, 1, 1, '#9a7844');
  }
  // pelepah
  const fx = cx;
  const top = 13;
  const dirs = [[-1, 0.5], [1, 0.5], [-1, 1.2], [1, 1.2], [-1, 2], [1, 2], [-0.4, -0.2], [0.4, -0.2]];
  dirs.forEach(([dx, dy], i) => {
    for (let k = 1; k < 13; k++) {
      const x = Math.round(fx + dx * k * 1.15);
      const y = Math.round(top + dy * k * 0.6 - Math.pow(k / 13, 2) * 7);
      if (x < 0 || x >= W || y < 0 || y >= H) continue;
      r(g, x, y, 2, 1, i % 2 ? '#3f6b32' : '#4f7d3a');
      if (k % 3 === 0) r(g, x + dx, y + 1, 1, 1, '#2f5527');
    }
  });
  // kelapa
  r(g, fx - 1, top + 2, 2, 2, '#6b4a22');
  r(g, fx + 2, top + 3, 2, 2, '#5c3f1c');
  return c;
}


// ---------- SAWAH (petak padi) — tile 32x32 ----------
export function paddyTile(seed = 5) {
  const { c, g } = mk(32, 32);
  let s = seed;
  const rnd = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; };
  r(g, 0, 0, 32, 32, '#3f4a33');            // dasar: air keruh + lumpur
  // 4 petak padi, dipisah pilIH lumpur
  for (let band = 0; band < 4; band++) {
    const y0 = band * 8;
    r(g, 0, y0, 32, 6, '#435433');           // air dasar petak
    // barisplants—there
    for (let x = 0; x < 32; x += 2) {
      const h = 2 + Math.floor(rnd() * 3);
      r(g, x, y0 + 5 - h, 1, h, rnd() > 0.55 ? '#7d9648' : '#6a8139');
      if (rnd() > 0.75) r(g, x, y0 + 4 - h, 1, 1, '#9db35a');
    }
    // pemisah lumpur
    r(g, 0, y0 + 6, 32, 2, '#4a4230');
    r(g, 0, y0 + 6, 32, 1, '#5a5039');
    // genangan kecil di pemisah
    for (let i = 0; i < 3; i++) {
      r(g, Math.floor(rnd() * 30), y0 + 6, 2 + Math.floor(rnd() * 2), 1, '#4d5c4a');
    }
  }
  // bintik lumpur & kerikil
  for (let i = 0; i < 26; i++) {
    r(g, Math.floor(rnd() * 32), Math.floor(rnd() * 32), 1, 1, rnd() > 0.5 ? '#333a26' : '#575036');
  }
  return c;
}

// ---------- BAMBU — 3 varian, 24x56 ----------
export function bambooSprite(variant = 0) {
  const { c, g } = mk(24, 56);
  let s = 400 + variant * 31;
  const rnd = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; };
  const stem = '#7f9440', stemDark = '#5c6f2c', stemLit = '#9cb254';
  const leaf = '#4f6b2c', leafLit = '#6b8a38';

  const stalks = 2 + (variant % 2);
  for (let k = 0; k < stalks; k++) {
    const bx = 6 + k * 6 + Math.floor(rnd() * 2);
    const top = 4 + Math.floor(rnd() * 10);
    for (let y = 55; y > top; y--) {
      const t = (55 - y) / (55 - top);
      const x = bx + Math.round(t * (k === 1 ? 2 : -1));
      r(g, x, y, 3, 1, y % 7 === 0 ? stemDark : stem);
      r(g, x, y, 1, 1, stemLit);
    }
    // ruas
    for (let y = 50; y > top; y -= 7) r(g, bx - 1, y, 5, 1, stemDark);
    // daun di atas
    for (let i = 0; i < 7; i++) {
      const dir = i % 2 ? 1 : -1;
      const lx = bx + dir * (2 + Math.floor(rnd() * 5));
      const ly = top + 2 + Math.floor(rnd() * 10);
      r(g, lx, ly, 3 + Math.floor(rnd() * 3), 1, rnd() > 0.5 ? leaf : leafLit);
      r(g, lx + dir, ly + 1, 2, 1, leaf);
    }
  }
  return c;
}

// ---------- PASIR PANTAI (tile 32x32 terang) ----------
export function sandTile(seed = 11) {
  const { c, g } = mk(32, 32);
  let s = seed;
  const rnd = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; };
  r(g, 0, 0, 32, 32, '#d9c39a');
  for (let i = 0; i < 90; i++) {
    const x = Math.floor(rnd() * 32), y = Math.floor(rnd() * 32);
    r(g, x, y, 1, 1, rnd() > 0.5 ? '#e6d3ad' : '#c9b189');
  }
  for (let i = 0; i < 12; i++) {
    const x = Math.floor(rnd() * 31), y = Math.floor(rnd() * 31);
    r(g, x, y, 2, 1, '#bda57e');
  }
  // kerikil
  for (let i = 0; i < 8; i++) r(g, Math.floor(rnd() * 32), Math.floor(rnd() * 32), 1, 1, '#9d8a68');
  return c;
}
