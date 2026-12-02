// src/guard.js — adegan NON-TEMPUR: MALAM PENJAGAAN (1319)
// Pemain punya 3 pasukan pengawal untuk 4 pintu istana. Satu pintu pasti kosong.
// Pintu yang dijaga meringankan pertarungan; pintu yang kosong tidak dihukum dua kali —
// pilihannya cuma soal apa yang kau anggap paling berharga.

export const POSTS = [
  {
    id: 'gerbang',
    name: 'GERBANG UTARA',
    nameEn: 'THE NORTH GATE',
    sub: 'jalan masuk utama pasukan',
    desc: 'Kalau pintu ini kosong, seluruh rombongan Dharmaputra masuk sekaligus dan menyebar ke halaman.',
    descEn: 'If this gate stands empty, the whole Dharmaputra company enters at once and spreads through the courtyard.',
    effect: 'Gelombang 1: 1 musuh lebih sedikit',
    effectEn: 'Wave 1: one enemy fewer',
  },
  {
    id: 'pasar',
    name: 'PINTU PASAR',
    nameEn: 'THE MARKET GATE',
    sub: 'sisi timur, tempat pembakar lewat',
    desc: 'Pintu sempit di balik pasar. Pembakar membawa kendi api lewat sini karena tidak ada yang menghalangi.',
    descEn: 'A narrow door behind the market. The fire-throwers carry their jars through here because nobody stops them.',
    effect: 'Gelombang 2: 1 pembakar lebih sedikit',
    effectEn: 'Wave 2: one fire-thrower fewer',
  },
  {
    id: 'pendopo',
    name: 'PINTU DALAM',
    nameEn: 'THE INNER DOOR',
    sub: 'menuju pendopo & singgasana',
    desc: 'Pintu terakhir sebelum ruang raja. Yang lolos dari sini akan berdiri di belakang bos saat ia memanggil bantuan.',
    descEn: 'The last door before the king\'s chamber. Whoever slips through here stands behind the commander when he calls for help.',
    effect: 'Fase 2 Ra Kuti: hanya 1 pengawal (bukan 2)',
    effectEn: 'Ra Kuti phase 2: only 1 guard (instead of 2)',
  },
  {
    id: 'dapur',
    name: 'LORONG DAPUR',
    nameEn: 'THE KITCHEN PASSAGE',
    sub: 'jalan pelayan & air',
    desc: 'Celah kecil di belakang. Tidak ada yang menyerang lewat sini — tapi kalau dijaga, ia jadi jalan bagimu untuk menarik napas dan membagi bekal.',
    descEn: 'A small gap at the back. Nobody attacks through it — but if it is held, it becomes your way to catch your breath and share out rations.',
    effect: 'Pulih +12 darah tiap gelombang',
    effectEn: 'Heal +12 HP every wave',
  },
];

export class NightWatch {
  constructor(game) {
    this.g = game;
    this.root = document.getElementById('guard');
    this.titleEl = document.getElementById('guardTitle');
    this.subEl = document.getElementById('guardSub');
    this.bodyEl = document.getElementById('guardBody');
    this.countEl = document.getElementById('guardCount');
    this.btn = document.getElementById('guardBtn');
    this.picked = [];
    this.resolve = null;
    this.btn.addEventListener('click', () => this.confirm());
  }

  t(id, lang = 'ID') {
    const dict = {
      ID: {
        title: 'MALAM PENJAGAAN · MEMBAGI PENGAWAL',
        sub: 'Tiga pasukan, empat pintu. Satu pintu akan kosong — dan kau akan mendengarnya dari orang yang mati di sana.',
        btn: 'AMBIL POSISI',
        need: (n) => `PILIH ${n} PINTU LAGI`,
        full: 'TIGA PINTU DIJAGA',
      },
      EN: {
        title: 'NIGHT WATCH · ALLOCATE YOUR GUARDS',
        sub: 'Three squads, four gates. One gate stays empty — and you will hear about it from the men who die there.',
        btn: 'TAKE POSITION',
        need: (n) => `CHOOSE ${n} MORE`,
        full: 'THREE GATES HELD',
      },
    };
    return dict[lang][id];
  }

  open(lang = 'ID', slots = 3) {
    this.lang = lang;
    this.slots = slots;
    this.picked = [];
    this.titleEl.textContent = this.t('title', lang);
    this.subEl.textContent = this.t('sub', lang);
    this.btn.disabled = true;
    this.bodyEl.innerHTML = '';
    this.refresh(0);

    const wrap = document.createElement('div');
    wrap.className = 'post';
    const nm = document.createElement('div');
    nm.className = 'postName';
    nm.innerHTML = lang === 'ID'
      ? `PINTU ISTANA <i>— pilih ${slots} dari ${POSTS.length}</i>`
      : `PALACE GATES <i>— choose ${slots} of ${POSTS.length}</i>`;
    wrap.appendChild(nm);

    const cards = document.createElement('div');
    cards.className = 'cards';
    POSTS.forEach((p) => {
      const el = document.createElement('div');
      el.className = 'ccard';
      el.dataset.post = p.id;
      el.innerHTML = `<b>${lang === 'ID' ? p.name : p.nameEn}</b><small>${lang === 'ID' ? p.desc : p.descEn}</small><em>${lang === 'ID' ? p.effect : p.effectEn}</em>`;
      el.addEventListener('click', () => {
        const at = this.picked.indexOf(p.id);
        if (at >= 0) {
          this.picked.splice(at, 1);
          el.classList.remove('sel');
        } else {
          if (this.picked.length >= this.slots) return;
          this.picked.push(p.id);
          el.classList.add('sel');
        }
        this.refresh(cards);
      });
      cards.appendChild(el);
    });
    wrap.appendChild(cards);
    this.bodyEl.appendChild(wrap);

    this.root.classList.add('on');
    try { this.g.sfx.gong(); } catch (e) { /* audio belum siap */ }
    return new Promise((res) => { this.resolve = res; });
  }

  refresh(cards) {
    if (cards) cards.querySelectorAll('.ccard').forEach((x) => {
      x.style.opacity = this.picked.length >= this.slots && !this.picked.includes(x.dataset.post) ? 0.42 : 1;
    });
    const left = this.slots - this.picked.length;
    this.countEl.textContent = `${this.picked.length} / ${this.slots}`;
    this.btn.disabled = left > 0;
    this.btn.textContent = left > 0 ? this.t('need', this.lang)(left) : this.t('btn', this.lang);
  }

  confirm() {
    if (this.btn.disabled) return;
    this.root.classList.remove('on');
    const out = { posts: this.picked.slice() };
    const res = this.resolve;
    this.resolve = null;
    if (res) res(out);
  }
}
