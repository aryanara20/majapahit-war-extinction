// src/ringkasan.js — layar ringkasan sebelum TAMAT.
// Semua pilihan pemain di sepanjang sembilan babak dikumpulkan di satu layar:
// siapa yang diangkat, apa yang dibangun, siapa yang disambut, apa yang diselamatkan.

const LABEL = {
  ID: {
    title: 'YANG KAU TINGGALKAN',
    sub: 'Sembilan babak, tujuh keputusan, satu kota. Tidak ada satu pun yang mengubah sejarah — semuanya mengubah siapa yang selamat dan apa yang dikenang.',
    rows: {
      court: 'PENJABATAN (1295)',
      plan: 'RENCANA PERANG (1316)',
      guard: 'PENJAGAAN ISTANA (1319)',
      karta: 'PEMBANGUNAN KOTA (1331)',
      kota: 'KOTA YANG DIBANGUN (1334–1350)',
      protokol: 'SIKAP DI BUBAT (1357)',
      surat: 'SURAT YANG DIBAWA (1404)',
      arsip: 'YANG DISELAMATKAN (1478)',
    },
    btn: 'TUTUP CATATAN',
    empty: '— tidak dipilih —',
    ngNote: 'Ini salinan kedua: yang kau tinggalkan di salinan pertama masih dihitung.',
    total: (n) => `YANG SELAMAT — ${n} DARI 9`,
    legacy: {
      nama: 'Yang kau tinggalkan adalah nama-nama: siapa lahir dari siapa, dan siapa yang tidak boleh dilupakan.',
      batu: 'Yang kau tinggalkan adalah batu: satu prasasti yang harus dibaca orang asing untuk tahu kota ini pernah ada.',
      angka: 'Yang kau tinggalkan adalah angka: berapa pajak, berapa prajurit, berapa yang tidak pulang.',
      penjagaan: 'Yang kau tinggalkan adalah penjagaan: pintu-pintu yang kau jaga, dan orang-orang yang tidur nyenyak karena itu.',
      air: 'Yang kau tinggalkan adalah air: kanal yang mengalir ke sawah, jauh setelah namamu dilupakan.',
      pasar: 'Yang kau tinggalkan adalah pasar: orang masih berdagang di tempat yang kau siapkan.',
      upacara: 'Yang kau tinggalkan adalah upacara: cara menyambut orang asing tanpa menghina mereka.',
      surat: 'Yang kau tinggalkan adalah surat: satu cap yang membuat orang percaya perintahnya sah.',
      jejak: 'Yang kau tinggalkan adalah jejak: tidak ada yang lengkap, tetapi cukup untuk menuntun orang kembali.',
      kota: 'Yang kau tinggalkan adalah kota: jalan-jalan yang kau buat masih dipakai orang untuk pulang, lama setelah kerajaannya tiada.',
    },
    verdicts: [
      [2, 'Hampir tidak ada yang tinggal. Catatan ini hanya menyebut nama kota.'],
      [5, 'Sebagian tinggal. Cukup untuk mengingat jalan, tidak cukup untuk membangunnya lagi.'],
      [8, 'Banyak yang tinggal. Kerajaannya hilang, tetapi orang-orangnya masih menyebut namanya.'],
      [9, 'Semua yang bisa diselamatkan, kau selamatkan. Itu tidak mengubah tahun 1478 — hanya mengubah siapa yang membacanya.'],
    ],
  },
  EN: {
    title: 'WHAT YOU LEFT BEHIND',
    sub: 'Nine chapters, seven decisions, one city. None of them changed history — all of them changed who survived and what was remembered.',
    rows: {
      court: 'APPOINTMENTS (1295)',
      plan: 'WAR PLAN (1316)',
      guard: 'PALACE WATCH (1319)',
      karta: 'CITY WORKS (1331)',
      kota: 'THE CITY BUILT (1334–1350)',
      protokol: 'STANCE AT BUBAT (1357)',
      surat: 'THE LETTER CARRIED (1404)',
      arsip: 'WHAT WAS SAVED (1478)',
    },
    btn: 'CLOSE THE RECORD',
    empty: '— none —',
    ngNote: 'This is the second copy: what you left behind in the first copy still counts.',
    total: (n) => `WHO SURVIVED — ${n} OF 9`,
    legacy: {
      nama: 'What you left behind is names: who was born of whom, and who must not be forgotten.',
      batu: 'What you left behind is stone: one inscription a stranger must read to know this city existed.',
      angka: 'What you left behind is numbers: how much tax, how many soldiers, how many never came back.',
      penjagaan: 'What you left behind is a watch: doors you kept, and people who slept soundly because of it.',
      air: 'What you left behind is water: canals still running to the fields long after your name is gone.',
      pasar: 'What you left behind is a market: people still trade where you cleared the ground.',
      upacara: 'What you left behind is a ceremony: how to receive strangers without insulting them.',
      surat: 'What you left behind is a letter: one seal that made an order believed.',
      jejak: 'What you left behind is a trail: nothing complete, but enough to lead someone back.',
      kota: 'What you left behind is a city: the roads you laid are still the ones people take home, long after the kingdom is gone.',
    },
    verdicts: [
      [2, 'Almost nothing is left. This record names a city, and little else.'],
      [5, 'Some remain. Enough to remember the road, not enough to build it again.'],
      [8, 'Many remain. The kingdom is gone, but its people still say its name.'],
      [9, 'Everything that could be saved, you saved. It does not change 1478 — only who reads about it.'],
    ],
  },
};

const VALUE = {
  ID: {
    patih: { nambi: 'Patih Nambi', ranggalawe: 'Ranggalawe', wiraraja: 'Arya Wiraraja', sora: 'Lembu Sora', anabrang: 'Kebo Anabrang' },
    plan: { pejarakan: 'Pejarakan dulu', ganding: 'Ganding dulu', kepung: 'Kepung Lamajang' },
    posts: { gerbang: 'Gerbang', pasar: 'Pasar', pendopo: 'Pendopo', dapur: 'Dapur' },
    tax: { ringan: 'ringan', sedang: 'sedang', berat: 'berat' },
    proj: { kanal: 'kanal', pasar: 'pasar', benteng: 'benteng' },
    protokol: { adat: 'sambut sebagai raja', diri: 'tuntut sebagai bawahan', patih: 'serahkan pada patih' },
    surat: { barat: 'cap Trowulan', timur: 'cap Blambangan', bakar: 'bakar suratnya' },
    arsip: { pajak: 'catatan pajak', silsilah: 'silsilah keluarga', prasasti: 'prasasti batu' },
  },
  EN: {
    patih: { nambi: 'Patih Nambi', ranggalawe: 'Ranggalawe', wiraraja: 'Arya Wiraraja', sora: 'Lembu Sora', anabrang: 'Kebo Anabrang' },
    plan: { pejarakan: 'Pejarakan first', ganding: 'Ganding first', kepung: 'Besiege Lamajang' },
    posts: { gerbang: 'Gate', pasar: 'Market', pendopo: 'Pavilion', dapur: 'Kitchen' },
    tax: { ringan: 'light', sedang: 'moderate', berat: 'heavy' },
    proj: { kanal: 'canal', pasar: 'market', benteng: 'rampart' },
    protokol: { adat: 'received as kings', diri: 'demanded submission', patih: 'left to the patih' },
    surat: { barat: 'Trowulan seal', timur: 'Blambangan seal', bakar: 'burned the letter' },
    arsip: { pajak: 'tax ledgers', silsilah: 'genealogy', prasasti: 'stone inscription' },
  },
};

/** Berapa yang selamat: 0–9. Bukan sistem reputasi — hanya satu angka untuk menutup kronik. */
export function survivorsOf(g) {
  let n = 3;
  const ap = g.appoint || {};
  if (ap.patih === 'nambi') n += 1;              // tata kota & pajak rapi
  if (ap.patih === 'wiraraja') n += 1;           // bupati lain tidak ikut memberontak
  if (ap.senopati === 'sora') n += 1;            // pasukan tidak tercerai
  if (g.plan === 'pejarakan') n += 0;            // sesuai catatan: cepat, tetapi berdarah
  if (g.plan === 'ganding') n += 1;
  if (g.plan === 'kepung') n -= 1;
  if (g.guardPosts && g.guardPosts.length >= 3) n += 1;
  const labor = (g.kartaPicks && g.kartaPicks.labor) || {};
  if ((labor.kanal || 0) > 0) n += 1;            // air & panen
  if ((labor.pasar || 0) > 0) n += 1;            // orang bisa berdagang lagi
  const tax = g.kartaPicks && g.kartaPicks.tax;
  if (tax === 'ringan') n += 1;
  if (tax === 'berat') n -= 1;
  if (g.protokolPick === 'adat') n += 1;
  if (g.protokolPick === 'diri') n -= 1;
  if (g.suratPick === 'barat') n += 1;
  if (g.suratPick === 'bakar') n -= 1;
  if (g.arsipPick === 'silsilah') n += 1;        // nama keluarga diingat
  // kota yang dibangun di 1334–1350: kota yang hidup menyimpan lebih banyak orang saat jatuh
  if (g.buildPicks && g.buildPicks.tier === 0) n += 1;
  if (g.buildPicks && g.buildPicks.tier === 3) n -= 1;
  return Math.max(0, Math.min(9, n));
}

/** Satu kalimat warisan: dipilih dari keputusan yang paling menentukan, bukan dari skor. */
export function legacyOf(g) {
  const labor = (g.kartaPicks && g.kartaPicks.labor) || {};
  if (g.arsipPick === 'silsilah') return 'nama';
  if (g.arsipPick === 'prasasti') return 'batu';
  if (g.buildPicks && g.buildPicks.tier === 0 && (g.buildPicks.counts.candi || 0) >= 1) return 'kota';
  if (g.arsipPick === 'pajak') return 'angka';
  if (g.guardPosts && g.guardPosts.length >= 3) return 'penjagaan';
  if ((labor.kanal || 0) > 0) return 'air';
  if ((labor.pasar || 0) > 0) return 'pasar';
  if (g.protokolPick === 'adat') return 'upacara';
  if (g.suratPick === 'barat' || g.suratPick === 'timur') return 'surat';
  return 'jejak';
}

export class Ringkasan {
  constructor(game) {
    this.g = game;
    this.root = document.getElementById('ringkasan');
    this.titleEl = document.getElementById('ringkasanTitle');
    this.subEl = document.getElementById('ringkasanSub');
    this.bodyEl = document.getElementById('ringkasanBody');
    this.btn = document.getElementById('ringkasanBtn');
    this.btn.addEventListener('click', () => this.close());
    this.resolve = null;
  }

  text(lang) { return LABEL[lang] || LABEL.ID; }

  /** nama seragam dengan adegan lain (Court.open, WarMap.open, ...) — dipakai Game.openScene */
  open(lang = 'ID') { return this.show(lang); }

  show(lang = 'ID') {
    const g = this.g;
    const t = this.text(lang);
    const v = VALUE[lang] || VALUE.ID;
    const pick = (obj, key) => (obj && obj[key]) || t.empty;

    this.titleEl.textContent = t.title;
    this.subEl.textContent = t.sub + (g.ngPlus ? ' ' + t.ngNote : '');
    this.bodyEl.innerHTML = '';

    const rows = [];
    if (g.appoint) {
      const names = [v.patih[g.appoint.patih] || g.appoint.patih, v.patih[g.appoint.senopati] || g.appoint.senopati]
        .filter(Boolean).join(' · ');
      rows.push([t.rows.court, names]);
    }
    if (g.plan) rows.push([t.rows.plan, v.plan[g.plan] || g.plan]);
    if (g.guardPosts && g.guardPosts.length) {
      rows.push([t.rows.guard, g.guardPosts.map((p) => v.posts[p] || p).join(' · ')]);
    }
    if (g.kartaPicks) {
      const labor = Object.entries(g.kartaPicks.labor || {})
        .filter(([, n]) => n > 0)
        .map(([id, n]) => `${(v.proj && v.proj[id]) || id}×${n}`).join(' + ') || t.empty;
      const tax = v.tax[g.kartaPicks.tax] || g.kartaPicks.tax;
      rows.push([t.rows.karta, `${labor} · ${lang === 'ID' ? 'pajak' : 'tax'} ${tax}`]);
    }
    if (g.buildPicks) rows.push([t.rows.kota, `${lang === 'ID' ? g.buildPicks.name : g.buildPicks.nameEn} · ${g.buildPicks.makmur}`]);
    if (g.protokolPick) rows.push([t.rows.protokol, v.protokol[g.protokolPick] || g.protokolPick]);
    if (g.suratPick) rows.push([t.rows.surat, v.surat[g.suratPick] || g.suratPick]);
    if (g.arsipPick) rows.push([t.rows.arsip, v.arsip[g.arsipPick] || g.arsipPick]);

    if (!rows.length) {
      const p = document.createElement('div');
      p.className = 'ringkasanEmpty';
      p.textContent = t.empty;
      this.bodyEl.appendChild(p);
    } else {
      rows.forEach(([k, val]) => {
        const row = document.createElement('div');
        row.className = 'rrow';
        row.innerHTML = `<span class="rk">${k}</span><span class="rv">${val}</span>`;
        this.bodyEl.appendChild(row);
      });
    }

    // ---- berapa yang selamat ----
    const n = survivorsOf(g);
    g.survivors = n;
    const total = document.createElement('div');
    total.className = 'rtotal';
    const num = document.createElement('b');
    num.textContent = t.total(n);
    const ver = document.createElement('span');
    const vd = t.verdicts.find(([lim]) => n <= lim) || t.verdicts[t.verdicts.length - 1];
    ver.textContent = vd[1];
    total.appendChild(num);
    total.appendChild(ver);
    const legacy = document.createElement('em');
    legacy.className = 'rlegacy';
    legacy.textContent = t.legacy[legacyOf(g)] || '';
    total.appendChild(legacy);
    this.bodyEl.appendChild(total);

    this.btn.textContent = t.btn;
    this.root.classList.add('on');
    return new Promise((res) => { this.resolve = res; });
  }

  close() {
    this.root.classList.remove('on');
    const res = this.resolve;
    this.resolve = null;
    if (res) res();
  }
}
