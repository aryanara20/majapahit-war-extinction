// src/ngplus.js — NG+ "KRONIK": permainan kedua dengan cara baca yang berbeda.
// Tidak menambah kekuatan atau musuh yang lebih kuat; yang berubah adalah CATATAN.
// Penyalin 1527 sedang membandingkan dua salinan, dan salinan kedua menyebut hal lain.

export const NG_QUOTES = {
  I: {
    ID: 'Di pinggir halaman: "Salinan lain menulis dua belas orang di rawa itu, bukan sembilan."',
    EN: 'In the margin: "Another copy says twelve men in that marsh, not nine."',
  },
  I2: {
    ID: 'Di pinggir halaman: "Salinan lain menyebut gerbang itu dibuka dari dalam."',
    EN: 'In the margin: "Another copy says the gate was opened from inside."',
  },
  II: {
    ID: 'Di pinggir halaman: "Salinan lain menyebut tamu itu pulang dengan kapalnya sendiri, tanpa dibayar."',
    EN: 'In the margin: "Another copy says the guests sailed home on their own ships, unpaid."',
  },
  III: {
    ID: 'Di pinggir halaman: "Salinan lain menulis nama patih yang berbeda di tempat yang sama."',
    EN: 'In the margin: "Another copy puts a different name in the same sentence."',
  },
  IV: {
    ID: 'Di pinggir halaman: "Salinan lain menyebut pemberontakan itu selesai dalam sebelas hari."',
    EN: 'In the margin: "Another copy says the rebellion ended in eleven days."',
  },
  V: {
    ID: 'Di pinggir halaman: "Salinan lain menulis raja tidak pernah keluar dari kota."',
    EN: 'In the margin: "Another copy says the king never left the city."',
  },
  VI: {
    ID: 'Di pinggir halaman: "Salinan lain meringkas seluruh ekspedisi dalam satu kalimat."',
    EN: 'In the margin: "Another copy summarises the whole expedition in one sentence."',
  },
  VII: {
    ID: 'Di pinggir halaman: "Salinan lain menghapus seluruh Bubat, dan menyisakan satu baris kosong."',
    EN: 'In the margin: "Another copy deletes all of Bubat and leaves one blank line."',
  },
  VIII: {
    ID: 'Di pinggir halaman: "Salinan lain menyebut perang itu empat tahun, bukan dua."',
    EN: 'In the margin: "Another copy says the war lasted four years, not two."',
  },
  IX: {
    ID: 'Di pinggir halaman: "Salinan lain berhenti di tengah kalimat, dan tidak pernah dilanjutkan."',
    EN: 'In the margin: "Another copy stops mid-sentence and was never continued."',
  },
  HJ: {
    ID: 'Di pinggir halaman: "Salinan lain menulis malam itu cerah, tanpa setetes hujan pun."',
    EN: 'In the margin: "Another copy says that night was clear, without a single drop of rain."',
  },
  VI2: {
    ID: 'Di pinggir halaman: "Salinan lain menulis kota itu tidak pernah selesai dibangun. Tidak ada yang mencatat siapa yang menghentikannya."',
    EN: 'In the margin: "Another copy says the city was never finished. Nobody records who stopped building."',
  },
};

/** Babak selingan NG+: satu malam hujan yang tidak ada di naskah utama. */
export const NG_HUJAN = {
  banner: {
    num: { ID: 'SELINGAN', EN: 'INTERLUDE' },
    title: { ID: 'HUJAN DI JALAN TROWULAN', EN: 'RAIN ON THE ROAD TO TROWULAN' },
    date: { ID: 'JALAN UTARA · 1477', EN: 'NORTH ROAD · 1477' },
  },
  lines: {
    ID: [
      'Di pinggir naskah, dengan tinta yang berbeda: "Ada satu malam yang tidak dicatat di salinan pertama. Hujan, di jalan utara, tahun 1477."',
      'Tidak ada yang penting terjadi malam itu. Hanya hujan, kereta yang kehilangan roda, dan orang-orang yang memilih tetap di jalan meskipun tahu kota yang mereka tuju sudah tidak menunggu.',
    ],
    EN: [
      'In the margin, in a different ink: "There is one night the first copy does not record. Rain, on the north road, in 1477."',
      'Nothing important happens that night. Only rain, a cart missing a wheel, and people who choose to stay on the road even though they know the city ahead is no longer waiting.',
    ],
  },
};

export const NG_TITLE = {
  ID: { btn: 'NG+', sub: 'KRONIK KEDUA', note: 'Kau sudah menutup catatan sekali. Salinan kedua menyebut hal-hal yang berbeda.' },
  EN: { btn: 'NG+', sub: 'SECOND CHRONICLE', note: 'You have closed the record once. The second copy says different things.' },
};

/** baris prolog tambahan saat NG+ */
export function ngPrologue(run, lang = 'ID') {
  const n = Math.max(1, run || 1);
  if (lang === 'ID') {
    return `Penyalin itu punya salinan lain di depannya — salinan ke-${n} yang pernah ia pegang. Di beberapa halaman, dua versi itu tidak sepakat soal siapa yang selamat.`;
  }
  return `The copyist has another copy in front of him — the ${n}${n === 2 ? 'nd' : n === 3 ? 'rd' : 'th'} he has handled. On some pages the two versions disagree about who survived.`;
}
