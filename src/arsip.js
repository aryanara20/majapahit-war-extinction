// src/arsip.js — adegan non-tempur Babak IX: ARSIP
// Kanselir sudah kosong. Yang tersisa hanya beberapa peti dan waktu
// sebanyak yang dimiliki satu orang untuk membawanya keluar.
// Yang diselamatkan itulah yang akan diingat — sisanya akan jadi debu.

export const ARSIP = [
  {
    id: 'pajak',
    name: 'CATATAN PAJAK',
    nameEn: 'THE TAX LEDGERS',
    desc: 'Daftar desa, hasil bumi, dan jumlah orang yang tinggal di dalamnya. Membosankan, dan justru itu sebabnya kerajaan bisa berdiri.',
    descEn: 'Lists of villages, harvests, and the number of people in them. Dull — and exactly why a kingdom can stand at all.',
    effect: 'Gelombang 1: −1 musuh · +12 darah pulih',
    effectEn: 'Wave 1: −1 enemy · +12 health restored',
  },
  {
    id: 'silsilah',
    name: 'SILSILAH KELUARGA',
    nameEn: 'THE FAMILY GENEALOGY',
    desc: 'Nama-nama yang menghubungkan pendiri kerajaan dengan orang-orang yang sekarang membakarnya. Kalau ini hilang, tidak ada yang bisa membuktikan siapa siapa.',
    descEn: 'The names that link the kingdom\u2019s founder to the people now burning it. If this is lost, no one can prove who anyone was.',
    effect: 'Gelombang 2: −1 musuh · +15% pemulihan tenaga',
    effectEn: 'Wave 2: −1 enemy · +15% stamina regen',
  },
  {
    id: 'prasasti',
    name: 'PRASASTI BATU',
    nameEn: 'THE STONE INSCRIPTION',
    desc: 'Satu lempeng batu, terlalu berat untuk dua orang. Siapa pun yang membawanya akan berjalan lebih lambat — dan tidak ada yang bisa menghapus apa yang tertulis di sana.',
    descEn: 'One slab of stone, too heavy for two men. Whoever carries it will move slower — and nothing can erase what is written on it.',
    effect: 'Kedua gelombang: +1 musuh · +18 darah pulih · jeda jurus −0,3',
    effectEn: 'Both waves: +1 enemy · +18 health restored · special cooldown −0.3',
  },
];

export class Arsip {
  constructor(game) {
    this.g = game;
    this.root = document.getElementById('arsip');
    this.titleEl = document.getElementById('arsipTitle');
    this.subEl = document.getElementById('arsipSub');
    this.bodyEl = document.getElementById('arsipBody');
    this.btn = document.getElementById('arsipBtn');
    this.choice = null;
    this.lang = 'ID';
    this.resolve = null;
    this.btn.addEventListener('click', () => this.confirm());
  }

  t(id) {
    const dict = {
      ID: {
        title: 'ARSIP · YANG DISELAMATKAN',
        sub: 'Kanselir sudah dibakar pagi tadi. Tinggal tiga peti di lantai, dan waktu sebanyak yang kau punya untuk membawanya keluar sebelum gerbang terakhir jatuh.',
        btn: 'BAWA KELUAR',
        need: 'PILIH SATU PETI',
      },
      EN: {
        title: 'ARCHIVE · WHAT IS SAVED',
        sub: 'The chancery burned this morning. Three chests are left on the floor, and you have as much time as it takes to carry one out before the last gate falls.',
        btn: 'CARRY IT OUT',
        need: 'CHOOSE ONE CHEST',
      },
    };
    return dict[this.lang][id];
  }

  open(lang = 'ID') {
    this.lang = lang;
    this.choice = null;
    this.titleEl.textContent = this.t('title');
    this.subEl.textContent = this.t('sub');
    this.btn.textContent = this.t('need');
    this.btn.disabled = true;
    this.bodyEl.innerHTML = '';

    const wrap = document.createElement('div');
    wrap.className = 'post';
    const cards = document.createElement('div');
    cards.className = 'cards wide';
    ARSIP.forEach((p) => {
      const el = document.createElement('div');
      el.className = 'ccard';
      el.dataset.arsip = p.id;
      el.innerHTML = `<b>${lang === 'ID' ? p.name : p.nameEn}</b>`
        + `<small>${lang === 'ID' ? p.desc : p.descEn}</small>`
        + `<em>${lang === 'ID' ? p.effect : p.effectEn}</em><i class="pts"></i>`;
      el.addEventListener('click', () => {
        this.choice = p.id;
        this.refresh(cards);
      });
      cards.appendChild(el);
    });
    wrap.appendChild(cards);
    this.bodyEl.appendChild(wrap);
    this.cards = cards;

    this.root.classList.add('on');
    try { this.g.sfx.gong(); } catch (e) { /* audio belum siap */ }
    return new Promise((res) => { this.resolve = res; });
  }

  refresh(cards) {
    cards.querySelectorAll('.ccard').forEach((el) => {
      const on = el.dataset.arsip === this.choice;
      el.classList.toggle('sel', on);
      const pts = el.querySelector('.pts');
      if (pts) pts.textContent = on ? (this.lang === 'ID' ? '● DIBAWA' : '● CARRIED') : '';
    });
    this.btn.disabled = !this.choice;
    this.btn.textContent = this.choice ? this.t('btn') : this.t('need');
  }

  confirm() {
    if (this.btn.disabled) return;
    this.root.classList.remove('on');
    const out = { choice: this.choice };
    const res = this.resolve;
    this.resolve = null;
    if (res) res(out);
  }
}
