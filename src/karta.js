// src/karta.js — adegan NON-TEMPUR: PEMBANGUNAN KOTA (1331)
// Dua keputusan: membagi tenaga kerja ke tiga proyek, dan menentukan tarikan pajak.
// Semua efeknya terasa di pertarungan berikutnya.

export const PROJECTS = [
  {
    id: 'kanal',
    name: 'KANAL & IRIGASI',
    nameEn: 'CANALS & IRRIGATION',
    sub: 'air, sawah, dan pasokan',
    desc: 'Kanal mengalirkan air ke sawah dan membawa perbekalan masuk kota. Prajurit yang makan cukup bisa berjalan lebih jauh.',
    descEn: 'Canals carry water to the fields and bring provisions into the city. A soldier who eats enough marches further.',
    perPoint: 'Pulih +8 darah tiap gelombang (per poin)',
    perPointEn: 'Heal +8 HP every wave (per point)',
  },
  {
    id: 'pasar',
    name: 'PASAR & GUDANG',
    nameEn: 'MARKET & STOREHOUSES',
    sub: 'dagang, pajak, logistik',
    desc: 'Pasar yang hidup berarti tenaga kerja yang teratur: bekal datang tepat waktu, dan prajuritmu tidak kehabisan napas.',
    descEn: 'A living market means regular labour: supplies arrive on time, and your troops do not run out of breath.',
    perPoint: 'Tenaga pulih +12% (per poin)',
    perPointEn: 'Stamina regen +12% (per point)',
  },
  {
    id: 'benteng',
    name: 'BENTENG & POS JAGA',
    nameEn: 'RAMPARTS & WATCHPOSTS',
    sub: 'tembok, gapura, penjaga',
    desc: 'Tembok tidak membunuh siapa pun. Ia hanya membuat musuh datang lebih sedikit di gelombang pertama.',
    descEn: 'A wall kills no one. It only makes fewer enemies arrive in the first wave.',
    perPoint: 'Gelombang 1: −1 musuh (per poin)',
    perPointEn: 'Wave 1: −1 enemy (per point)',
  },
];

export const TAXES = [
  { id: 'ringan', name: 'PAJAK RINGAN', nameEn: 'LIGHT TAX', desc: 'Desa tidak membantu pemberontak. Kas kerajaan tipis: jurus lebih lambat pulih.', descEn: 'The villages do not aid the rebels. The treasury is thin: your art recovers more slowly.', effect: 'Gelombang 2: −1 musuh · jeda jurus +2 dtk', effectEn: 'Wave 2: −1 enemy · art cooldown +2s' },
  { id: 'sedang', name: 'PAJAK SEDANG', nameEn: 'MODERATE TAX', desc: 'Seperti biasa. Tidak ada yang berterima kasih, tidak ada yang bangkit.', descEn: 'As always. Nobody thanks you, nobody rises up.', effect: 'Tanpa efek', effectEn: 'No effect' },
  { id: 'berat', name: 'PAJAK BERAT', nameEn: 'HEAVY TAX', desc: 'Kas penuh: pasukan terlatih dan jurus cepat. Tapi desa yang kelaparan akan membuka pintu untuk musuh.', descEn: 'A full treasury: trained troops and a quick art. But a starving village will open its door to the enemy.', effect: '+1 musuh tiap gelombang · jeda jurus −3 dtk & pulih +10', effectEn: '+1 enemy each wave · art cooldown −3s & heal +10' },
];

export class Karta {
  constructor(game) {
    this.g = game;
    this.root = document.getElementById('karta');
    this.titleEl = document.getElementById('kartaTitle');
    this.subEl = document.getElementById('kartaSub');
    this.bodyEl = document.getElementById('kartaBody');
    this.pointsEl = document.getElementById('kartaPoints');
    this.btn = document.getElementById('kartaBtn');
    this.labor = {};
    this.tax = null;
    this.resolve = null;
    this.btn.addEventListener('click', () => this.confirm());
  }

  t(id, lang = 'ID') {
    const dict = {
      ID: {
        title: 'KARTA · MEMBANGUN KOTA',
        sub: 'Tiga ribu tenaga kerja, tiga proyek, satu tahun sebelum pasukan bergerak. Tidak ada yang bisa dibangun dua kali.',
        laborLabel: (used, total) => `TENAGA KERJA — ${used} / ${total}`,
        taxLabel: 'TARIKAN PAJAK',
        btn: 'MULAI PEMBANGUNAN',
        need: (n) => `SISA ${n} TENAGA KERJA`,
        taxNeed: 'PILIH PAJAK',
      },
      EN: {
        title: 'KARTA · BUILDING THE CAPITAL',
        sub: 'Three thousand workers, three projects, one year before the army moves. Nothing gets built twice.',
        laborLabel: (used, total) => `LABOUR — ${used} / ${total}`,
        taxLabel: 'TAX LEVEL',
        btn: 'BEGIN CONSTRUCTION',
        need: (n) => `${n} LABOUR LEFT`,
        taxNeed: 'CHOOSE TAX',
      },
    };
    return dict[lang][id];
  }

  open(lang = 'ID', total = 3) {
    this.lang = lang;
    this.total = total;
    this.labor = {};
    this.tax = null;
    this.titleEl.textContent = this.t('title', lang);
    this.subEl.textContent = this.t('sub', lang);
    this.bodyEl.innerHTML = '';
    this.pointsEl.textContent = this.t('laborLabel', lang)(0, total);
    this.btn.disabled = true;
    this.btn.textContent = this.t('need', lang)(total);

    // ---- proyek ----
    const wrap = document.createElement('div');
    wrap.className = 'post';

    const cards = document.createElement('div');
    cards.className = 'cards';
    PROJECTS.forEach((p) => {
      const el = document.createElement('div');
      el.className = 'ccard';
      el.dataset.project = p.id;
      el.innerHTML = `<b>${lang === 'ID' ? p.name : p.nameEn}</b><small>${lang === 'ID' ? p.desc : p.descEn}</small><em>${lang === 'ID' ? p.perPoint : p.perPointEn}</em><i class="pts">0</i>`;
      el.addEventListener('click', () => {
        if (this.used() >= this.total) return;
        this.labor[p.id] = (this.labor[p.id] || 0) + 1;
        this.refresh(cards);
      });
      // klik kanan / klik pada tanda minus mengurangi
      el.addEventListener('contextmenu', (ev) => {
        ev.preventDefault();
        if (this.labor[p.id]) {
          this.labor[p.id] -= 1;
          if (!this.labor[p.id]) delete this.labor[p.id];
          this.refresh(cards);
        }
      });
      cards.appendChild(el);
    });
    wrap.appendChild(cards);

    // ---- pajak ----
    const taxWrap = document.createElement('div');
    taxWrap.className = 'post';
    const tname = document.createElement('div');
    tname.className = 'postName';
    tname.textContent = this.t('taxLabel', lang);
    taxWrap.appendChild(tname);
    const tcards = document.createElement('div');
    tcards.className = 'cards';
    TAXES.forEach((t) => {
      const el = document.createElement('div');
      el.className = 'ccard';
      el.dataset.tax = t.id;
      el.innerHTML = `<b>${lang === 'ID' ? t.name : t.nameEn}</b><small>${lang === 'ID' ? t.desc : t.descEn}</small><em>${lang === 'ID' ? t.effect : t.effectEn}</em>`;
      el.addEventListener('click', () => {
        tcards.querySelectorAll('.ccard').forEach((x) => x.classList.remove('sel'));
        el.classList.add('sel');
        this.tax = t.id;
        this.refresh(cards);
      });
      tcards.appendChild(el);
    });
    taxWrap.appendChild(tcards);

    this.bodyEl.appendChild(wrap);
    this.bodyEl.appendChild(taxWrap);
    this.cardsEl = cards;

    this.root.classList.add('on');
    try { this.g.sfx.gong(); } catch (e) { /* audio belum siap */ }
    return new Promise((res) => { this.resolve = res; });
  }

  used() {
    return Object.values(this.labor).reduce((a, b) => a + b, 0);
  }

  refresh(cards) {
    if (cards) cards.querySelectorAll('.ccard').forEach((el) => {
      const n = this.labor[el.dataset.project] || 0;
      const pts = el.querySelector('.pts');
      if (pts) pts.textContent = n ? '●'.repeat(n) : '0';
      el.classList.toggle('sel', n > 0);
    });
    const left = this.total - this.used();
    this.pointsEl.textContent = this.t('laborLabel', this.lang)(this.used(), this.total);
    const ready = left <= 0 && !!this.tax;
    this.btn.disabled = !ready;
    this.btn.textContent = left > 0 ? this.t('need', this.lang)(left) : (this.tax ? this.t('btn', this.lang) : this.t('taxNeed', this.lang));
  }

  confirm() {
    if (this.btn.disabled) return;
    this.root.classList.remove('on');
    const out = { labor: { ...this.labor }, tax: this.tax };
    const res = this.resolve;
    this.resolve = null;
    if (res) res(out);
  }
}
