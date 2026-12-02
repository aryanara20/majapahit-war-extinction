// src/court.js — adegan NON-TEMPUR: Balai Keraton, menunjuk pejabat kerajaan.
// Pilihan pemain memberi efek nyata pada pertarungan berikutnya.

export const POSTS = [
  {
    id: 'patih',
    name: 'PATIH AMANGKUBHUMI',
    nameEn: 'CHIEF MINISTER',
    sub: 'tangan kanan raja · mengurus negara saat raja tidak ada',
    subEn: 'the king\'s right hand · runs the realm when the king is away',
    candidates: [
      {
        id: 'nambi', name: 'NAMBI',
        desc: 'Cerdik, sabar, tahu urusan pajak dan kanal. Tidak disukai tentara.',
        descEn: 'Clever, patient, at home with taxes and canals. The soldiers dislike him.',
        effect: 'Pulih +20 darah tiap gelombang selesai',
        effectEn: 'Restore +20 HP at the end of every wave',
      },
      {
        id: 'ranggalawe', name: 'RANGGALAWE',
        desc: 'Pahlawan Hutan Tarik. Kasar, keras, tapi berjasa besar. Ia merasa berhak.',
        descEn: 'Hero of Tarik Forest. Rough, hard, and greatly owed. He believes he is owed.',
        effect: 'Ranggalawe jadi ragu → darahnya -20% saat duel',
        effectEn: 'Ranggalawe hesitates → −20% HP in the duel',
      },
      {
        id: 'wiraraja', name: 'ARYA WIRARAJA',
        desc: 'Bupati Madura. Licik dan berpengalaman; bisa menahan bupati lain agar tidak ikut memberontak.',
        descEn: 'Regent of Madura. Cunning and experienced; can keep other regents from joining the revolt.',
        effect: 'Gelombang pertama: 1 musuh lebih sedikit',
        effectEn: 'First wave: one enemy fewer',
      },
    ],
  },
  {
    id: 'senopati',
    name: 'SENOPATI',
    nameEn: 'WARLORD',
    sub: 'panglima perang · memimpin pasukan di medan',
    subEn: 'field commander · leads the troops in battle',
    candidates: [
      {
        id: 'sora', name: 'LEMBU SORA',
        desc: 'Setia pada raja, bukan pada siapa pun yang berkuasa. Tak pernah mundur.',
        descEn: 'Loyal to the king, not to whoever holds power. Never retreats.',
        effect: 'Jurus Tebasan: jeda 12 → 8 detik',
        effectEn: 'Cleave art: cooldown 12 → 8 seconds',
      },
      {
        id: 'anabrang', name: 'KEBO ANABRANG',
        desc: 'Veteran ekspedisi Pamalayu. Tubuhnya penuh bekas luka, napasnya panjang.',
        descEn: 'Veteran of the Pamalayu expedition. Covered in scars, long of breath.',
        effect: 'Tenaga pulih 30% lebih cepat',
        effectEn: 'Stamina recovers 30% faster',
      },
    ],
  },
];

export class Court {
  constructor(game) {
    this.g = game;
    this.root = document.getElementById('court');
    this.titleEl = document.getElementById('courtTitle');
    this.subEl = document.getElementById('courtSub');
    this.bodyEl = document.getElementById('courtBody');
    this.btn = document.getElementById('courtBtn');
    this.reset();
    this.btn.addEventListener('click', () => this.confirm());
  }

  reset() {
    this.picked = {};
    this.resolve = null;
  }

  t(id, lang = 'ID') {
    const dict = {
      ID: {
        title: 'BALAI KERATON · MENUNJUK PEJABAT',
        sub: 'Setiap jabatan yang kau berikan hari ini akan menagih balasannya di medan perang.',
        btn: 'TETAPKAN',
        need: 'PILIH KEDUA JABATAN',
      },
      EN: {
        title: 'COURT HALL · APPOINT YOUR OFFICERS',
        sub: 'Every office you grant today will send its bill on the battlefield.',
        btn: 'CONFIRM',
        need: 'CHOOSE BOTH OFFICES',
      },
    };
    return dict[lang][id];
  }

  /** Buka adegan. Mengembalikan {patih, senopati} */
  open(lang = 'ID') {
    this.reset();
    this.lang = lang;
    this.titleEl.textContent = this.t('title', lang);
    this.subEl.textContent = this.t('sub', lang);
    this.btn.textContent = this.t('need', lang);
    this.btn.disabled = true;
    this.bodyEl.innerHTML = '';

    POSTS.forEach((post) => {
      const wrap = document.createElement('div');
      wrap.className = 'post';
      const nm = document.createElement('div');
      nm.className = 'postName';
      nm.innerHTML = lang === 'ID'
        ? `${post.name} <i>— ${post.sub}</i>`
        : `${post.nameEn} <i>— ${post.subEn}</i>`;
      wrap.appendChild(nm);

      const cards = document.createElement('div');
      cards.className = 'cards';
      post.candidates.forEach((c) => {
        const el = document.createElement('div');
        el.className = 'ccard';
        el.dataset.post = post.id;
        el.dataset.cand = c.id;
        el.innerHTML = `<b>${c.name}</b><small>${lang === 'ID' ? c.desc : c.descEn}</small><em>${lang === 'ID' ? c.effect : c.effectEn}</em>`;
        el.addEventListener('click', () => {
          cards.querySelectorAll('.ccard').forEach((x) => x.classList.remove('sel'));
          el.classList.add('sel');
          this.picked[post.id] = c.id;
          this.refreshBtn();
        });
        cards.appendChild(el);
      });
      wrap.appendChild(cards);
      this.bodyEl.appendChild(wrap);
    });

    this.root.classList.add('on');
    try { this.g.sfx.gong(); } catch (e) { /* audio belum siap */ }
    return new Promise((res) => { this.resolve = res; });
  }

  refreshBtn() {
    const ready = !!this.picked.patih && !!this.picked.senopati;
    this.btn.disabled = !ready;
    this.btn.textContent = ready ? this.t('btn', this.lang) : this.t('need', this.lang);
  }

  confirm() {
    if (this.btn.disabled) return;
    this.root.classList.remove('on');
    const out = { ...this.picked };
    const res = this.resolve;
    this.resolve = null;
    if (res) res(out);
  }
}
