// src/build.js — adegan NON-TEMPUR + MINI-GAME: MEMBANGUN TROWULAN (1334–1350)
// Babak VI · bagian 2. Setelah Sadeng, untuk pertama kalinya tidak ada perang yang harus
// dimenangkan: ada kota yang harus dibangun. Peta petak 8×6, lima tahun, kas terbatas.
// Setiap tahun ada kejadian (kemarau, banjir, razia, wabah, utusan, panen, perayaan);
// bangunan yang tepat menahannya. Hasil akhir = KEMAKMURAN kota → bonus nyata untuk
// sisa permainan (pulih darah, prajurit sekutu di perang terakhir, darah maksimum).
//
// Bagian logika (createCity/place/endYear/scoreCity) murni & deterministik — diuji di
// test/unit/build.test.mjs. Bagian UI (class Build) mengikuti pola Karta/Court: open() →
// Promise yang diselesaikan confirm(), dan bisa dibatalkan Game.abortRun() lewat {aborted}.

export const W = 8;
export const H = 6;
export const YEARS = 5;
export const START_KAS = 8;

export const BUILDINGS = [
  {
    id: 'pasar', cost: 3, name: 'PASAR', nameEn: 'MARKET', sub: 'dagang & pajak', subEn: 'trade & tolls', need: 'tanah',
    desc: 'Pedagang datang, kas bertambah. Pasar di samping pedudan hidup lebih ramai.',
    descEn: 'Traders come, the treasury grows. A market beside housing grows busier.',
    perYear: '+2 kas · +1 kemakmuran bila bersebelahan pedudan', perYearEn: '+2 coin · +1 prosperity beside housing',
  },
  {
    id: 'pedudan', cost: 2, name: 'PEDUDAN', nameEn: 'HOUSING', sub: 'rumah-rumah', subEn: 'homes', need: 'tanah',
    desc: 'Orang tinggal di sini. Rumah di samping pasar tidak perlu kehabisan beras.',
    descEn: 'People live here. A house beside the market never runs out of rice.',
    perYear: '+1 kemakmuran · +1 kas bila bersebelahan pasar', perYearEn: '+1 prosperity · +1 coin beside a market',
  },
  {
    id: 'bendung', cost: 3, name: 'BENDUNG', nameEn: 'WEIR', sub: 'hanya di sungai', subEn: 'river only', need: 'sungai',
    desc: 'Menahan air Brantas. Mengairi semua sawah di sekelilingnya; sawah kering tidak menghasilkan apa-apa.',
    descEn: 'Holds the Brantas. Irrigates every field around it; a dry field yields nothing.',
    perYear: 'tiap sawah terairi: +2 kas · +1 kemakmuran', perYearEn: 'each irrigated field: +2 coin · +1 prosperity',
  },
  {
    id: 'benteng', cost: 4, name: 'BENTENG', nameEn: 'RAMPART', sub: 'tembok & pos jaga', subEn: 'walls & watchposts', need: 'tanah',
    desc: 'Tidak membunuh siapa pun. Menahan razia — dan seratus empat puluh empat tahun kemudian, tiap benteng masih menyisakan satu prajurit yang berdiri di gerbang.',
    descEn: 'Kills no one. Stops raids — and a hundred and forty-four years later, every rampart still leaves one soldier standing at the gate.',
    perYear: '+1 kemakmuran · +1 PRAJURIT SEKUTU di perang terakhir', perYearEn: '+1 prosperity · +1 ALLIED SOLDIER in the final war',
  },
  {
    id: 'candi', cost: 5, name: 'CANDI', nameEn: 'TEMPLE', sub: 'penataran', subEn: 'shrine', need: 'tanah',
    desc: 'Tempat orang berkumpul dan mengingat. Utusan asing menilai sebuah kota dari candinya.',
    descEn: 'Where people gather and remember. Foreign envoys judge a city by its temple.',
    perYear: '+2 kemakmuran · +1 bila bersebelahan pedudan', perYearEn: '+2 prosperity · +1 beside housing',
  },
];
const B = Object.fromEntries(BUILDINGS.map((b) => [b.id, b]));

/** kejadian tahunan. `prot` = bangunan yang menahan akibatnya. */
export const EVENTS = [
  {
    id: 'panen', prot: null,
    name: 'PANEN RAYA', nameEn: 'BUMPER HARVEST',
    text: 'Sawah yang terairi memberi lebih dari biasanya. Lumbung penuh sampai tahun depan.',
    textEn: 'The irrigated fields give more than usual. The granaries are full until next year.',
    apply: (c) => { const n = c.irrigated; return { dkas: n, dmakmur: Math.floor(n / 2), note: n ? null : 'Tanpa sawah terairi, panen raya hanyalah panen biasa.' }; },
  },
  {
    id: 'kemarau', prot: 'bendung',
    name: 'KEMARAU PANJANG', nameEn: 'LONG DROUGHT',
    text: 'Hujan tidak turun empat bulan. Sawah yang tidak terairi retak dan kosong.',
    textEn: 'No rain for four months. Fields without water crack and stand empty.',
    textProt: 'Bendungmu menahan air. Sawah tetap basah ketika langit tidak memberi apa-apa.',
    textProtEn: 'Your weir holds the water. The fields stay wet while the sky gives nothing.',
    apply: (c) => {
      const dry = c.tiles.filter((t) => t.terr === 'sawah' && !c.irrigatedAt(t.x, t.y)).length;
      return { dkas: -Math.ceil(dry / 2), dmakmur: dry ? -1 : 0, note: dry ? `${dry} sawah kering.` : null };
    },
  },
  {
    id: 'banjir', prot: 'bendung',
    name: 'BANJIR', nameEn: 'FLOOD',
    text: 'Brantas meluap di utara. Lumbung dan pasar yang rendah hanyut.',
    textEn: 'The Brantas overflows in the north. Low granaries and markets are washed away.',
    textProt: 'Bendung membelah air ke kanal. Banjir berhenti di luar tembok.',
    textProtEn: 'The weir splits the water into the canals. The flood stops outside the walls.',
    apply: () => ({ dkas: -3, dmakmur: 0, note: null }),
  },
  {
    id: 'razia', prot: 'benteng',
    name: 'RAZIA PERAMPAK', nameEn: 'RAIDERS',
    text: 'Perampak dari laut masuk lewat jalan timur dan membawa apa yang bisa dibawa.',
    textEn: 'Raiders from the sea come up the east road and take what can be carried.',
    textProt: 'Mereka melihat benteng dan menoleh ke desa lain.',
    textProtEn: 'They see the rampart and turn for another village.',
    apply: () => ({ dkas: -3, dmakmur: -1, note: null }),
  },
  {
    id: 'wabah', prot: 'pasar',
    name: 'WABAH', nameEn: 'PLAGUE',
    text: 'Demam datang bersama kafilah. Satu kampung mengunci pintunya.',
    textEn: 'Fever arrives with the caravan. One hamlet shuts its doors.',
    textProt: 'Obat dan garam masuk lewat pasar. Yang sakit dirawat; yang lain tetap bekerja.',
    textProtEn: 'Medicine and salt come through the market. The sick are tended; the rest keep working.',
    apply: () => ({ dkas: -1, dmakmur: -2, note: null }),
  },
  {
    id: 'utusan', prot: 'candi',
    name: 'UTUSAN DARI CHAMPA', nameEn: 'ENVOYS FROM CHAMPA',
    text: 'Utusan Champa datang membawa sutra, dan pulang tanpa menemukan apa pun untuk ditulis.',
    textEn: 'Envoys from Champa arrive with silk, and leave without finding anything worth writing down.',
    textProt: 'Mereka berdiri lama di depan candi. Tahun depan, kapal Champa singgah lagi.',
    textProtEn: 'They stand a long while before the temple. Next year, Champa ships call again.',
    apply: (c) => ({ dkas: c.count('pasar') ? 3 : 0, dmakmur: c.count('candi') ? 2 : -1, note: null }),
  },
  {
    id: 'perayaan', prot: null,
    name: 'HARI BESAR', nameEn: 'GREAT FESTIVAL',
    text: 'Seluruh kota berdiri di jalan. Untuk satu hari tidak ada yang menghitung apa pun.',
    textEn: 'The whole city stands in the road. For one day nobody counts anything.',
    apply: (c) => {
      const n = c.count('candi');
      return { dkas: 0, dmakmur: 1 + n, note: n ? null : 'Tanpa candi, upacara diadakan di bawah pohon.' };
    },
  },
];

export const TIERS = [
  { min: 30, name: 'TROWULAN MAKMUR', nameEn: 'PROSPEROUS TROWULAN', heal: 14, allies: 2, hp: 24,
    text: 'Seratus tahun kemudian orang masih menyebut kota ini dengan nama yang sama.',
    textEn: 'A hundred years later people still call this city by the same name.' },
  { min: 20, name: 'KOTA YANG HIDUP', nameEn: 'A LIVING CITY', heal: 10, allies: 1, hp: 16,
    text: 'Cukup orang tinggal di dalamnya untuk membuat jalan terdengar ramai.',
    textEn: 'Enough people live inside it that the roads sound busy.' },
  { min: 10, name: 'KOTA YANG BERTAHAN', nameEn: 'A CITY THAT ENDURES', heal: 6, allies: 0, hp: 8,
    text: 'Bukan kota yang dikenang. Tetapi orang-orangnya pulang ke sini setiap malam.',
    textEn: 'Not a city anyone remembers. But its people come home to it every night.' },
  { min: -999, name: 'KOTA YANG LETA', nameEn: 'A WEARY CITY', heal: 3, allies: 0, hp: 0,
    text: 'Kau menutup buku catatan tanpa bangga. Tidak apa-apa: kota ini masih berdiri.',
    textEn: 'You close the ledger without pride. It is fine: the city still stands.' },
];

// ---------------------------------------------------------------------------------------------
// LOGIKA MURNI
// ---------------------------------------------------------------------------------------------

function lcg(seed) {
  let s = (seed >>> 0) || 1;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

/** peta 8×6: sungai berkelok dari utara ke selatan, sawah di tepinya, hutan di pojok. Deterministik. */
export function genTerrain(seed = 1334) {
  const r = lcg(seed);
  const tiles = [];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) tiles.push({ x, y, terr: 'tanah', b: null });
  const at = (x, y) => (x >= 0 && x < W && y >= 0 && y < H) ? tiles[y * W + x] : null;

  // sungai
  let rx = 1 + Math.floor(r() * 2);
  for (let y = 0; y < H; y++) {
    at(rx, y).terr = 'sungai';
    if (r() < 0.55) rx = Math.max(1, Math.min(W - 3, rx + (r() < 0.5 ? 1 : 0)));
    if (y > 0 && at(rx, y - 1).terr !== 'sungai' && r() < 0.6) at(rx, y - 1).terr = 'sungai';
  }
  // sawah: tanah di sebelah sungai
  for (const t of tiles) {
    if (t.terr !== 'tanah') continue;
    const nearRiver = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => at(t.x + dx, t.y + dy)?.terr === 'sungai');
    if (nearRiver && r() < 0.72) t.terr = 'sawah';
  }
  // hutan: gumpalan di tepi peta
  for (let k = 0; k < 6; k++) {
    const cx = r() < 0.5 ? 0 : W - 1;
    const cy = Math.floor(r() * H);
    for (let dy = -1; dy <= 1; dy++) for (let dx = 0; dx <= 1; dx++) {
      const t = at(cx === 0 ? dx : W - 1 - dx, cy + dy);
      if (t && t.terr === 'tanah' && r() < 0.75) t.terr = 'hutan';
    }
  }
  // jaminan: minimal 4 sungai, 4 sawah, 10 tanah kosong (kalau tidak, ubah yang paling atas-kiri)
  const ensure = (terr, min) => {
    let n = tiles.filter((t) => t.terr === terr).length;
    for (const t of tiles) { if (n >= min) break; if (t.terr === 'tanah' && terr !== 'tanah') { t.terr = terr; n++; } }
  };
  ensure('sungai', 4);
  ensure('sawah', 4);
  if (tiles.filter((t) => t.terr === 'tanah').length < 10) {
    for (const t of tiles) { if (tiles.filter((q) => q.terr === 'tanah').length >= 10) break; if (t.terr === 'hutan') t.terr = 'tanah'; }
  }
  return tiles;
}

export function createCity(seed = 1334) {
  const r = lcg(seed * 7 + 3);
  const order = EVENTS.slice();
  for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  const c = {
    w: W, h: H, year: 1, kas: START_KAS, makmur: 0, tiles: genTerrain(seed),
    events: order.slice(0, YEARS), log: [], irrigated: 0,
    at(x, y) { return (x >= 0 && x < W && y >= 0 && y < H) ? this.tiles[y * W + x] : null; },
    neighbors(x, y) {
      const out = [];
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        if (!dx && !dy) continue;
        const t = this.at(x + dx, y + dy); if (t) out.push(t);
      }
      return out;
    },
    count(id) { return this.tiles.filter((t) => t.b === id).length; },
    irrigatedAt(x, y) { return this.neighbors(x, y).some((t) => t.b === 'bendung'); },
    /** baris bangunan untuk ringkasan */
    summary() { return BUILDINGS.map((b) => `${b.id} ${this.count(b.id)}`).join(' · '); },
  };
  return c;
}

export function canPlace(c, id, x, y) {
  const b = B[id];
  if (!b) return { ok: false, why: 'unknown' };
  const t = c.at(x, y);
  if (!t) return { ok: false, why: 'luar peta' };
  if (t.b) return { ok: false, why: 'sudah ada bangunan' };
  if (t.terr !== b.need) return { ok: false, why: b.need === 'sungai' ? 'bendung hanya di sungai' : 'tidak bisa di ' + t.terr };
  if (c.kas < b.cost) return { ok: false, why: 'kas tidak cukup' };
  return { ok: true };
}

export function place(c, id, x, y) {
  if (!canPlace(c, id, x, y).ok) return false;
  c.at(x, y).b = id;
  c.kas -= B[id].cost;
  return true;
}

export function demolish(c, x, y) {
  const t = c.at(x, y);
  if (!t || !t.b) return false;
  c.kas += B[t.b].cost;
  t.b = null;
  return true;
}

/** pendapatan setahun: 1 dasar + bangunan + ketetanggan + sawah terairi */
export function incomeOf(c) {
  let kas = 1, makmur = 0;
  let irrigated = 0;
  for (const t of c.tiles) {
    if (t.terr === 'sawah' && !t.b && c.irrigatedAt(t.x, t.y)) { kas += 2; makmur += 1; irrigated++; }
    if (!t.b) continue;
    const nb = c.neighbors(t.x, t.y);
    switch (t.b) {
      case 'pasar': kas += 2; if (nb.some((n) => n.b === 'pedudan')) makmur += 1; break;
      case 'pedudan': makmur += 1; if (nb.some((n) => n.b === 'pasar')) kas += 1; break;
      case 'benteng': makmur += 1; break;
      case 'candi': makmur += 2; if (nb.some((n) => n.b === 'pedudan')) makmur += 1; break;
      default: break;
    }
  }
  return { kas, makmur, irrigated };
}

/** akhir tahun: pendapatan → kejadian → tahun berikutnya. Mengembalikan catatan untuk UI/log. */
export function endYear(c) {
  const inc = incomeOf(c);
  c.irrigated = inc.irrigated;
  c.kas += inc.kas;
  c.makmur += inc.makmur;
  const ev = c.events[c.year - 1];
  const protectedBy = ev.prot && c.count(ev.prot) ? ev.prot : null;
  const res = protectedBy ? { dkas: 0, dmakmur: 0, note: null } : ev.apply(c);
  c.kas = Math.max(0, c.kas + res.dkas);
  c.makmur = Math.max(0, c.makmur + res.dmakmur);
  const rec = { year: c.year, income: inc, event: ev.id, protectedBy, dkas: res.dkas, dmakmur: res.dmakmur, note: res.note || null };
  c.log.push(rec);
  c.year += 1;
  return rec;
}

export function scoreCity(c) {
  const m = c.makmur;
  const tier = TIERS.findIndex((t) => m >= t.min);
  const T = TIERS[tier];
  const benteng = c.count('benteng');
  return {
    makmur: m, tier, name: T.name, nameEn: T.nameEn, text: T.text, textEn: T.textEn,
    heal: T.heal, hp: T.hp,
    allies: Math.min(4, T.allies + benteng),
    benteng, counts: Object.fromEntries(BUILDINGS.map((b) => [b.id, c.count(b.id)])),
    kasLeft: c.kas,
  };
}

// ---------------------------------------------------------------------------------------------
// UI
// ---------------------------------------------------------------------------------------------

const TERR_COLOR = { tanah: '#6b5a3a', sawah: '#5f7a3a', sungai: '#2f5f8a', hutan: '#2f4a2a' };
const B_COLOR = { pasar: '#d9a227', pedudan: '#c8865a', bendung: '#7fb6d9', benteng: '#9a8f80', candi: '#e0c090' };

/** tekstur petak 16×16 (piksel, deterministik) → data URL; null bila kanvas tidak mendukung */
function tileURL(kind, seed = 1) {
  try {
    const c = document.createElement('canvas');
    c.width = c.height = 16;
    const g = c.getContext('2d');
    if (!g || typeof c.toDataURL !== 'function') return null;
    const r = lcg(seed);
    const base = TERR_COLOR[kind] || TERR_COLOR.tanah;
    g.fillStyle = base; g.fillRect(0, 0, 16, 16);
    const shade = (col, n) => { g.fillStyle = col; for (let i = 0; i < n; i++) g.fillRect(Math.floor(r() * 16), Math.floor(r() * 16), 1, 1); };
    if (kind === 'tanah') { shade('#7a6844', 26); shade('#5a4a2e', 22); }
    if (kind === 'sawah') { g.fillStyle = '#4f6a2e'; for (let y = 1; y < 16; y += 3) g.fillRect(0, y, 16, 1); shade('#7a9a46', 30); shade('#3f5a24', 14); }
    if (kind === 'sungai') { shade('#4a80b0', 24); shade('#244a70', 14); g.fillStyle = '#8fc0e0'; for (let i = 0; i < 4; i++) g.fillRect(Math.floor(r() * 12), Math.floor(r() * 16), 4, 1); }
    if (kind === 'hutan') { shade('#1f3a1e', 40); shade('#4a6a30', 26); shade('#152a14', 16); }
    return c.toDataURL();
  } catch (e) { return null; }
}

/** ikon bangunan 16×16 → data URL */
function iconURL(id) {
  try {
    const c = document.createElement('canvas');
    c.width = c.height = 16;
    const g = c.getContext('2d');
    if (!g || typeof c.toDataURL !== 'function') return null;
    const col = B_COLOR[id] || '#fff';
    const dark = '#2a1e14';
    // atap tumpang (meru) untuk candi/benteng, atap pelana untuk lainnya
    g.fillStyle = dark;
    if (id === 'candi' || id === 'benteng') {
      for (let i = 0; i < 4; i++) { const w = 14 - i * 3; g.fillRect(8 - w / 2, 2 + i * 3, w, 2); }
    } else {
      g.fillRect(2, 6, 12, 2); g.fillRect(4, 4, 8, 2); g.fillRect(6, 2, 4, 2);
    }
    g.fillStyle = col;
    if (id === 'candi' || id === 'benteng') { for (let i = 0; i < 4; i++) { const w = 12 - i * 3; g.fillRect(8 - w / 2, 3 + i * 3, w, 1); } }
    else { g.fillRect(3, 6, 10, 1); g.fillRect(5, 4, 6, 1); g.fillRect(7, 2, 2, 1); }
    g.fillStyle = dark; g.fillRect(3, 9, 10, 6);           // badan
    g.fillStyle = id === 'bendung' ? '#4a90c0' : col; g.fillRect(4, 10, 8, 4);
    g.fillStyle = dark; g.fillRect(7, 12, 2, 3);            // pintu
    if (id === 'bendung') { g.fillStyle = '#8fc0e0'; g.fillRect(0, 13, 16, 3); g.fillRect(4, 10, 8, 2); }
    if (id === 'benteng') { g.fillStyle = '#c9b8a0'; g.fillRect(2, 8, 12, 2); g.clearRect(2, 8, 2, 1); g.clearRect(6, 8, 2, 1); g.clearRect(10, 8, 2, 1); }
    if (id === 'pasar') { g.fillStyle = '#e7cfa8'; g.fillRect(4, 10, 8, 1); }
    return c.toDataURL();
  } catch (e) { return null; }
}

export class Build {
  constructor(game) {
    this.g = game;
    this.root = document.getElementById('build');
    this.titleEl = document.getElementById('buildTitle');
    this.subEl = document.getElementById('buildSub');
    this.mapEl = document.getElementById('buildMap');
    this.palEl = document.getElementById('buildPal');
    this.statEl = document.getElementById('buildStat');
    this.msgEl = document.getElementById('buildMsg');
    this.evEl = document.getElementById('buildEvent');
    this.btn = document.getElementById('buildBtn');
    this.city = null;
    this.lang = 'ID';
    this.sel = 'pasar';
    this.resolve = null;
    this.onKey = (e) => this.key(e);
    this.btn.addEventListener('click', () => this.nextOrFinish());
    this._tex = {};
  }

  t(id, lang = this.lang) {
    const d = {
      ID: {
        title: 'MEMBANGUN TROWULAN', sub: 'Lima tahun, satu kota. Klik bangunan, klik petak. Setiap tahun membawa satu kabar — bangunan yang tepat menahannya.',
        kas: (k) => `KAS ${k}`, year: (y) => `TAHUN ${y} / ${YEARS}`, makmur: (m) => `KEMAKMURAN ${m}`,
        next: () => 'TAHUN BERIKUTNYA', finish: () => 'SELESAIKAN PEMBANGUNAN',
        need: (terr) => (terr === 'sungai' ? 'hanya di sungai' : terr === 'tanah' ? 'tanah kosong' : terr),
        selHint: (b) => `${b.name} terpilih — klik petak ${b.need === 'sungai' ? 'sungai' : 'tanah kosong'}`,
        poor: 'Kas tidak cukup.', occupied: 'Petak sudah terisi.', wrong: 'Tidak bisa dibangun di sini.',
        built: (b) => `${b.name} dibangun.`, demolished: (b) => `${b.name} dibongkar — kas kembali.`,
        eventHdr: (y, name) => `TAHUN ${y} · ${name}`,
        incomeLine: (k, m) => `Pendapatan: +${k} kas · +${m} kemakmuran`,
        protLine: (b) => `Ditahan oleh ${b.name}.`, keyHint: '1–5 pilih bangunan · ENTER tahun berikutnya · klik bangunan untuk membongkar',
        empty: 'Belum ada yang dibangun.',
      },
      EN: {
        title: 'BUILDING TROWULAN', sub: 'Five years, one city. Click a building, click a tile. Each year brings one piece of news — the right building holds it off.',
        kas: (k) => `TREASURY ${k}`, year: (y) => `YEAR ${y} / ${YEARS}`, makmur: (m) => `PROSPERITY ${m}`,
        next: () => 'NEXT YEAR', finish: () => 'FINISH THE WORKS',
        need: (terr) => (terr === 'river' ? 'river only' : terr === 'tanah' ? 'open ground' : terr),
        selHint: (b) => `${b.name} selected — click a ${b.need === 'sungai' ? 'river' : 'open'} tile`,
        poor: 'Not enough coin.', occupied: 'Tile is taken.', wrong: 'Cannot build here.',
        built: (b) => `${b.name} built.`, demolished: (b) => `${b.name} demolished — coin returned.`,
        eventHdr: (y, name) => `YEAR ${y} · ${name}`,
        incomeLine: (k, m) => `Income: +${k} coin · +${m} prosperity`,
        protLine: (b) => `Held off by the ${b.name}.`, keyHint: '1–5 pick a building · ENTER next year · click a building to demolish',
        empty: 'Nothing built yet.',
      },
    };
    const v = d[lang][id];
    return typeof v === 'function' ? v : v;
  }

  L(b, f) { return this.lang === 'ID' ? b[f] : b[f + 'En']; }

  open(lang = 'ID', seed = 1334) {
    this.lang = lang;
    this.city = createCity(seed);
    this.sel = 'pasar';
    this.titleEl.textContent = this.t('title');
    this.subEl.textContent = this.t('sub');
    this.evEl.textContent = '';
    this.msgEl.textContent = this.t('keyHint');
    this.renderPalette();
    this.renderMap();
    this.refresh();
    this.root.classList.add('on');
    try { this.g.sfx.gong(); } catch (e) { /* audio belum siap */ }
    window.addEventListener('keydown', this.onKey);
    return new Promise((res) => { this.resolve = res; });
  }

  close(aborted = false) {
    window.removeEventListener('keydown', this.onKey);
    this.root.classList.remove('on');
    const r = this.resolve;
    this.resolve = null;
    if (r) r(aborted ? { aborted: true } : scoreCity(this.city));
  }

  /** dipanggil Game.abortRun() sebelum promise diselesaikan dari luar: lepas listener keyboard */
  abort() { window.removeEventListener('keydown', this.onKey); }

  key(e) {
    if (!this.resolve) return;
    if (e.code >= 'Digit1' && e.code <= 'Digit9') {
      const b = BUILDINGS[Number(e.code.slice(5)) - 1];
      if (b) { this.sel = b.id; this.renderPalette(); this.refresh(); }
    } else if (e.code === 'Enter' || e.code === 'Space') {
      e.preventDefault();
      this.nextOrFinish();
    }
  }

  tex(kind, seed) {
    const k = kind + seed;
    if (!(k in this._tex)) this._tex[k] = tileURL(kind, seed);
    return this._tex[k];
  }

  renderMap() {
    const c = this.city;
    this.mapEl.innerHTML = '';
    this.mapEl.style.gridTemplateColumns = `repeat(${c.w}, 1fr)`;
    c.tiles.forEach((t) => {
      const el = document.createElement('div');
      el.className = 'btile ' + t.terr;
      el.dataset.x = t.x; el.dataset.y = t.y;
      const url = this.tex(t.terr, 1 + ((t.x * 7 + t.y * 13) % 3));
      if (url) el.style.backgroundImage = `url(${url})`;
      if (t.b) {
        const ic = document.createElement('i');
        ic.className = 'bicon';
        const iu = iconURL(t.b);
        if (iu) ic.style.backgroundImage = `url(${iu})`;
        else ic.textContent = '■';
        el.appendChild(ic);
      }
      el.addEventListener('click', () => this.onTile(t.x, t.y));
      this.mapEl.appendChild(el);
    });
    this.markValid();
  }

  markValid() {
    const c = this.city;
    const b = B[this.sel];
    for (const el of this.mapEl.children) {
      const t = c.at(Number(el.dataset.x), Number(el.dataset.y));
      const ok = !t.b && t.terr === b.need && c.kas >= b.cost;
      el.classList.toggle('ok', ok);
      el.classList.toggle('no', !t.b && t.terr !== b.need);
    }
  }

  renderPalette() {
    const c = this.city;
    this.palEl.innerHTML = '';
    BUILDINGS.forEach((b, i) => {
      const el = document.createElement('div');
      el.className = 'bcard' + (this.sel === b.id ? ' sel' : '') + (c.kas < b.cost ? ' poor' : '');
      el.dataset.b = b.id;
      const iu = iconURL(b.id);
      el.innerHTML = `<b><span class="bkey">${i + 1}</span>${this.L(b, 'name')}</b><small>${this.L(b, 'sub')} · ${b.cost} kas</small><em>${this.L(b, 'perYear')}</em>`;
      if (iu) { const ic = document.createElement('i'); ic.className = 'bicon big'; ic.style.backgroundImage = `url(${iu})`; el.prepend(ic); }
      el.addEventListener('click', () => { this.sel = b.id; this.renderPalette(); this.markValid(); this.refresh(); });
      this.palEl.appendChild(el);
    });
  }

  onTile(x, y) {
    const c = this.city;
    const t = c.at(x, y);
    if (!t) return;
    if (t.b) {                       // bongkar (kas kembali penuh)
      const b = B[t.b];
      demolish(c, x, y);
      this.flash(this.t('demolished')(b));
      this.renderMap(); this.renderPalette(); this.refresh();
      return;
    }
    const b = B[this.sel];
    const chk = canPlace(c, this.sel, x, y);
    if (!chk.ok) { this.flash(chk.why === 'kas tidak cukup' ? this.t('poor') : this.t('wrong')); return; }
    place(c, this.sel, x, y);
    this.flash(this.t('built')(b));
    this.renderMap(); this.renderPalette(); this.refresh();
  }

  flash(msg) {
    this.msgEl.textContent = msg;
    this.msgEl.classList.remove('pulse');
    void this.msgEl.offsetWidth;
    this.msgEl.classList.add('pulse');
  }

  refresh() {
    const c = this.city;
    this.statEl.innerHTML = `<span>${this.t('kas')(c.kas)}</span><span>${this.t('year')(Math.min(c.year, YEARS))}</span><span>${this.t('makmur')(c.makmur)}</span>`;
    const done = c.year > YEARS;
    this.btn.textContent = done ? this.t('finish')() : this.t('next')();
    this.btn.disabled = false;
  }

  nextOrFinish() {
    const c = this.city;
    if (c.year > YEARS) { this.close(false); return; }
    const rec = endYear(c);
    const ev = EVENTS.find((e) => e.id === rec.event);
    const lang = this.lang;
    let line = `${this.t('eventHdr')(rec.year, lang === 'ID' ? ev.name : ev.nameEn)} — `;
    line += rec.protectedBy ? (lang === 'ID' ? ev.textProt : ev.textProtEn) : (lang === 'ID' ? ev.text : ev.textEn);
    line += ` ${this.t('incomeLine')(rec.income.kas, rec.income.makmur)}`;
    if (rec.dkas || rec.dmakmur) line += ` · kejadian: ${rec.dkas >= 0 ? '+' : ''}${rec.dkas} kas, ${rec.dmakmur >= 0 ? '+' : ''}${rec.dmakmur} kemakmuran`;
    if (rec.note) line += ` (${rec.note})`;
    this.evEl.textContent = line;
    this.evEl.classList.remove('pulse');
    void this.evEl.offsetWidth;
    this.evEl.classList.add('pulse');
    this.renderMap(); this.renderPalette(); this.refresh();
    try { this.g.sfx.note(2); } catch (e) { /* abaikan */ }
  }

  /** mainkan sendiri (untuk uji otomatis & hint): tiap tahun pasang bangunan yang terjangkau di petak sah pertama. */
  auto(order = ['bendung', 'pasar', 'pedudan', 'pedudan', 'benteng', 'candi', 'pasar', 'pedudan', 'benteng', 'candi']) {
    const c = this.city;
    let guard = 0;
    while (c.year <= YEARS && guard++ < 100) {
      let placedAny = true;
      while (placedAny && guard++ < 100) {
        placedAny = false;
        for (const id of order) {
          const b = B[id];
          if (c.kas < b.cost) continue;
          for (const t of c.tiles) {
            if (!t.b && t.terr === b.need && place(c, id, t.x, t.y)) { placedAny = true; break; }
          }
          if (placedAny) break;
        }
      }
      if (c.year <= YEARS) this.nextOrFinish();
    }
    if (this.resolve) this.close(false);
    return scoreCity(c);
  }
}
