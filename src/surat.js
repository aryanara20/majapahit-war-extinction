// src/surat.js — adegan non-tempur Babak VIII: SURAT DAN CAP
// Perang saudara tidak dimulai dengan pedang, tapi dengan dokumen:
// surat siapa yang kau bawa di dada, dan cap siapa yang mengesahkannya.
// Tidak ada pihak yang sepenuhnya benar — hanya pihak yang kau pilih untuk dikenali.

export const SURAT = [
  {
    id: 'barat',
    name: 'CAP BARAT · TROWULAN',
    nameEn: 'THE WESTERN SEAL · TROWULAN',
    desc: 'Kau membawa cap istana barat. Sebagian laskar timur mengenali cap itu dan ragu — sebagian yang lain justru jadi lebih keras.',
    descEn: 'You carry the western seal. Some eastern levies recognise it and hesitate — others only grow harder.',
    effect: 'Gelombang 1: −1 musuh · Gelombang 2: +1 musuh · +10 darah pulih',
    effectEn: 'Wave 1: −1 enemy · Wave 2: +1 enemy · +10 health restored',
  },
  {
    id: 'timur',
    name: 'CAP TIMUR · BLAMBANGAN',
    nameEn: 'THE EASTERN SEAL · BLAMBANGAN',
    desc: 'Kau membawa cap istana timur. Laskar barat mengenalmu sebagai pengkhianat — tapi sebagian dari mereka juga lelah menyerang kampung sendiri.',
    descEn: 'You carry the eastern seal. Western levies call you a traitor — though some of them are just as tired of burning their own villages.',
    effect: 'Gelombang 1: +1 musuh · Gelombang 2: −1 musuh · +15% pemulihan tenaga',
    effectEn: 'Wave 1: +1 enemy · Wave 2: −1 enemy · +15% stamina regen',
  },
  {
    id: 'bakar',
    name: 'BAKAR SURATNYA',
    nameEn: 'BURN THE LETTER',
    desc: 'Tidak ada cap, tidak ada perintah, tidak ada yang mengenalmu. Kedua pihak akan menembakmu, tapi tidak ada yang akan mengejarmu jauh.',
    descEn: 'No seal, no orders, no one to recognise you. Both sides will shoot at you, but neither will chase you far.',
    effect: 'Kedua gelombang: −1 musuh · jeda jurus +0,2 · duel bos: +1 pengawal',
    effectEn: 'Both waves: −1 enemy · special cooldown +0.2 · boss duel: +1 guard',
  },
];

export class Surat {
  constructor(game) {
    this.g = game;
    this.root = document.getElementById('surat');
    this.titleEl = document.getElementById('suratTitle');
    this.subEl = document.getElementById('suratSub');
    this.bodyEl = document.getElementById('suratBody');
    this.btn = document.getElementById('suratBtn');
    this.choice = null;
    this.lang = 'ID';
    this.resolve = null;
    this.btn.addEventListener('click', () => this.confirm());
  }

  t(id) {
    const dict = {
      ID: {
        title: 'SURAT DAN CAP · MEMILIH PIHAK',
        sub: 'Dua istana, dua cap, satu kerajaan yang sama. Perwira di pos perbatasan hanya punya satu pertanyaan sebelum subuh: surat siapa yang kau bawa di dada?',
        btn: 'BERANGKAT SEBELUM SUBUH',
        need: 'PILIH SURAT',
      },
      EN: {
        title: 'LETTER AND SEAL · CHOOSING A SIDE',
        sub: 'Two palaces, two seals, one kingdom. The officer at the border post has only one question before dawn: whose letter do you carry against your chest?',
        btn: 'MOVE OUT BEFORE DAWN',
        need: 'CHOOSE A LETTER',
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
    SURAT.forEach((p) => {
      const el = document.createElement('div');
      el.className = 'ccard';
      el.dataset.surat = p.id;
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
      const on = el.dataset.surat === this.choice;
      el.classList.toggle('sel', on);
      const pts = el.querySelector('.pts');
      if (pts) pts.textContent = on ? (this.lang === 'ID' ? '● DISEGEL' : '● SEALED') : '';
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
