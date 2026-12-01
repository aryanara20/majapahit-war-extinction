// src/sprites.js — karakter 2.5D: sprite piksel yang digambar prosedural lalu
// dipasang sebagai billboard di dunia 3D. Gaya: voxel/pixel chunky seperti konsep.
// Tidak ada file gambar: semuanya digambar ke canvas saat start.

const GW = 36; // lebar grid piksel
const GH = 48; // tinggi grid piksel
const OUT = '#16101a'; // warna outline

// ---------- palet ----------
export const KITS = {
  player: {
    armor1: '#3f5f80', armor2: '#2b4159', mortar: '#7b8ba0',
    trim: '#d9a227', trimDark: '#a37518',
    cloth: '#d9cdb4', clothDark: '#b3a78e',
    headband: '#efe7d5', headbandDark: '#c1b8a4',
    hair: '#2c1c17', hairLit: '#432c22',
    skin: '#c98f63', skinDark: '#a06f4a', skinLit: '#e2ae7f',
    boot: '#4a3324', bootDark: '#2f2016',
    shield1: '#9a6d3c', shield2: '#6f4c28', shieldBoss: '#d9a227',
    steel: '#c3ccd2', steelDark: '#7a858c', wood: '#6b4326',
    sash: '#d9a227',
  },
  soldier: {
    armor1: '#b0442f', armor2: '#822d20', mortar: '#5c1e15',
    trim: '#8a6a2a', trimDark: '#5e4718',
    cloth: '#7a2b22', clothDark: '#571d17',
    headband: '#e7ded0', headbandDark: '#b8ae9c',
    hair: '#241611', hairLit: '#37201a',
    skin: '#c08457', skinDark: '#96603c', skinLit: '#d9a274',
    boot: '#46301f', bootDark: '#2b1c11',
    shield1: '#8a6134', shield2: '#63431f', shieldBoss: '#3d2a19',
    steel: '#b9c2c8', steelDark: '#77818a', wood: '#5d3a20',
    sash: '#8a6a2a',
  },
  archer: {
    armor1: '#8a5c33', armor2: '#664021', mortar: '#3d2513',
    trim: '#9a7a3a', trimDark: '#6b5323',
    cloth: '#63452a', clothDark: '#43301a',
    headband: '#c8a05a', headbandDark: '#8f7238',
    hair: '#241611', hairLit: '#37201a',
    skin: '#c08457', skinDark: '#96603c', skinLit: '#d9a274',
    boot: '#3b2718', bootDark: '#241709',
    shield1: '#8a6134', shield2: '#63431f', shieldBoss: '#3d2a19',
    steel: '#b9c2c8', steelDark: '#77818a', wood: '#8a5c2c',
    sash: '#c9a227',
  },
  yuan: {
    armor1: '#5a6472', armor2: '#3d4550', mortar: '#2a3038',
    trim: '#b08a3a', trimDark: '#7a5c22',
    cloth: '#4a3a48', clothDark: '#2f2530',
    headband: '#8f98a6', headbandDark: '#5f6874',
    hair: '#241a16', hairLit: '#38261f',
    skin: '#c08457', skinDark: '#96603c', skinLit: '#d9a274',
    boot: '#3b2b1e', bootDark: '#241a12',
    shield1: '#6a707a', shield2: '#474d56', shieldBoss: '#b08a3a',
    steel: '#cfd6dc', steelDark: '#868f98', wood: '#5d3a20',
    sash: '#b08a3a',
  },
  yuanboss: {
    armor1: '#4a5260', armor2: '#2f3742', mortar: '#e0b449',
    trim: '#e6b93c', trimDark: '#a98420',
    cloth: '#3a2a36', clothDark: '#241a24',
    headband: '#c9a22e', headbandDark: '#8a6c1c',
    hair: '#1c1013', hairLit: '#2c181c',
    skin: '#b87c50', skinDark: '#8a5836', skinLit: '#d09a68',
    boot: '#2e2118', bootDark: '#1a1108',
    shield1: '#6a707a', shield2: '#474d56', shieldBoss: '#e6b93c',
    steel: '#dee5ea', steelDark: '#8f99a2', wood: '#4a2e18',
    sash: '#e6b93c',
  },
  rebel: {
    armor1: '#4f6b46', armor2: '#37502f', mortar: '#24351e',
    trim: '#c9a227', trimDark: '#8f7418',
    cloth: '#7a5a34', clothDark: '#54401f',
    headband: '#e2d6bd', headbandDark: '#b6a98f',
    hair: '#241611', hairLit: '#37201a',
    skin: '#b87a4e', skinDark: '#8a5a35', skinLit: '#d09a68',
    boot: '#46301f', bootDark: '#2b1c11',
    shield1: '#7d6a3c', shield2: '#57492a', shieldBoss: '#c9a227',
    steel: '#b9c2c8', steelDark: '#77818a', wood: '#6b4326',
    sash: '#c9a227',
  },
  horseman: {
    armor1: '#3f6b63', armor2: '#2b4c47', mortar: '#1d3834',
    trim: '#d9a227', trimDark: '#9b7418',
    cloth: '#9a3b2e', clothDark: '#6b261d',
    headband: '#efe7d5', headbandDark: '#c1b8a4',
    hair: '#241611', hairLit: '#37201a',
    skin: '#b87a4e', skinDark: '#8a5a35', skinLit: '#d09a68',
    boot: '#46301f', bootDark: '#2b1c11',
    shield1: '#8a6134', shield2: '#63431f', shieldBoss: '#d9a227',
    steel: '#c3ccd2', steelDark: '#7a858c', wood: '#6b4326',
    sash: '#c0392b',
    horseBody: '#5a3a22', horseDark: '#3d2615', horseMane: '#2a1a0e',
  },
  ranggalawe: {
    armor1: '#5a2230', armor2: '#3c1420', mortar: '#d9a227',
    trim: '#e6b93c', trimDark: '#a98420',
    cloth: '#2e2230', clothDark: '#1c1420',
    headband: '#e6b93c', headbandDark: '#a98420',
    hair: '#1c1013', hairLit: '#2c181c',
    skin: '#b87c50', skinDark: '#8a5836', skinLit: '#d09a68',
    boot: '#3a2414', bootDark: '#241509',
    shield1: '#8a6134', shield2: '#63431f', shieldBoss: '#e6b93c',
    steel: '#dee5ea', steelDark: '#8f99a2', wood: '#4a2e18',
    sash: '#e6b93c',
  },
  lancer: {
    armor1: '#8f6a33', armor2: '#63481f', mortar: '#3d2a12',
    trim: '#c9a227', trimDark: '#8a6c1c',
    cloth: '#6b2f24', clothDark: '#47201a',
    headband: '#e2d4b4', headbandDark: '#b3a486',
    hair: '#241611', hairLit: '#37201a',
    skin: '#c08457', skinDark: '#96603c', skinLit: '#d9a274',
    boot: '#3b2718', bootDark: '#241709',
    shield1: '#8a6134', shield2: '#63431f', shieldBoss: '#3d2a19',
    steel: '#c3ccd2', steelDark: '#7a858c', wood: '#7a5228',
    sash: '#c9a227',
  },
  ranggalawe: {
    armor1: '#a8342a', armor2: '#71211a', mortar: '#e6b93c',
    trim: '#e6b93c', trimDark: '#a98420',
    cloth: '#5c1c16', clothDark: '#3a110d',
    headband: '#3f2a1c', headbandDark: '#241610',
    hair: '#1c1013', hairLit: '#2c181c',
    skin: '#b87c50', skinDark: '#8a5836', skinLit: '#d09a68',
    boot: '#2e2118', bootDark: '#1a1108',
    shield1: '#96693a', shield2: '#6f4c28', shieldBoss: '#e6b93c',
    steel: '#e2e8ec', steelDark: '#8f99a2', wood: '#4a2e18',
    sash: '#e6b93c',
  },
  sadeng: {
    armor1: '#5d6b3a', armor2: '#3f4a26', mortar: '#2a3218',
    trim: '#c9b06a', trimDark: '#94803f',
    cloth: '#7a6a44', clothDark: '#54482c',
    headband: '#b34a2a', headbandDark: '#7d3018',
    hair: '#241611', hairLit: '#37201a',
    skin: '#c89463', skinDark: '#9c6c44', skinLit: '#dcaa7c',
    boot: '#3b2f1c', bootDark: '#241c0e',
    shield1: '#8a6a3c', shield2: '#5f4626', shieldBoss: '#c9b06a',
    steel: '#c3ccd2', steelDark: '#7a858c', wood: '#6b4326',
    sash: '#c9b06a',
  },
  penjaring: {
    armor1: '#3f5468', armor2: '#2a3a48', mortar: '#182530',
    trim: '#b08a3a', trimDark: '#7a5c22',
    cloth: '#4a5c6a', clothDark: '#2e3c46',
    headband: '#c8bda4', headbandDark: '#948a72',
    hair: '#241611', hairLit: '#37201a',
    skin: '#c08457', skinDark: '#96603c', skinLit: '#d9a274',
    boot: '#33291a', bootDark: '#1e180e',
    shield1: '#6a4a28', shield2: '#432c18', shieldBoss: '#b08a3a',
    steel: '#c3ccd2', steelDark: '#7a858c', wood: '#8a7a52',
    sash: '#b08a3a',
  },
  ksadeng: {
    armor1: '#4a2a20', armor2: '#2c1810', mortar: '#c9b06a',
    trim: '#c9b06a', trimDark: '#94803f',
    cloth: '#6a3520', clothDark: '#42200f',
    headband: '#1a1210', headbandDark: '#0d0908',
    hair: '#171018', hairLit: '#251923',
    skin: '#b87c50', skinDark: '#8a5836', skinLit: '#d09a68',
    boot: '#2a1e12', bootDark: '#150e06',
    shield1: '#6f4c28', shield2: '#4a3118', shieldBoss: '#c9b06a',
    steel: '#e8eef2', steelDark: '#8f99a2', wood: '#4a2e18',
    sash: '#c9b06a',
  },
  bayaran: {
    armor1: '#6a5a4a', armor2: '#463a2e', mortar: '#241d16',
    trim: '#b8843a', trimDark: '#7d5722',
    cloth: '#7d3c2c', clothDark: '#54261b',
    headband: '#6a5a3a', headbandDark: '#443620',
    hair: '#1e1410', hairLit: '#2e1e18',
    skin: '#b87c50', skinDark: '#8a5836', skinLit: '#d09a68',
    boot: '#33261a', bootDark: '#1c140c',
    shield1: '#7a6038', shield2: '#503d20', shieldBoss: '#b8843a',
    steel: '#aab2b8', steelDark: '#6f787e', wood: '#5c3f24',
    sash: '#b8843a',
  },
  kota: {
    armor1: '#8a7a56', armor2: '#61543a', mortar: '#3a3222',
    trim: '#8f3a2a', trimDark: '#5f2318',
    cloth: '#a4936a', clothDark: '#7a6c4a',
    headband: '#8f3a2a', headbandDark: '#5f2318',
    hair: '#241611', hairLit: '#37201a',
    skin: '#c08457', skinDark: '#96603c', skinLit: '#d9a274',
    boot: '#46301f', bootDark: '#2b1c11',
    shield1: '#8a7a52', shield2: '#5f5236', shieldBoss: '#8f3a2a',
    steel: '#c3ccd2', steelDark: '#7a858c', wood: '#8a6a3c',
    sash: '#8f3a2a',
  },
  terakhir: {
    armor1: '#8c2f22', armor2: '#5e1c14', mortar: '#2c0e0a',
    trim: '#e0c070', trimDark: '#a8893c',
    cloth: '#d9c9a8', clothDark: '#a8977a',
    headband: '#e0c070', headbandDark: '#a8893c',
    hair: '#171018', hairLit: '#251a24',
    skin: '#b87c50', skinDark: '#8a5836', skinLit: '#d09a68',
    boot: '#2a1e12', bootDark: '#150e06',
    shield1: '#8a6a34', shield2: '#5a431e', shieldBoss: '#e0c070',
    steel: '#e8eef2', steelDark: '#8f99a2', wood: '#4a2e18',
    sash: '#e0c070',
  },
  prajaB: {
    armor1: '#b04a38', armor2: '#7d2f22', mortar: '#4a1a12',
    trim: '#e6d7bd', trimDark: '#b3a48c',
    cloth: '#e0d3b8', clothDark: '#b3a68c',
    headband: '#2f2a24', headbandDark: '#1a1611',
    hair: '#241611', hairLit: '#37201a',
    skin: '#c08457', skinDark: '#96603c', skinLit: '#d9a274',
    boot: '#46301f', bootDark: '#2b1c11',
    shield1: '#9a6d3c', shield2: '#6f4c28', shieldBoss: '#e6d7bd',
    steel: '#c3ccd2', steelDark: '#7a858c', wood: '#6b4326',
    sash: '#e6d7bd',
  },
  prajaT: {
    armor1: '#3a3a42', armor2: '#22222a', mortar: '#101014',
    trim: '#b04a38', trimDark: '#7d2f22',
    cloth: '#5a3a2c', clothDark: '#3a251b',
    headband: '#b04a38', headbandDark: '#7d2f22',
    hair: '#241611', hairLit: '#37201a',
    skin: '#b87c50', skinDark: '#8a5836', skinLit: '#d09a68',
    boot: '#2e2318', bootDark: '#1a130c',
    shield1: '#7d6a3c', shield2: '#54471f', shieldBoss: '#b04a38',
    steel: '#c3ccd2', steelDark: '#7a858c', wood: '#5c3c22',
    sash: '#b04a38',
  },
  panahKota: {
    armor1: '#7a7f6a', armor2: '#565b48', mortar: '#33372a',
    trim: '#c9b06a', trimDark: '#94803f',
    cloth: '#9aa084', clothDark: '#71775f',
    headband: '#c9b06a', headbandDark: '#94803f',
    hair: '#241611', hairLit: '#37201a',
    skin: '#c08457', skinDark: '#96603c', skinLit: '#d9a274',
    boot: '#46301f', bootDark: '#2b1c11',
    shield1: '#8a7a52', shield2: '#5f5236', shieldBoss: '#c9b06a',
    steel: '#c3ccd2', steelDark: '#7a858c', wood: '#8a6a3c',
    sash: '#c9b06a',
  },
  komandan: {
    armor1: '#2c3540', armor2: '#182028', mortar: '#0c1014',
    trim: '#d9a227', trimDark: '#a37518',
    cloth: '#8a3a2c', clothDark: '#5c2018',
    headband: '#d9a227', headbandDark: '#a37518',
    hair: '#141018', hairLit: '#241a2a',
    skin: '#b87c50', skinDark: '#8a5836', skinLit: '#d09a68',
    boot: '#241a10', bootDark: '#120c06',
    shield1: '#5c4a2c', shield2: '#3a2c18', shieldBoss: '#d9a227',
    steel: '#e8eef2', steelDark: '#8f99a2', wood: '#3c2a18',
    sash: '#d9a227',
  },
  sunda: {
    armor1: '#d9d1bb', armor2: '#b0a68c', mortar: '#6b5a3f',
    trim: '#a8342a', trimDark: '#75211b',
    cloth: '#e4ddc9', clothDark: '#b9b199',
    headband: '#8c2a22', headbandDark: '#5e1a15',
    hair: '#241611', hairLit: '#37201a',
    skin: '#c08457', skinDark: '#96603c', skinLit: '#d9a274',
    boot: '#46301f', bootDark: '#2b1c11',
    shield1: '#c9a15c', shield2: '#8a6c3a', shieldBoss: '#a8342a',
    steel: '#c3ccd2', steelDark: '#7a858c', wood: '#6b4326',
    sash: '#a8342a',
  },
  sundaPanah: {
    armor1: '#c8d0b4', armor2: '#9aa585', mortar: '#5c6647',
    trim: '#3f6b4a', trimDark: '#2a4a33',
    cloth: '#dfe3d0', clothDark: '#b3b8a4',
    headband: '#3f6b4a', headbandDark: '#2a4a33',
    hair: '#241611', hairLit: '#37201a',
    skin: '#c08457', skinDark: '#96603c', skinLit: '#d9a274',
    boot: '#46301f', bootDark: '#2b1c11',
    shield1: '#8a7a52', shield2: '#5f5236', shieldBoss: '#3f6b4a',
    steel: '#c3ccd2', steelDark: '#7a858c', wood: '#8a6a3c',
    sash: '#3f6b4a',
  },
  tandang: {
    armor1: '#3b2a2c', armor2: '#231719', mortar: '#101010',
    trim: '#d9a227', trimDark: '#a37518',
    cloth: '#6b2a24', clothDark: '#431914',
    headband: '#d9a227', headbandDark: '#a37518',
    hair: '#1a1114', hairLit: '#2a1a1f',
    skin: '#b87c50', skinDark: '#8a5836', skinLit: '#d09a68',
    boot: '#31220f', bootDark: '#1a1108',
    shield1: '#8a5a2c', shield2: '#5c3a1a', shieldBoss: '#d9a227',
    steel: '#e8eef2', steelDark: '#8f99a2', wood: '#4a2e18',
    sash: '#d9a227',
  },
  dharmaputra: {
    armor1: '#6e2020', armor2: '#481414', mortar: '#1c0c0c',
    trim: '#e6b93c', trimDark: '#a98420',
    cloth: '#8a2a1e', clothDark: '#5c1a12',
    headband: '#1a1210', headbandDark: '#0d0908',
    hair: '#1c1013', hairLit: '#2c181c',
    skin: '#b87c50', skinDark: '#8a5836', skinLit: '#d09a68',
    boot: '#2e2118', bootDark: '#1a1108',
    shield1: '#7d2a1c', shield2: '#4d1a10', shieldBoss: '#e6b93c',
    steel: '#dee5ea', steelDark: '#8f99a2', wood: '#4a2e18',
    sash: '#e6b93c',
  },
  pembakar: {
    armor1: '#3a2a22', armor2: '#241812', mortar: '#120c0a',
    trim: '#e07a22', trimDark: '#a3541a',
    cloth: '#4a2a18', clothDark: '#2e1a0e',
    headband: '#c05a1e', headbandDark: '#8a3c12',
    hair: '#241611', hairLit: '#37201a',
    skin: '#c08457', skinDark: '#96603c', skinLit: '#d9a274',
    boot: '#2e2118', bootDark: '#1a1108',
    shield1: '#6a4a28', shield2: '#432c18', shieldBoss: '#e07a22',
    steel: '#c3ccd2', steelDark: '#7a858c', wood: '#6b4326',
    sash: '#e07a22',
  },
  kuti: {
    armor1: '#26222e', armor2: '#141118', mortar: '#e6b93c',
    trim: '#e6b93c', trimDark: '#a98420',
    cloth: '#332a38', clothDark: '#1c1724',
    headband: '#e6b93c', headbandDark: '#a98420',
    hair: '#171018', hairLit: '#251923',
    skin: '#b87c50', skinDark: '#8a5836', skinLit: '#d09a68',
    boot: '#241a12', bootDark: '#140d07',
    shield1: '#6f4c28', shield2: '#4a3118', shieldBoss: '#e6b93c',
    steel: '#e8eef2', steelDark: '#8f99a2', wood: '#4a2e18',
    sash: '#e6b93c',
  },
  lamajang: {
    armor1: '#2f6b62', armor2: '#1e4a44', mortar: '#12302c',
    trim: '#d9c9a2', trimDark: '#a89a72',
    cloth: '#d9cdb4', clothDark: '#b3a78e',
    headband: '#efe7d5', headbandDark: '#c1b8a4',
    hair: '#241611', hairLit: '#37201a',
    skin: '#c08457', skinDark: '#96603c', skinLit: '#d9a274',
    boot: '#3b2718', bootDark: '#241709',
    shield1: '#8a6a3c', shield2: '#5f4626', shieldBoss: '#d9c9a2',
    steel: '#c3ccd2', steelDark: '#7a858c', wood: '#6b4326',
    sash: '#d9c9a2',
  },
  pengawal: {
    armor1: '#3a3244', armor2: '#241f2c', mortar: '#15121a',
    trim: '#e6b93c', trimDark: '#a98420',
    cloth: '#2b2438', clothDark: '#1a1622',
    headband: '#e6b93c', headbandDark: '#a98420',
    hair: '#1c1013', hairLit: '#2c181c',
    skin: '#b87c50', skinDark: '#8a5836', skinLit: '#d09a68',
    boot: '#2e2118', bootDark: '#1a1108',
    shield1: '#6f4c28', shield2: '#4a3118', shieldBoss: '#e6b93c',
    steel: '#dee5ea', steelDark: '#8f99a2', wood: '#4a2e18',
    sash: '#e6b93c',
  },
  nambi: {
    armor1: '#2c3a6b', armor2: '#1b2444', mortar: '#e6b93c',
    trim: '#e6b93c', trimDark: '#a98420',
    cloth: '#1b2444', clothDark: '#101830',
    headband: '#e6b93c', headbandDark: '#a98420',
    hair: '#171018', hairLit: '#251923',
    skin: '#b87c50', skinDark: '#8a5836', skinLit: '#d09a68',
    boot: '#2a1e14', bootDark: '#170f08',
    shield1: '#6f4c28', shield2: '#4a3118', shieldBoss: '#e6b93c',
    steel: '#e2e8ec', steelDark: '#8f99a2', wood: '#4a2e18',
    sash: '#e6b93c',
  },
  boss: {
    armor1: '#9a2436', armor2: '#6d1622', mortar: '#e0b449',
    trim: '#e6b93c', trimDark: '#a98420',
    cloth: '#54101c', clothDark: '#360a11',
    headband: '#e6b93c', headbandDark: '#a98420',
    hair: '#1c1013', hairLit: '#2c181c',
    skin: '#c08457', skinDark: '#96603c', skinLit: '#d9a274',
    boot: '#3a2414', bootDark: '#241509',
    shield1: '#96693a', shield2: '#6f4c28', shieldBoss: '#e6b93c',
    steel: '#d6dee3', steelDark: '#7a858c', wood: '#4a2e18',
    sash: '#e6b93c',
  },
};

// ---------- tata letak ----------
const LAY = {
  headTop: 2, hairBot: 6, band: 6, faceTop: 8, faceBot: 14,
  neck: 14, torsoTop: 15, torsoBot: 27, belt: 26,
  sarongTop: 27, sarongBot: 37, legTop: 37, foot: 46,
  shoulderY: 18, armLen: 8, armThick: 3,
  lShoulderX: 10, rShoulderX: 26,
};

// ---------- alat gambar ----------
function rect(ctx, x, y, w, h, c) {
  ctx.fillStyle = c;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}
function px(ctx, x, y, c) { rect(ctx, x, y, 1, 1, c); }

/** batang (lengan/kaki/senjata) berupa deretan blok */
function limb(ctx, x0, y0, deg, len, thick, c) {
  const a = (deg * Math.PI) / 180;        // 0 derajat = ke bawah
  const dx = Math.sin(a), dy = Math.cos(a);
  ctx.fillStyle = c;
  for (let i = 0; i <= len; i += 0.5) {
    ctx.fillRect(Math.round(x0 + dx * i - thick / 2), Math.round(y0 + dy * i - thick / 2), thick, thick);
  }
  return { x: x0 + dx * len, y: y0 + dy * len };
}

/** pola bata untuk pelat dada */
function bricks(ctx, x, y, w, h, kit) {
  rect(ctx, x, y, w, h, kit.mortar);
  const bw = 4, bh = 3;
  for (let row = 0, yy = y; yy < y + h; row++, yy += bh) {
    const off = row % 2 ? -2 : 0;
    for (let xx = x; xx < x + w; xx += bw) {
      const bx = Math.max(x, xx + off), bwid = Math.min(bw - 1, x + w - bx);
      if (bwid <= 0) continue;
      rect(ctx, bx, yy, bwid, Math.min(bh - 1, y + h - yy), row % 2 ? kit.armor2 : kit.armor1);
    }
  }
}

// ---------- bagian tubuh ----------
function drawBody(ctx, kit, type, p) {
  const bob = p.bob || 0;
  const sway = p.sway || 0;
  const T = (yy) => yy + bob;

  ctx.save();
  ctx.translate(sway, 0);

  // ---- jubah belakang / cape boss ----
  if (type === 'boss' || type === 'ranggalawe') {
    rect(ctx, 11, T(LAY.torsoTop) + 1, 14, 24, '#3a0a12');
    rect(ctx, 12, T(LAY.torsoTop) + 2, 12, 22, '#54101c');
  }

  // ---- KAKI ----
  const stride = p.stride || 0;
  const ly = T(LAY.legTop);
  const lx = 14 + Math.round(stride);
  const rx = 19 - Math.round(stride);
  // kaki kiri
  rect(ctx, lx, ly, 4, 9, kit.bootDark);
  rect(ctx, lx + 1, ly, 2, 9, kit.boot);
  rect(ctx, lx, ly + 8, 4, 3, kit.boot);
  rect(ctx, lx - 1, ly + 10, 6, 2, kit.bootDark);
  // kaki kanan
  const ry = ry2(stride);
  rect(ctx, rx, ry, 4, 9, kit.bootDark);
  rect(ctx, rx + 1, ry, 2, 9, kit.boot);
  rect(ctx, rx, ry + 8, 4, 3, kit.boot);
  rect(ctx, rx - 1, ry + 10, 6, 2, kit.bootDark);

  // ---- SARUNG ----
  const sy = T(LAY.sarongTop);
  rect(ctx, 12, sy, 13, 10, kit.clothDark);
  rect(ctx, 11, sy + 5, 15, 5, kit.clothDark);
  rect(ctx, 13, sy, 4, 9, kit.cloth);
  rect(ctx, 21, sy, 3, 9, kit.cloth);
  rect(ctx, 18, sy, 1, 10, kit.clothDark);
  rect(ctx, 12, sy + 3, 13, 1, kit.trimDark);
  if (type === 'boss' || type === 'player') rect(ctx, 12, sy + 7, 13, 1, kit.trimDark);

  // ---- TORSO ----
  const ty = T(LAY.torsoTop);
  rect(ctx, 11, ty, 14, 12, kit.armor2);
  bricks(ctx, 12, ty + 1, 12, 9, kit);
  rect(ctx, 10, ty, 16, 2, kit.armor1);       // pundak
  rect(ctx, 11, T(LAY.belt), 14, 2, kit.bootDark); // sabuk
  rect(ctx, 16, T(LAY.belt), 4, 2, kit.trim);
  px(ctx, 17, T(LAY.belt), '#fff2c0');

  // ---- LEHER & KEPALA ----
  rect(ctx, 16, T(LAY.neck) - 1, 4, 2, kit.skinDark);
  const hy = T(LAY.headTop);
  rect(ctx, 12, hy + 1, 12, 9, kit.hair);           // rambut belakang
  rect(ctx, 13, hy + 5, 10, 9, kit.skin);           // wajah
  rect(ctx, 13, hy + 5, 1, 9, kit.skinDark);
  rect(ctx, 22, hy + 5, 1, 9, kit.skinDark);
  rect(ctx, 14, hy + 5, 8, 1, kit.skinLit);
  rect(ctx, 12, hy, 12, 4, kit.hair);               // rambut atas
  rect(ctx, 12, hy, 12, 1, kit.hairLit);
  rect(ctx, 13, hy + 3, 2, 3, kit.hair);            // poni
  rect(ctx, 21, hy + 3, 2, 3, kit.hair);
  rect(ctx, 13, hy + 2, 1, 4, kit.skinDark);        // telinga
  rect(ctx, 22, hy + 2, 1, 4, kit.skinDark);
  rect(ctx, 12, hy + 4, 12, 2, kit.headband);       // iket kepala
  rect(ctx, 12, hy + 5, 12, 1, kit.headbandDark);
  if (type !== 'archer') {
    rect(ctx, 9, hy + 4, 3, 2, kit.headband);
    rect(ctx, 7, hy + 5, 3, 2, kit.headbandDark);
    rect(ctx, 6, hy + 7, 2, 3, kit.headband);
  } else {
    rect(ctx, 22, hy + 4, 3, 4, kit.headbandDark);
  }
  // wajah
  px(ctx, 16, hy + 8, '#1a1016'); px(ctx, 17, hy + 8, '#1a1016');
  px(ctx, 19, hy + 8, '#1a1016'); px(ctx, 20, hy + 8, '#1a1016');
  rect(ctx, 15, hy + 7, 3, 1, kit.hair);
  rect(ctx, 19, hy + 7, 3, 1, kit.hair);
  rect(ctx, 17, hy + 11, 2, 1, kit.skinDark);

  // ---- LENGAN ----
  const armL = p.armL ?? 8;
  const armR = p.armR ?? 8;
  const L = LAY;
  const hl = limb(ctx, L.lShoulderX, T(L.shoulderY), armL, L.armLen, L.armThick, kit.skinDark);
  const hr = limb(ctx, L.rShoulderX, T(L.shoulderY), armR, L.armLen, L.armThick, kit.skin);
  // gelang
  rect(ctx, hl.x - 1, hl.y - 1, 4, 3, kit.boot);
  rect(ctx, hr.x - 1, hr.y - 1, 4, 3, kit.boot);

  ctx.restore();

  return {
    lHandX: hl.x + sway, lHandY: hl.y + bob,
    rHandX: hr.x + sway, rHandY: hr.y + bob,
  };
}

function ry2(stride) {
  return LAY.legTop + (stride ? 1 : 0) + (stride < 0 ? 1 : 0) * 0;
}

// ---------- senjata & tameng ----------
/**
 * Tombak: `deg` = arah MATA tombak, 0 = tegak ke atas, 90 = mendatar ke kanan.
 * Gagang digambar dua arah dari tangan, lalu mata tombak berbentuk belah ketupat
 * dengan sorotan logam, kerah logam, dan lilitan pegangan.
 */
function drawSpear(ctx, x, y, deg, kit, big) {
  const a = (deg * Math.PI) / 180;
  const dx = Math.sin(a);
  const dy = -Math.cos(a);              // 0 derajat = ke atas
  const upLen = big ? 15 : 13;
  const downLen = big ? 9 : 7;

  // ---- gagang (kayu) ----
  const shaft = (from, to, col) => {
    for (let i = from; i <= to; i += 0.5) {
      const px2 = x + dx * i;
      const py2 = y + dy * i;
      rect(ctx, px2 - 1, py2, 2, 2, col);
    }
  };
  shaft(-downLen, upLen, kit.wood);
  // sisi terang gagang
  for (let i = -downLen; i <= upLen; i += 1) {
    px(ctx, x + dx * i - 1, y + dy * i, kit.trimDark);
  }
  // ---- lilitan pegangan ----
  for (let i = -1; i <= 2; i++) {
    rect(ctx, x + dx * i - 1, y + dy * i, 3, 1, i % 2 ? kit.trimDark : kit.trim);
  }
  // ---- ujung bawah: sepatu logam ----
  rect(ctx, x + dx * -downLen - 1, y + dy * -downLen, 2, 2, kit.steelDark);

  // ---- kerah logam di pangkal mata ----
  const nx = x + dx * upLen;
  const ny = y + dy * upLen;
  rect(ctx, nx - 1.5, ny - 1, 4, 2, kit.steelDark);
  rect(ctx, nx - 1, ny - 1, 2, 1, kit.trim);

  // ---- mata tombak: belah ketupat ----
  const bladeLen = big ? 9 : 7;
  for (let i = 0; i < bladeLen; i++) {
    const w = Math.max(1, Math.round((bladeLen - i) * 0.62));
    const bx = nx + dx * i;
    const by = ny + dy * i;
    // badan bilah
    rect(ctx, bx - w / 2, by, w, 1, kit.steel);
    // sisi gelap (kanan bawah bilah)
    if (w > 1) rect(ctx, bx + w / 2 - 1, by, 1, 1, kit.steelDark);
    // sorotan di sisi kiri atas
    if (i < bladeLen - 2) px(ctx, bx - w / 2, by, '#f2f6f8');
  }
  // ujung runcing
  px(ctx, nx + dx * bladeLen, ny + dy * bladeLen, kit.steel);
}

/** jaring lempar (penjaring) */
function drawNet(ctx, x, y, deg, kit) {
  limb(ctx, x, y, deg + 180, 4, 2, kit.wood);
  const a = (deg * Math.PI) / 180;
  const cx = x + Math.sin(a) * 6;
  const cy = y + Math.cos(a) * 6;
  for (let i = -4; i <= 4; i++) {
    rect(ctx, cx - 4, cy + i, 9, 1, i % 2 ? kit.wood : kit.steelDark);
    rect(ctx, cx + i, cy - 4, 1, 9, i % 2 ? kit.steelDark : kit.wood);
  }
  rect(ctx, cx - 1, cy - 1, 3, 3, kit.trim);
}

/** gada kayu bermata batu (Ki Sadeng) */
function drawClub(ctx, x, y, deg, kit) {
  limb(ctx, x, y, deg + 180, 5, 2, kit.wood);
  limb(ctx, x, y, deg, 8, 3, kit.wood);
  const a = (deg * Math.PI) / 180;
  const tx = x + Math.sin(a) * 11;
  const ty = y + Math.cos(a) * 11;
  rect(ctx, tx - 3, ty - 3, 7, 7, kit.steelDark);
  rect(ctx, tx - 2, ty - 2, 5, 5, kit.steel);
  rect(ctx, tx - 1, ty - 1, 3, 3, kit.trimDark);
  // duri
  rect(ctx, tx - 4, ty - 1, 1, 2, kit.trim);
  rect(ctx, tx + 4, ty - 1, 1, 2, kit.trim);
}

/** obor kayu menyala (pembakar) */
function drawTorch(ctx, x, y, deg, kit) {
  limb(ctx, x, y, deg + 180, 6, 2, kit.wood);
  limb(ctx, x, y, deg, 9, 2, kit.wood);
  const a = (deg * Math.PI) / 180;
  const tx = x + Math.sin(a) * 11;
  const ty = y + Math.cos(a) * 11;
  rect(ctx, tx - 2, ty - 1, 5, 3, kit.trimDark);
  rect(ctx, tx - 1, ty - 4, 3, 3, '#f2a13a');
  rect(ctx, tx, ty - 6, 2, 2, '#ffd979');
  rect(ctx, tx - 1, ty - 8, 1, 2, '#f7e6b0');
}

function drawBow(ctx, x, y, kit) {
  for (let i = -9; i <= 9; i++) {
    const off = Math.round(Math.pow(Math.abs(i) / 9, 2) * 5);
    rect(ctx, x + off, y + i, 2, 1, i % 4 === 0 ? kit.trimDark : kit.wood);
  }
  // tali busur
  ctx.fillStyle = '#e8e0cf';
  ctx.fillRect(x + 5, y - 9, 1, 19);
}


/** keris bergelombang (senjata Ranggalawe) */
function drawKeris(ctx, x, y, deg, kit) {
  const a = (deg * Math.PI) / 180;
  // gagang
  limb(ctx, x, y, deg + 180, 3, 2, kit.wood);
  // ganja (pelindung)
  rect(ctx, x - 2, y - 2, 5, 4, kit.trim);
  rect(ctx, x - 1, y - 1, 3, 1, kit.trimDark);
  // bilah bergelombang
  for (let i = 1; i <= 13; i++) {
    const t = i / 13;
    const wave = Math.sin(t * Math.PI * 2.3) * 2.4;
    const bx = x + Math.sin(a) * i + Math.cos(a) * wave;
    const by = y + Math.cos(a) * i - Math.sin(a) * wave;
    rect(ctx, bx - 1, by - 1, 3, 3, kit.steel);
    if (i % 3 === 0) rect(ctx, bx, by, 1, 1, kit.steelDark);
  }
  // ujung
  const ex = x + Math.sin(a) * 14, ey = y + Math.cos(a) * 14;
  rect(ctx, ex - 1, ey - 1, 2, 3, kit.steel);
}

function drawShield(ctx, x, y, kit, size = 13) {
  const r = size / 2;
  for (let i = 0; i < size; i++) {
    const dy = i - r + 0.5;
    const w = Math.round(2 * Math.sqrt(Math.max(0, r * r - dy * dy)));
    if (w <= 0) continue;
    const col = i < 3 || i > size - 4 ? kit.shield2 : kit.shield1;
    rect(ctx, x - w / 2, y + dy, w, 1, col);
  }
  // lingkar tengah
  const inner = Math.max(3, Math.round(r * 0.62));
  for (let i = 0; i < inner * 2; i++) {
    const dy = i - inner + 0.5;
    const w = Math.round(2 * Math.sqrt(Math.max(0, inner * inner - dy * dy)));
    if (w <= 0) continue;
    rect(ctx, x - w / 2, y + dy, w, 1, kit.shield2);
  }
  rect(ctx, x - 1, y - 2, 3, 4, kit.shieldBoss);
  // rim luar berkilau + paku
  px(ctx, x - r * 0.55, y - r * 0.55, '#f0e2c0');
  px(ctx, x + r * 0.5, y + r * 0.45, '#1a1014');
  // garis lukis melintang
  for (let i = -Math.round(r * 0.5); i <= Math.round(r * 0.5); i++) {
    if (Math.abs(i) === Math.round(r * 0.5)) continue;
    px(ctx, x + i, y + Math.round(r * 0.45), kit.trimDark);
  }
}


/**
 * Sprite penunggang kuda (kuda + penunggang). Kanvas 56x48 — lebih lebar
 * karena kuda memanjang horizontal. Skala penunggang dijaga konsisten
 * dengan sprite manusia 36x48 (kepala di y=2, pinggul di y=24).
 */
export const RIDER_W = 56, RIDER_H = 48;

export function paintRiderFrame(kit, poseName) {
  const c = document.createElement('canvas');
  c.width = RIDER_W; c.height = RIDER_H;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  const gallop = poseName === 'walkB' ? 1 : 0;
  const rearing = poseName === 'windup';
  const charging = poseName === 'swing';
  const followUp = poseName === 'follow';
  const bob = poseName === 'idle2' ? 1 : 0;

  const HB = kit.horseBody, HD = kit.horseDark, HM = kit.horseMane;
  const HL = '#71492b';        // punggunghighlight
  const LANCE = '#8a6134';     // warna tombak penunggang (lebih terang dari kuda)

  const bodyY = 28 - (rearing ? 2 : 0);   // y atas badan kuda
  const backY = bodyY + 9;                // y bawah badan (perut)

  // ---------------- KAKI KUDA ----------------
  const legs = gallop
    ? [[9, 4, 1], [14, -4, 1], [26, -4, 0], [31, 4, 0]]
    : [[9, -4, 1], [14, 4, 1], [26, 4, 0], [31, -4, 0]];
  legs.forEach(([x0, dx, rear]) => {
    const lift = rearing && !rear ? 7 : 0;
    const hipY = backY - 3;
    const kneeX = x0 + dx, kneeY = hipY + 6 - lift * 0.4;
    const hoofX = x0 + dx * 1.7, hoofY = 46 - lift;
    ctx.fillStyle = HD;
    for (let i = 0; i <= Math.abs(kneeX - x0); i++) {
      ctx.fillRect(Math.round(x0 + Math.sign(dx) * i), Math.round(hipY + i * 0.55), 4, 6);
    }
    ctx.fillStyle = HB;
    const steps = Math.max(1, Math.round(Math.abs(hoofX - kneeX)));
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      ctx.fillRect(Math.round(kneeX + (hoofX - kneeX) * t), Math.round(kneeY + (hoofY - kneeY) * t), 3, 5);
    }
    ctx.fillStyle = '#1b1208';
    ctx.fillRect(Math.round(hoofX) - 1, hoofY, 5, 2);
  });

  // ---------------- BADAN KUDA ----------------
  rect(ctx, 4, bodyY, 32, 9, HB);
  rect(ctx, 6, bodyY, 28, 2, HL);
  rect(ctx, 5, backY - 2, 30, 2, HD);
  rect(ctx, 3, bodyY + 1, 4, 7, HD);
  rect(ctx, 28, bodyY - 1, 8, 10, HB);
  rect(ctx, 28, bodyY - 1, 8, 2, HL);

  // ---------------- EKOR ----------------
  rect(ctx, 0, bodyY + 1, 4, 9 - (gallop ? 3 : 0), HM);
  rect(ctx, -1, bodyY + 7, 3, 4, HM);

  // ---------------- LEHER + KEPALA ----------------
  const neckBaseX = 31, neckBaseY = bodyY + 4;
  for (let i = 0; i < 8; i++) {
    const t = i / 8;
    rect(ctx, neckBaseX + Math.round(t * 6), neckBaseY - Math.round(t * 9), 5, 6, HB);
  }
  // mane: ridge tipis di punggung leher
  for (let i = 0; i < 8; i++) {
    const t = i / 8;
    rect(ctx, neckBaseX + Math.round(t * 6), neckBaseY - Math.round(t * 9) - 1, 4, 2, HM);
  }
  // kepala
  const headX = neckBaseX + 4, headY = neckBaseY - 14;
  rect(ctx, headX, headY, 9, 9, HB);
  rect(ctx, headX + 6, headY + 4, 7, 6, HB);          // moncong
  rect(ctx, headX + 12, headY + 6, 2, 2, '#241608');  // hidung
  rect(ctx, headX + 1, headY - 4, 2, 4, HB);          // telinga
  rect(ctx, headX + 5, headY - 4, 2, 4, HB);
  rect(ctx, headX + 1, headY + 2, 2, 2, '#f0e6d0');    // mata
  rect(ctx, headX + 1, headY + 2, 1, 1, '#1a1008');
  rect(ctx, headX, headY + 8, 13, 1, kit.wood);       // kekang
  rect(ctx, neckBaseX + 3, bodyY + 6, 7, 1, kit.wood);

  // ---------------- PELANA ----------------
  rect(ctx, 15, bodyY - 2, 14, 4, kit.cloth);
  rect(ctx, 15, bodyY + 2, 14, 1, kit.clothDark);
  rect(ctx, 20, bodyY - 3, 4, 2, kit.trim);

  // ---------------- PENUNGGANG ----------------
  const hipY = bodyY + 1 + bob - (rearing ? 2 : 0);
  const headTop = bodyY - 15 + bob - (rearing ? 1 : 0);   // kepala sedikit di atas kepala kuda

  // tungkai di sisi kuda
  rect(ctx, 15, hipY + 8, 4, 10, kit.clothDark);
  rect(ctx, 25, hipY + 8, 4, 10, kit.clothDark);
  rect(ctx, 15, hipY + 17, 5, 2, kit.boot);
  rect(ctx, 25, hipY + 17, 5, 2, kit.boot);
  // badan
  rect(ctx, 15, headTop + 6, 14, 14, kit.armor2);
  rect(ctx, 16, headTop + 7, 12, 9, kit.armor1);
  rect(ctx, 14, headTop + 6, 16, 2, kit.armor1);
  rect(ctx, 17, hipY - 4, 10, 2, kit.sash);
  rect(ctx, 17, hipY - 4, 3, 2, kit.trim);
  // leher
  rect(ctx, 20, headTop + 7, 5, 3, kit.skinDark);
  // lengan
  const armA = charging ? 18 : rearing ? 142 : 30;
  limb(ctx, 27, hipY - 8, armA, 8, 3, kit.skin);
  limb(ctx, 16, hipY - 8, 58, 8, 3, kit.skinDark);
  // kepala
  rect(ctx, 18, headTop, 9, 9, kit.skin);
  rect(ctx, 19, headTop + 1, 7, 1, kit.skinLit);
  rect(ctx, 18, headTop - 2, 9, 3, kit.hair);
  rect(ctx, 17, headTop + 3, 11, 2, kit.headband);
  rect(ctx, 17, headTop + 4, 11, 1, kit.headbandDark);
  rect(ctx, 13, headTop + 4, 5, 2, kit.headband);
  rect(ctx, 11, headTop + 5, 3, 2, kit.headbandDark);
  rect(ctx, 20, headTop + 6, 1, 1, '#1a1016');
  rect(ctx, 24, headTop + 6, 1, 1, '#1a1016');
  rect(ctx, 21, headTop + 8, 3, 1, kit.skinDark);

  // ---------------- TOMBAK PANJANG ----------------
  if (poseName !== 'hit') {
    const hx = 28, hy = hipY - 10;
    let tipX, tipY;
    if (charging) { tipX = 54; tipY = 20; }
    else if (followUp) { tipX = 42; tipY = 34; }
    else { tipX = 54; tipY = 1; }
    const len = Math.hypot(tipX - hx, tipY - hy);
    const steps = Math.max(2, Math.round(len));
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      rect(ctx, hx + (tipX - hx) * t, hy + (tipY - hy) * t, 1, 1, LANCE);
    }
    rect(ctx, tipX - 1, tipY - 3, 3, 4, kit.steel);
    rect(ctx, tipX, tipY - 4, 1, 2, kit.steelDark);
  }

  addOutline(ctx, RIDER_W, RIDER_H);
  return c;
}

// ---------- outline otomatis ----------

/**
 * Shading volume: pixel di kiri-atas dicerahkan, kanan-bawah digelapkan,
 * plus rim light tipis di sisi terang. Hasilnya sprite tidak lagi terlihat
 * seperti stiker datar, tanpa menambah satu pun aset.
 */

// =====================================================================
//  DETAIL PASS — lapisan detail di atas tubuh dasar.
//  Semua koordinat di grid 36x48 yang sama, jadi tetap pixel-perfect.
//  Menambah: wajah (alis, mata, hidung, mulut), jahitan & paku zirah,
//  lipatan kain, ikat pinggang, dan aksesori khas per tipe.
// =====================================================================
function detailPass(ctx, kit, type, p) {
  const bob = p.bob || 0;
  const sway = p.sway || 0;
  const hy = LAY.headTop + bob;
  const ty = LAY.torsoTop + bob;
  const sy = LAY.sarongTop + bob;
  const ly = LAY.legTop + bob;

  ctx.save();
  ctx.translate(sway, 0);

  // ---------------- WAJAH ----------------
  // mata: putih + pupil + kilau
  rect(ctx, 15, hy + 8, 2, 1, '#efe3d2');
  px(ctx, 16, hy + 8, '#180f16');
  rect(ctx, 19, hy + 8, 2, 1, '#efe3d2');
  px(ctx, 20, hy + 8, '#180f16');
  px(ctx, 15, hy + 8, kit.skinDark);
  px(ctx, 21, hy + 8, kit.skinDark);
  // alis
  rect(ctx, 15, hy + 7, 2, 1, kit.hair);
  rect(ctx, 19, hy + 7, 2, 1, kit.hair);
  // hidung & mulut
  px(ctx, 17, hy + 9, kit.skinDark);
  px(ctx, 18, hy + 9, kit.skinLit);
  rect(ctx, 17, hy + 11, 2, 1, '#8d4a3c');
  // dagu
  rect(ctx, 16, hy + 12, 4, 1, kit.skinDark);
  // kilau rambut
  px(ctx, 13, hy + 1, kit.hairLit);
  px(ctx, 18, hy + 1, kit.hairLit);
  px(ctx, 21, hy + 2, kit.hairLit);
  // simpul iket kepala
  if (type !== 'archer') {
    rect(ctx, 10, hy + 4, 2, 2, kit.headband);
    px(ctx, 10, hy + 5, kit.headbandDark);
  } else {
    rect(ctx, 23, hy + 4, 1, 3, kit.headbandDark);   // ikat di sisi lain
  }

  // ---------------- TORSO ----------------
  // kerah
  rect(ctx, 15, ty, 6, 1, kit.trim);
  px(ctx, 15, ty, kit.trimDark); px(ctx, 20, ty, kit.trimDark);
  // pundak berlapis
  rect(ctx, 10, ty, 5, 3, kit.armor1);
  rect(ctx, 10, ty + 2, 5, 1, kit.bootDark);
  rect(ctx, 21, ty, 5, 3, kit.armor1);
  rect(ctx, 21, ty + 2, 5, 1, kit.bootDark);
  // paku zirah
  px(ctx, 12, ty + 1, kit.steel);
  px(ctx, 23, ty + 1, kit.steel);
  px(ctx, 12, ty + 5, kit.steelDark);
  px(ctx, 23, ty + 5, kit.steelDark);
  // tali dada menyilang
  rect(ctx, 14, ty + 3, 1, 7, kit.clothDark);
  rect(ctx, 19, ty + 3, 1, 7, kit.bootDark);
  // gesper sabuk
  rect(ctx, 17, LAY.belt + bob, 2, 2, kit.trim);
  px(ctx, 18, LAY.belt + bob + 1, kit.trimDark);

  // ---------------- KAin & KAKI ----------------
  // lipatan sarung
  rect(ctx, 15, sy + 1, 1, 7, kit.clothDark);
  rect(ctx, 21, sy + 1, 1, 7, kit.clothDark);
  rect(ctx, 13, sy + 6, 3, 1, kit.clothDark);
  // simpul kain di pinggang kiri
  rect(ctx, 11, sy, 3, 3, kit.sash || kit.trim);
  px(ctx, 11, sy + 2, kit.trimDark);
  rect(ctx, 10, sy + 3, 1, 3, kit.sash || kit.trim);
  // ---------------- KAKI: lipatan kain, pelindung betis, tali sandal ----------------
  const sl = Math.round(p.stride || 0);
  // kain di atas lutut (kedua kaki)
  rect(ctx, 14 + sl, ly + 3, 4, 2, kit.clothDark);
  rect(ctx, 19 - sl, ly + 3, 4, 2, kit.clothDark);
  rect(ctx, 14 + sl, ly + 4, 4, 1, kit.trimDark);
  rect(ctx, 19 - sl, ly + 4, 4, 1, kit.trimDark);
  // pelindung betis
  rect(ctx, 14 + sl, ly + 6, 4, 3, kit.armor2);
  rect(ctx, 19 - sl, ly + 6, 4, 3, kit.armor2);
  px(ctx, 17 + sl, ly + 7, kit.steelDark);
  px(ctx, 22 - sl, ly + 7, kit.steelDark);
  // tali sandal + ujung
  rect(ctx, 13 + sl, ly + 10, 5, 1, kit.trimDark);
  rect(ctx, 18 - sl, ly + 10, 5, 1, kit.trimDark);
  rect(ctx, 13 + sl, ly + 11, 5, 1, kit.bootDark);
  rect(ctx, 18 - sl, ly + 11, 5, 1, kit.bootDark);

  // ---------------- AKSESORI PER TIPE ----------------
  if (type === 'archer' || type === 'sundaPanah' || type === 'panahKota') {
    // tabung panah di punggung + bulu panah
    rect(ctx, 24, ty + 1, 3, 9, kit.wood);
    rect(ctx, 24, ty + 1, 1, 9, kit.trimDark);
    px(ctx, 25, ty, '#e8e0cf'); px(ctx, 27, ty, '#e8e0cf'); px(ctx, 26, ty - 1, '#e8e0cf');
  }
  if (type === 'yuan' || type === 'yuanboss') {
    // baris lamela zirah
    for (let y = ty + 3; y < ty + 11; y += 3) rect(ctx, 12, y, 12, 1, kit.armor1);
    // jumbai helm
    rect(ctx, 17, hy - 1, 2, 2, kit.trim);
  }
  if (type === 'boss' || type === 'terakhir' || type === 'komandan' || type === 'tandang') {
    // pundak bertanduk + tepi jubah emas
    rect(ctx, 8, ty - 1, 2, 3, kit.steel);
    rect(ctx, 26, ty - 1, 2, 3, kit.steel);
    rect(ctx, 11, ty + 1, 1, 18, kit.trimDark);
    rect(ctx, 24, ty + 1, 1, 18, kit.trimDark);
  }
  if (type === 'ksadeng') {
    // kalung tulang
    rect(ctx, 14, ty + 1, 8, 1, '#cfc2a0');
    px(ctx, 16, ty + 2, '#efe6cd'); px(ctx, 19, ty + 2, '#efe6cd');
  }
  if (type === 'penjaring') {
    // gulungan tali di pinggang
    rect(ctx, 12, sy - 1, 4, 2, kit.wood);
    px(ctx, 13, sy, kit.trimDark);
  }
  if (type === 'pembakar') {
    // jelaga di wajah & tangan
    px(ctx, 14, hy + 9, '#3a2a22');
    rect(ctx, 15, hy + 12, 1, 1, '#4a352a');
  }
  if (type === 'player') {
    // penanda pangkat: tiga titik emas di dada + tepi kain
    px(ctx, 16, ty + 5, kit.trim);
    px(ctx, 17, ty + 6, kit.trim);
    px(ctx, 18, ty + 5, kit.trim);
    rect(ctx, 13, sy + 9, 11, 1, kit.trimDark);
  }

  ctx.restore();
}

function addShading(ctx, w = GW, h = GH) {
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  const solid = (x, y) => (x < 0 || y < 0 || x >= w || y >= h ? false : d[(y * w + x) * 4 + 3] > 40);
  const mix = (i, r, g, b, k) => {
    d[i] = Math.max(0, Math.min(255, d[i] + (r - d[i]) * k));
    d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + (g - d[i + 1]) * k));
    d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + (b - d[i + 2]) * k));
  };
  const out = [];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (!solid(x, y)) continue;
      const i = (y * w + x) * 4;
      const up = solid(x, y - 1);
      const left = solid(x - 1, y);
      const down = solid(x, y + 1);
      const right = solid(x + 1, y);
      // sisi atas & kiri: cahaya dari kiri-atas
      if (!up || !left) mix(i, 255, 234, 198, 0.11);
      // sisi bawah & kanan: bayangan
      if (!down || !right) mix(i, 20, 13, 11, 0.20);
      // rim: tepi paling atas sedikit lebih terang (metalik)
      if (!up && (left || right)) mix(i, 255, 246, 226, 0.10);
      out.push(i);
    }
  }
  // gradien vertikal halus: bagian bawah tubuh sedikit lebih gelap
  for (let y = Math.floor(h * 0.55); y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      if (d[i + 3] <= 40) continue;
      const k = (y - h * 0.55) / (h * 0.45) * 0.08;
      mix(i, 20, 14, 12, k);
    }
  }
  ctx.putImageData(img, 0, 0);
}

function addOutline(ctx, w = GW, h = GH) {
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  const solid = (x, y) => (x < 0 || y < 0 || x >= w || y >= h ? false : d[(y * w + x) * 4 + 3] > 40);
  const out = [];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (solid(x, y)) continue;
      if (solid(x - 1, y) || solid(x + 1, y) || solid(x, y - 1) || solid(x, y + 1)) out.push([x, y]);
    }
  }
  ctx.fillStyle = OUT;
  for (const [x, y] of out) ctx.fillRect(x, y, 1, 1);
}

// ---------- pose ----------
// armL/armR: 0 = lengan lurus ke bawah, 90 = mendatar, 160 = terangkat ke atas.
// spear: arah mata tombak, 0 = tegak ke atas.
const POSES = {
  idle:   { armL: 12, armR: 14, stride: 0,  bob: 0, sway: 0, lean: 0, spear: -6 },
  idle2:  { armL: 14, armR: 16, stride: 0,  bob: 1, sway: 0, lean: 0, spear: -6 },
  walkA:  { armL: 26, armR: -4, stride: 2,  bob: 0, sway: 0, lean: 1, spear: -10 },
  walkB:  { armL: -4, armR: 28, stride: -2, bob: 0, sway: 0, lean: 1, spear: -2 },
  windup: { armL: 26, armR: 138, stride: -1, bob: 0, sway: -1, lean: -1, spear: 26 },
  swing:  { armL: 40, armR: 46, stride: 2,  bob: 1, sway: 1, lean: 2, spear: 104 },
  follow: { armL: 24, armR: 20, stride: 1,  bob: 0, sway: 1, lean: 1, spear: 62 },
  block:  { armL: 74, armR: 24, stride: -1, bob: 0, sway: -1, lean: -1, spear: 4 },
  hit:    { armL: 44, armR: 34, stride: -2, bob: 1, sway: -2, lean: -2, spear: -18 },
  shoot:  { armL: 96, armR: 96, stride: 0,  bob: 0, sway: 0, lean: 0, spear: 0 },
};

// ---------- render satu frame ----------
export function paintFrame(kit, type, poseName) {
  const c = document.createElement('canvas');
  c.width = GW; c.height = GH;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  const p = { ...(POSES[poseName] || POSES.idle) };
  const bob = p.bob || 0;

  const hands = drawBody(ctx, kit, type, p);

  // helm baja Yuan
  if (type === 'yuan' || type === 'yuanboss') {
    rect(ctx, 11, 1 + bob, 14, 4, kit.armor1);
    rect(ctx, 11, 1 + bob, 14, 1, kit.steel);
    rect(ctx, 12, 5 + bob, 12, 2, kit.armor2);
    rect(ctx, 17, 0 + bob, 2, 2, kit.trim);            // puncak helm
    rect(ctx, 10, 6 + bob, 2, 3, kit.armor2);          // penutup telinga kiri
    rect(ctx, 24, 6 + bob, 2, 3, kit.armor2);
  }

  // jambul emas Ranggalawe
  if (type === 'ranggalawe') {
    rect(ctx, 16, bob, 4, 3, kit.trim);
    rect(ctx, 15, bob + 2, 6, 1, kit.trimDark);
  }

  // helm tanduk (boss)
  if (type === 'boss' || type === 'yuanboss') {
    rect(ctx, 12, 2 + bob, 12, 3, kit.trim);
    rect(ctx, 12, 4 + bob, 12, 1, kit.trimDark);
    rect(ctx, 10, 1 + bob, 2, 4, '#e8dcc0');
    rect(ctx, 24, 1 + bob, 2, 4, '#e8dcc0');
    rect(ctx, 9, bob, 2, 3, '#f2e8cf');
    rect(ctx, 25, bob, 2, 3, '#f2e8cf');
  }

  // Ki Sadeng: ikat kepala lebar + gada di punggung
  if (type === 'ksadeng') {
    rect(ctx, 11, 1 + bob, 14, 3, kit.cloth);
    rect(ctx, 11, 3 + bob, 14, 1, kit.trim);
    rect(ctx, 17, 0 + bob, 2, 1, kit.trim);
  }
  // penjaring: gulungan jaring di pinggang
  if (type === 'penjaring') {
    rect(ctx, 9, 12 + bob, 4, 3, kit.wood);
    rect(ctx, 9, 13 + bob, 4, 1, kit.steelDark);
    rect(ctx, 8, 14 + bob, 5, 1, '#8a7a52');
  }

  // penanda Dharmaputra: ikat kepala hitam + selempang emas
  if (type === 'dharmaputra') {
    rect(ctx, 12, 2 + bob, 12, 2, kit.headband);
    rect(ctx, 18, 3 + bob, 2, 1, kit.trim);
  }
  // pembakar: kain penutup mulut + obor
  if (type === 'pembakar') {
    rect(ctx, 13, 9 + bob, 10, 3, kit.clothDark);
    rect(ctx, 15, 10 + bob, 6, 1, kit.headbandDark);
  }
  // Ra Kuti: mahkota kecil emas
  if (type === 'kuti') {
    rect(ctx, 13, 1 + bob, 10, 2, kit.trim);
    rect(ctx, 15, 0 + bob, 2, 1, kit.trim);
    rect(ctx, 19, 0 + bob, 2, 1, kit.trim);
  }

  // udeng emas Nambi
  if (type === 'nambi') {
    rect(ctx, 12, 1 + bob, 12, 2, kit.trim);
    rect(ctx, 12, 3 + bob, 12, 1, kit.trimDark);
    rect(ctx, 16, 0 + bob, 4, 1, kit.trim);
  }

  // tameng di tangan kiri
  if (type === 'lamajang' || type === 'pengawal') {
    // perisai tinggi menutup badan: harus dipukul dari samping atau ditembus serangan berat
    drawShield(ctx, hands.lHandX + 1, hands.lHandY - 6, kit, 17);
    rect(ctx, hands.lHandX + 6, hands.lHandY - 12, 3, 12, kit.shield2);
    rect(ctx, hands.lHandX + 7, hands.lHandY - 8, 1, 4, kit.shieldBoss);
  } else if (type !== 'archer' && type !== 'sundaPanah' && type !== 'panahKota') {
    const size = type === 'boss' ? 13 : 13;
    if (p.shieldUp || poseName === 'block') {
      drawShield(ctx, hands.lHandX + 3, hands.lHandY - 4, kit, size + 1);
    } else {
      drawShield(ctx, hands.lHandX - 3, hands.lHandY - 4, kit, size);
    }
  }

  // senjata di tangan kanan
  if (type === 'archer' || type === 'sundaPanah' || type === 'panahKota') {
    drawBow(ctx, hands.rHandX + 2, hands.rHandY, kit);
  } else if (type === 'penjaring') {
    drawNet(ctx, hands.rHandX, hands.rHandY, p.spear ?? 0, kit);
  } else if (type === 'ksadeng') {
    drawClub(ctx, hands.rHandX, hands.rHandY, p.spear ?? 0, kit);
  } else if (type === 'pembakar') {
    drawTorch(ctx, hands.rHandX, hands.rHandY, p.spear ?? 0, kit);
  } else if (type === 'ranggalawe' || type === 'nambi' || type === 'kuti') {
    drawKeris(ctx, hands.rHandX, hands.rHandY, p.spear ?? 0, kit);
  } else {
    drawSpear(ctx, hands.rHandX, hands.rHandY, p.spear ?? 0, kit, type === 'boss');
  }
  // genggaman: dua piksel kulit di atas gagang supaya tangan terbaca
  rect(ctx, hands.rHandX - 1, hands.rHandY - 1, 3, 2, kit.skin);
  px(ctx, hands.rHandX - 1, hands.rHandY, kit.skinDark);

  detailPass(ctx, kit, type, p);
  addShading(ctx);
  addOutline(ctx);
  return c;
}

// ---------- tekstur ----------
let THREE_Texture = null;
export function bindThree(THREE) {
  THREE_Texture = (canvas) => {
    const t = new THREE.CanvasTexture(canvas);
    t.magFilter = THREE.NearestFilter;
    t.minFilter = THREE.NearestFilter;
    t.generateMipmaps = false;
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
}

const texCache = new Map();

function toTexture(canvas, scale = 6) {
  const big = document.createElement('canvas');
  big.width = canvas.width * scale; big.height = canvas.height * scale;
  const bctx = big.getContext('2d');
  bctx.imageSmoothingEnabled = false;
  bctx.drawImage(canvas, 0, 0, big.width, big.height);
  return THREE_Texture(big);
}

export function frameTexture(type, poseName) {
  const key = `${type}:${poseName}`;
  if (texCache.has(key)) return texCache.get(key);
  const canvas = (type === 'horse')
    ? paintRiderFrame(KITS.horseman, poseName)
    : paintFrame(KITS[type], type, poseName);
  const tex = toTexture(canvas, 6);
  texCache.set(key, tex);
  return tex;
}

export const SPRITE_ASPECT = GW / GH;
export const FRAME_LIST = Object.keys(POSES);
