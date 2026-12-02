// src/protokol.js — adegan non-tempur Babak VII: PROTOKOL
// Rombongan Sunda datang untuk pernikahan. Sebelum pedang diangkat,
// ada satu keputusan yang harus diambil seorang perwira: bagaimana
// rombongan itu disambut. Tidak ada pilihan yang benar — hanya akibat.

export const PROTOKOL = [
  {
    id: 'adat',
    name: 'SAMBUT SEBAGAI RAJA',
    nameEn: 'RECEIVE THEM AS KINGS',
    desc: 'Buka pagar, sediakan balai, dan hormati mereka sebagai tamu yang setara. Sebagian pengawal Sunda menurunkan tombak.',
    descEn: 'Open the fence, prepare the hall, treat them as guests of equal rank. Some Sunda guards lower their spears.',
    effect: 'Gelombang 1: −1 musuh · +12 darah pulih',
    effectEn: 'Wave 1: −1 enemy · +12 health restored',
  },
  {
    id: 'diri',
    name: 'TUNTUT SEBAGAI BAWAHAN',
    nameEn: 'DEMAND SUBMISSION',
    desc: 'Minta putri diserahkan sebagai upeti, bukan dipersunting. Rombongan akan menjawab dengan cara yang bisa kau tebak.',
    descEn: 'Ask for the princess as tribute, not as a bride. The procession will answer in the way you can guess.',
    effect: 'Tiap gelombang +1 musuh · jeda jurus −0,2',
    effectEn: 'Each wave +1 enemy · special cooldown −0.2',
  },
  {
    id: 'patih',
    name: 'SERAHKAN PADA PATIH',
    nameEn: 'LEAVE IT TO THE PATIH',
    desc: 'Kau hanya perwira lapangan. Biarkan Gajah Mada yang menentukan sikap, dan kau yang menanggung upahnya.',
    descEn: 'You are only a field officer. Let Gajah Mada decide the stance, and you carry the wages.',
    effect: 'Gelombang 2: −1 musuh · duel bos: +1 pengawal',
    effectEn: 'Wave 2: −1 enemy · boss duel: +1 guard',
  },
];

export class Protokol {
  constructor(game) {
    this.g = game;
    this.root = document.getElementById('protokol');
    this.titleEl = document.getElementById('protokolTitle');
    this.subEl = document.getElementById('protokolSub');
    this.bodyEl = document.getElementById('protokolBody');
    this.btn = document.getElementById('protokolBtn');
    this.choice = null;
    this.lang = 'ID';
    this.resolve = null;
    this.btn.addEventListener('click', () => this.confirm());
  }

  t(id) {
    const dict = {
      ID: {
        title: 'PROTOKOL · MENYAMBUT ROMBONGAN',
        sub: 'Rombongan Sunda sudah di batas lapangan: kain putih, panji merah, dan seorang putri di atas usungan. Satu perintah dari mulutmu menentukan apa yang terjadi pagi ini.',
        btn: 'SERAHKAN PERINTAH',
        need: 'PILIH SATU SIKAP',
      },
      EN: {
        title: 'PROTOCOL · RECEIVING THE PROCESSION',
        sub: 'The Sunda procession is at the edge of the field: white cloth, red banners, and a princess on a litter. One order from your mouth decides what happens this morning.',
        btn: 'GIVE THE ORDER',
        need: 'CHOOSE ONE STANCE',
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
    cards.className = 'cards';
    cards.classList.add('wide');
    PROTOKOL.forEach((p) => {
      const el = document.createElement('div');
      el.className = 'ccard';
      el.dataset.choice = p.id;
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
      const on = el.dataset.choice === this.choice;
      el.classList.toggle('sel', on);
      const pts = el.querySelector('.pts');
      if (pts) pts.textContent = on ? (this.lang === 'ID' ? '● DIPILIH' : '● CHOSEN') : '';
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
