// src/kronik.js — layar judul: KRONIK (arsip sembilan babak).
// Sembilan baris; babak yang belum pernah dimasuki ditandai redup.
import { loadProgress } from './progress.js';
import { LANG } from './i18n.js';

const T = {
  ID: {
    btn: 'KRONIK',
    title: 'KRONIK',
    sub: 'Sembilan babak, 1292–1478. Yang redup belum pernah kau masuki.',
    close: 'TUTUP',
    reached: 'sudah dimasuki',
    notYet: 'belum dimasuki',
    meta: (p) => (p.finished > 0
      ? `Kau sudah menutup catatan ini ${p.finished}×.`
      : p.furthest > 0
        ? `Catatan terakhirmu berhenti di babak ${p.furthest}.`
        : 'Belum ada catatan. Mulai dari hutan.'),
  },
  EN: {
    btn: 'CHRONICLE',
    title: 'CHRONICLE',
    sub: 'Nine chapters, 1292–1478. The dim ones you have never entered.',
    close: 'CLOSE',
    reached: 'entered',
    notYet: 'not yet entered',
    meta: (p) => (p.finished > 0
      ? `You have closed this record ${p.finished}×.`
      : p.furthest > 0
        ? `Your last record stops at chapter ${p.furthest}.`
        : 'No record yet. Start in the forest.'),
  },
};

// urutan = urutan main; arena = nama tempat (bukan id kode)
export const KRONIK_ROWS = [
  { n: { ID: 'I', EN: 'I' }, year: '1292–1293', place: { ID: 'Hutan Tarik · Gerbang Kediri', EN: 'Tarik Forest · Kediri Gate' },
    title: { ID: 'Babat Alas', EN: 'Clearing the Wild' },
    syn: { ID: 'Raja Singhasari dibunuh. Sisa pengikutnya bersembunyi di rawa, lalu merebut kembali gerbangnya.', EN: 'The king of Singhasari is murdered. His survivors hide in the marsh, then take back the gate.' } },
  { n: { ID: 'II', EN: 'II' }, year: '1293', place: { ID: 'Pantai Tuban', EN: 'Tuban Coast' },
    title: { ID: 'Tamu yang Tidak Mau Pulang', EN: 'The Guests Who Would Not Leave' },
    syn: { ID: 'Pasukan Yuan datang sebagai tamu, lalu tinggal. Mereka diusir di pantai, bukan di istana.', EN: 'The Yuan army arrives as guests, then stays. They are driven out on the coast, not in the palace.' } },
  { n: { ID: 'III', EN: 'III' }, year: '1295', place: { ID: 'Alun-alun Trowulan', EN: 'Trowulan Square' },
    title: { ID: 'Keris untuk Sahabat', EN: 'A Keris for a Friend' },
    syn: { ID: 'Kota baru butuh pejabat, bukan pahlawan. Kau menunjuk orang, lalu menghadapi sahabat sendiri.', EN: 'A new city needs officials, not heroes. You appoint men, then face a friend.' } },
  { n: { ID: 'IV', EN: 'IV' }, year: '1316', place: { ID: 'Benteng Pejarakan', EN: 'Pejarakan Fort' },
    title: { ID: 'Peta untuk Lamajang', EN: 'A Map for Lamajang' },
    syn: { ID: 'Pemberontakan Sora. Kau memilih urutan serangan — dan setiap pilihan menagih korban.', EN: 'Sora rebels. You choose the order of attack — and every choice demands a price.' } },
  { n: { ID: 'V', EN: 'V' }, year: '1319', place: { ID: 'Istana Trowulan', EN: 'Trowulan Palace' },
    title: { ID: 'Malam Ketika Raja Melarikan Diri', EN: 'The Night the King Ran' },
    syn: { ID: 'Ra Kuti masuk kota. Kau menentukan siapa yang menjaga pintu, dan siapa yang ditinggalkan.', EN: 'Ra Kuti enters the city. You decide who guards the doors, and who is left behind.' } },
  { n: { ID: 'VI', EN: 'VI' }, year: '1331', place: { ID: 'Sadeng', EN: 'Sadeng' },
    title: { ID: 'Sumpah Palapa', EN: 'The Palapa Oath' },
    syn: { ID: 'Pemberontakan terakhir di timur. Setelah ini, tidak ada lagi yang bisa disebut lawan seimbang.', EN: 'The last rebellion in the east. After this, nothing left can be called an equal enemy.' } },
  { n: { ID: 'VII', EN: 'VII' }, year: '1357', place: { ID: 'Lapangan Bubat', EN: 'Bubat Field' },
    title: { ID: 'Bubat', EN: 'Bubat' },
    syn: { ID: 'Rombongan Sunda menunggu di lapangan. Kau memilih cara menyambut; sejarah memilih akibatnya.', EN: 'The Sundanese party waits in the field. You choose the welcome; history chooses the consequence.' } },
  { n: { ID: 'VIII', EN: 'VIII' }, year: '1404–1406', place: { ID: 'Sungai Paregreg', EN: 'Paregreg River' },
    title: { ID: 'Paregreg', EN: 'Paregreg' },
    syn: { ID: 'Perang saudara. Surat yang kau bawa menentukan siapa yang disebut pemberontak hari itu.', EN: 'Civil war. The letter you carry decides who is called a rebel that day.' } },
  { n: { ID: 'IX', EN: 'IX' }, year: '1478', place: { ID: 'Trowulan', EN: 'Trowulan' },
    title: { ID: 'Sirna Ilang Kertaning Bhumi', EN: 'Sirna Ilang Kertaning Bhumi' },
    syn: { ID: 'Kota kosong separuh. Tidak ada kemenangan yang bisa dibawa pulang — hanya satu peti arsip.', EN: 'A city half empty. No victory can be carried home — only one archive chest.' } },
];

export class Kronik {
  constructor(game) {
    this.g = game;
    this.root = document.getElementById('kronik');
    this.titleEl = document.getElementById('kronikTitle');
    this.subEl = document.getElementById('kronikSub');
    this.bodyEl = document.getElementById('kronikBody');
    this.metaEl = document.getElementById('kronikMeta');
    this.btn = document.getElementById('btnKronik');
    this.btnClose = document.getElementById('kronikClose');
    this.btn.addEventListener('click', () => this.open());
    this.btnClose.addEventListener('click', () => this.hide());
    this.built = false;
  }

  open() {
    const lang = LANG.current;
    const t = T[lang] || T.ID;
    const p = loadProgress();
    this.titleEl.textContent = t.title;
    this.subEl.textContent = t.sub;
    this.btnClose.textContent = t.close;
    this.metaEl.textContent = t.meta(p);
    this.bodyEl.innerHTML = '';
    KRONIK_ROWS.forEach((row, i) => {
      const on = i < p.furthest;
      const el = document.createElement('div');
      el.className = 'krow' + (on ? '' : ' dim');
      el.innerHTML =
        `<span class="kn">${row.n[lang] || row.n.ID}</span>` +
        `<span class="ky">${row.year}</span>` +
        `<span class="kt"><b>${row.title[lang] || row.title.ID}</b><i>${row.place[lang] || row.place.ID}</i></span>` +
        `<span class="ks">${row.syn[lang] || row.syn.ID}</span>` +
        `<span class="kf">${on ? t.reached : t.notYet}</span>`;
      this.bodyEl.appendChild(el);
    });
    this.root.classList.add('on');
    this.built = true;
  }

  hide() {
    this.root.classList.remove('on');
  }

  get isOpen() { return this.root.classList.contains('on'); }
}
