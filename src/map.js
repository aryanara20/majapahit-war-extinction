// src/map.js — adegan NON-TEMPUR: BALAI PETA (rapat perang 1316)
// Pemain memilih urutan serangan. Setiap rencana mengubah pertarungan berikutnya.
// Sejarah mencatat urutannya: Pejarakan dulu, lalu Ganding, lalu Lamajang dikepung.

export const PLANS = [
  {
    id: 'pejarakan',
    name: 'PEJARAKAN DULU',
    nameEn: 'PEJARAKAN FIRST',
    sub: 'seperti tertulis dalam catatan perang',
    desc: 'Hancurkan benteng luar di Pejarakan, lalu Ganding, baru kepung Lamajang. Lambat, tetapi pasukanmu tidak pernah ditikam dari belakang.',
    descEn: 'Raze the outer fort at Pejarakan, then Ganding, then surround Lamajang. Slow, but your troops are never stabbed in the back.',
    effect: 'Gelombang 1: 1 musuh lebih sedikit · Darah Nambi +10% (pasukan intinya utuh)',
    effectEn: 'Wave 1: one enemy fewer · Nambi +10% HP (his core troops are intact)',
  },
  {
    id: 'ganding',
    name: 'GANDING DULU',
    nameEn: 'GANDING FIRST',
    sub: 'memotong jalan mundur',
    desc: 'Serang Ganding lebih dulu agar Nambi tidak bisa mundur ke selatan. Pejarakan akan menyerang sayapmu saat kau sibuk.',
    descEn: 'Strike Ganding first so Nambi cannot retreat south. Pejarakan will hit your flank while you are busy.',
    effect: 'Gelombang 2: +1 pemanah di menara · Darah Nambi −15% (ia terkejut)',
    effectEn: 'Wave 2: +1 tower archer · Nambi −15% HP (caught off guard)',
  },
  {
    id: 'kepung',
    name: 'KEPUNG LAMAJANG',
    nameEn: 'BESIEGE LAMAJANG',
    sub: 'tanpa membereskan benteng luar',
    desc: 'Langsung kepung pusatnya. Semua orang Lamajang akan bertahan sampai mati — dan mereka punya cukup alasan untuk itu.',
    descEn: 'Go straight for the centre. Every man in Lamajang will fight to the death — and they have reason enough.',
    effect: 'Tiap gelombang +1 musuh · Darah Nambi −30%',
    effectEn: 'Every wave: +1 enemy · Nambi −30% HP',
  },
];

export class WarMap {
  constructor(game) {
    this.g = game;
    this.root = document.getElementById('map');
    this.titleEl = document.getElementById('mapTitle');
    this.subEl = document.getElementById('mapSub');
    this.bodyEl = document.getElementById('mapBody');
    this.btn = document.getElementById('mapBtn');
    this.envoyEl = document.getElementById('mapEnvoy');
    this.envoyLabel = document.getElementById('mapEnvoyLabel');
    this.plan = null;
    this.resolve = null;
    this.btn.addEventListener('click', () => this.confirm());
  }

  t(id, lang = 'ID') {
    const dict = {
      ID: {
        title: 'BALAI PETA · RENCANA SERANGAN',
        sub: 'Peta ini digambar oleh orang yang ingin Nambi mati. Perhatikan baik-baik.',
        btn: 'BERANGKAT',
        need: 'PILIH SATU RENCANA',
        envoy: 'Kirim utusan lebih dulu — surat raja, bukan pedang.',
      },
      EN: {
        title: 'WAR TABLE · PLAN OF ATTACK',
        sub: 'This map was drawn by a man who wants Nambi dead. Look carefully.',
        btn: 'MARCH',
        need: 'CHOOSE ONE PLAN',
        envoy: 'Send an envoy first — a royal letter, not a blade.',
      },
    };
    return dict[lang][id];
  }

  open(lang = 'ID') {
    this.lang = lang;
    this.plan = null;
    this.titleEl.textContent = this.t('title', lang);
    this.subEl.textContent = this.t('sub', lang);
    this.btn.textContent = this.t('need', lang);
    this.btn.disabled = true;
    this.envoyEl.checked = false;
    this.envoyLabel.textContent = this.t('envoy', lang);
    this.bodyEl.innerHTML = '';

    const wrap = document.createElement('div');
    wrap.className = 'post';
    const nm = document.createElement('div');
    nm.className = 'postName';
    nm.innerHTML = lang === 'ID'
      ? 'URUTAN SERANGAN <i>— pilih satu</i>'
      : 'ORDER OF ATTACK <i>— choose one</i>';
    wrap.appendChild(nm);

    const cards = document.createElement('div');
    cards.className = 'cards';
    PLANS.forEach((p) => {
      const el = document.createElement('div');
      el.className = 'ccard';
      el.dataset.plan = p.id;
      el.innerHTML = `<b>${lang === 'ID' ? p.name : p.nameEn}</b><small>${lang === 'ID' ? p.desc : p.descEn}</small><em>${lang === 'ID' ? p.effect : p.effectEn}</em>`;
      el.addEventListener('click', () => {
        cards.querySelectorAll('.ccard').forEach((x) => x.classList.remove('sel'));
        el.classList.add('sel');
        this.plan = p.id;
        this.btn.disabled = false;
        this.btn.textContent = this.t('btn', lang);
      });
      cards.appendChild(el);
    });
    wrap.appendChild(cards);
    this.bodyEl.appendChild(wrap);

    this.root.classList.add('on');
    try { this.g.sfx.gong(); } catch (e) { /* audio belum siap */ }
    return new Promise((res) => { this.resolve = res; });
  }

  confirm() {
    if (this.btn.disabled) return;
    this.root.classList.remove('on');
    const out = { plan: this.plan, envoy: !!this.envoyEl.checked };
    const res = this.resolve;
    this.resolve = null;
    if (res) res(out);
  }
}
