# 10 — CATATAN STORY (NASKAH & KRONOLOGI)

> Dokumen ini adalah **catatan resmi cerita** yang sudah/akan diimplementasikan.
> Aturan: setiap adegan punya ID, tanggal, tempat, tokoh, fungsi desain, dan **catatan sejarah** (mana yang nyata, mana yang dramatisasi).
> Naskah dua bahasa (ID/EN) ada di `src/dialogue.js` — dokumen ini menyimpan versi Indonesia + catatan di baliknya.

---

## 0. Bingkai besar

| Lapis | Waktu | Isi |
|---|---|---|
| **Prolog** (belum dibuat) | 1527 | Dyah Wira Pamungkas membawa keris & catatan leluhur keluar dari Daha yang terbakar |
| **BABAK I** (sudah bisa dimainkan) | 1292–1293 | Rangga Wira: bertahan di Hutan Tarik → menggempur Gerbang Kediri |
| **BABAK II–IX** (rencana) | 1316–1527 | lihat `04-cerita-chapter.md` |

**Tema utama:** *imperium yang tidak bisa diselamatkan; yang bisa diselamatkan hanyalah ingatan.*
**Aturan naratif:** peristiwa kanon tidak berubah. Pemain mengubah **siapa yang selamat** dan **apa yang dikenang**.

---

## 1. Tokoh yang muncul di Babak I

| Tokoh | Status | Peran di babak ini |
|---|---|---|
| **Rangga Wira** | fiktif (pemain) | Bhayangkara muda, pengikut Raden Wijaya di pengasingan |
| **Arya Wiraraja** | **historis** | Bupati Madura, penasihat politik; arsitek aliansi dengan Yuan |
| **Raden Wijaya** | **historis** | Menantu Kertanegara; calon pendiri Majapahit |
| **Jenderal Shi Bi** | **historis** | Panglima ekspedisi Yuan (bersama Gao Xing & Yiku Mishi) |
| **Raden Ardharaja** | **historis** | Putra Jayakatwang — di sejarah justru membelot ke Raden Wijaya |
| **Tumenggung Surantika** | fiktif | Kepala Gerbang Kediri; komandan yang harus dibunuh |

---

## 2. BABAK I — BAGIAN 1: "HUTAN TARIK"

**Tempat:** rawa & hutan bakau Tarik, delta Brantas
**Tanggal:** 1292 (beberapa bulan setelah jatuhnya Singhasari)
**Arena:** `hutan` — lingkaran rawa, 5 obor, kabut tipis
**Durasi main:** ±6 menit

### Adegan S1-01 — "Kepala di dahan" (dialog pembuka)
| | |
|---|---|
| Tokoh | Arya Wiraraja, Rangga Wira |
| Isi | Patroli Kediri menemukan perkemahan; pondok dibakar, kepala juru taman dipancang di dahan. Wiraraja menantang Rangga untuk tidak lari. |
| Fungsi desain | Menjelaskan taruhan (bukan sekadar tanding) + memperkenalkan nada dewasa sejak 30 detik pertama |
| Kalimat kunci | *"Kalau kau mati hari ini, jangan mati dengan punggung menghadap mereka."* |

### Arena A1-1 — Gelombang 1 (3 prajurit Kediri)
- Datang dari 3 arah, jarak jauh, `enterDelay` bertahap.
- Tujuan: mengajarkan serang, kombo, dan bahwa musuh **menyala merah** sebelum menyerang.
- Musik: 72→88 BPM.

### Arena A1-2 — Gelombang 2 (3 prajurit + 1 pemanah)
- Sebelum gelombang: **arena menyempit** (radius 15,5 → 13,5), **1 obor padam**, kabut menebal.
- Subtitle: *"Kabut menutup jalan mundur."*
- Dialog pendek: prajurit Kediri mengolok; Rangga menjawab satu baris.
- Tujuan: mengajarkan memilih target (pemanah) & mengelola tenaga.

### Arena A1-3 — Duel: **Raden Ardharaja** (190 HP, fase 2 di 50%)
- Kartu boss + auman + musik 128 BPM.
- Fase 2: serangan tak-bisa-diblok lebih sering, tempo lebih cepat.
- Kemenangan: dialog penutup.

### Adegan S1-02 — "Pinjam pedang orang asing" (dialog penutup)
| | |
|---|---|
| Tokoh | Arya Wiraraja, Rangga Wira |
| Isi | Wiraraja: Kediri akan mengirim sepuluh patroli lagi. Di pesisir ada kapal asing menuntut upeti. Ia hendak **memakai** mereka untuk merobohkan gerbang Kediri. |
| Fungsi desain | Menjembatani ke arena 2 dan menanam benih konflik Babak II (mengusir tamu asing) |
| Catatan sejarah | Raden Wijaya memang bersekutu dengan ekspedisi Yuan untuk menghancurkan Jayakatwang, lalu berbalik mengusir mereka (1293). |

---

## 3. BABAK I — BAGIAN 2: "GERBANG KEDIRI"

**Tempat:** gerbang kota Kediri/Daha — koridor sempit di antara dua tembok bata
**Tanggal:** 1293, sebelum serangan terakhir ke Kediri
**Arena:** `gerbang` — koridor 10×20 unit, tembok bata dua sisi, gapura + menara, 8 obor, bara api
**Durasi main:** ±7 menit

### Adegan S1-03 — "Tamu yang meminjamkan kuda"
| | |
|---|---|
| Tokoh | Arya Wiraraja, Jenderal Shi Bi, Raden Wijaya, Rangga Wira |
| Isi | Shi Bi menuntut kota dibuka "atau kami buka sendiri". Wijaya: "Buka gerbangnya, biarkan prajuritku yang pertama masuk." Rangga (dalam hati): *"Kau memakai orang asing untuk merebut rumahmu. Ingat harga ini."* |
| Fungsi desain | Menaruh pemain di posisi yang **tidak sepenuhnya benar** — tema yang berlanjut sampai Bubat (1357) |

### Arena A2-1 — Gelombang 1 (4 prajurit dari dalam gerbang)
- Ruang sempit → pemain harus memakai **tembok sebagai pelindung** dan tidak bisa mengelak ke samping jauh.
- Tujuan: mengajarkan bahwa arena bisa memaksa gaya main bertahan.

### Arena A2-2 — Gelombang 2 (2 pemanah **di atas tembok** + 3 prajurit)
- Pemanah menembak dari ketinggian (tidak bisa dijangkau pedang). Setelah 9 detik atau setelah prajurit darat habis, mereka **turun** dan ikut bertarung.
- Sebelum gelombang: arena menyempit (koridor 10,6 → ±8,6 lebar) + **2 obor padam**.
- Dialog: Tumenggung Surantika mengolok dari tembok tentang tengkorak raja.
- Tujuan: tekanan dua lapis (jarak + darat) — inilah puncak "menegangkan" di Babak I.

### Arena A2-3 — Duel: **Tumenggung Surantika** (235 HP)
- Fase 2 (50%): memanggil **2 pengawal** (escalation) + subtitle "Dia memanggil pengawalnya!"
- Tujuan: membuat pemain bertahan hidup dengan HP sisa dari dua gelombang sebelumnya.

### Adegan S1-04 — "Gerbang terbuka"
| | |
|---|---|
| Tokoh | Surantika, Raden Wijaya, Shi Bi, Wiraraja |
| Isi | Wijaya menolak membunuh Surantika karena butuh penunjuk jalan ke istana. Shi Bi: "Kota ini milik kami sekarang." Wiraraja berbisik: *"Besok, tamu kita yang jadi gerbang berikutnya."* |
| Fungsi desain | Menutup Babak I dengan **kemenangan yang terasa pahit**, bukan kemenangan bersih |


---

## 3b. BABAK II — "TAMU YANG TIDAK MAU PULANG"

**Tempat:** pesisir Tuban — kemah pasukan Yuan yang menunggu kapal
**Tanggal:** 1293, beberapa minggu setelah Kediri jatuh
**Arena:** `pantai` — pasir terbuka, pagar bambu, kemah, peti jarahan, api unggun, jung berlabuh
**Durasi main:** ±7 menit
**Mekanik baru:** **prajurit berzirah** — serangan ringan hanya 50% masuk (memantul + percikan), serangan berat/cleave hampir penuh. Pemanah tidak ada; tekanannya dari jumlah & zirah.

### Adegan S2-01 — "Tamu yang tidak mau pulang"
| | |
|---|---|
| Tokoh | Arya Wiraraja, Raden Wijaya, Rangga Wira |
| Isi | Yuan menghitung jarahan dan menagih upeti atas kota yang mereka ikut bakar. Wijaya takut disebut pengkhianat karena sudah berjanji kepada mereka. Wiraraja: *"Dunia menyebut orang yang menang dengan nama yang dia pilih sendiri."* |
| Fungsi desain | Membalik posisi moral: dari "meminjam pedang asing" (Babak I) menjadi "mengusir tamu" — persis pola sejarah 1293 |

### Arena B2-1 — Gelombang 1 (3 prajurit Yuan berzirah)
- Pemain dipaksa sadar bahwa kombo ringan tidak cukup → **pakai serangan berat**.
- Umpan balik: percikan & suara logam, bukan darah.

### Arena B2-2 — Gelombang 2 (4 prajurit Yuan, mengepung dari dua sisi)
- Sebelum gelombang: 1 obor/api unggun padam + arena menyempit.
- Dialog: prajurit Yuan mengolok ("kau bahkan tidak punya raja yang hidup") — Rangga: *"Belum. Itu sebabnya aku masih di sini."*

### Arena B2-3 — Duel: **Zhang Baihu** (230 HP, berzirah, fase 2 memanggil 2 prajurit Yuan)
- Fiktif, pangkat "perwira penjaga kapal".
- Kalimat kunci: *"Aku akan menulis surat kepada kaisarku: tanah ini tidak layak ditaklukkan — hanya layak dibakar."*

### Adegan S2-04 — "Majapahit berdiri"
| | |
|---|---|
| Tokoh | Zhang Baihu (sekarat), Arya Wiraraja, Raden Wijaya |
| Isi | Kapal Yuan pergi. Wijaya: *"Maka aku harus jadi raja sebelum mereka kembali."* Wiraraja: *"Kemenangan selalu ditagih, anak muda."* |
| Kartu penutup | **MAJAPAHIT BERDIRI — 10 November 1293 · Penobatan Raden Wijaya sebagai Sri Kertarajasa Jayawardhana** |
| Catatan sejarah | ✅ Tanggal penobatan sesuai sumber (15 Kārtika 1215 Śaka) |

---

## 3c. Catatan tambahan sejarah — Babak II

| Peristiwa | Nyata? | Keterangan |
|---|---|---|
| Pasukan Yuan membantu menghancurkan Kediri (1293) | ✅ | ekspedisi Shi Bi/Gao Xing/Yiku Mishi |
| Wijaya berbalik menyerang & mengusir Yuan | ✅ | setelah Kediri jatuh; Yuan kembali ke kapal |
| Penobatan Wijaya 10 Nov 1293 | ✅ | awal Kemaharajaan Majapahit |
| Zhang Baihu & perwira penjaga kapal | ❌ | fiktif — supaya tidak menaruh kekejaman pada nama tokoh nyata |
| Zirah baja "kebal pedang ringan" | ⚠️ | dilebih-lebihkan untuk kepentingan mekanik (tetap dijelaskan lewat visual) |


---

## 3d. BABAK III — "KERIS UNTUK SAHABAT"

**Tempat:** Alun-alun Trowulan yang masih dibangun (bata merah setengah jadi)
**Tanggal:** 1295 — dua tahun setelah penobatan Raden Wijaya
**Arena:** `alun` — lantai bata, dinding kota bertingkat yang belum selesai, 3 perancah bambu, gerobak bata, tiang pancang, kanal, 6 obor, kabut coklat gelap
**Durasi main:** ±8 menit
**Mekanik baru:**
1. **Prajurit bertombak (lancer)** — sebelum menyerang ia berlari menerjang lurus (dash ±13 unit/detik, 0,26 detik). Tidak bisa membelok. Elak ke **samping**, jangan ke belakang; sesudah menerjang ia butuh waktu pulih (jendela serangan balik).
2. **Pemanah di perancah** — berdiri di atas bangunan setinggi 3,25 unit, tidak bisa dicapai pedang. Harus ditembak jatuh dulu (atau tunggu mereka turun setelah 11 detik).
3. **Ranggalawe (240 HP, fase 2 di 50%)** — memakai keris bergelombang, bukan tombak; lompatan & tebasan lebih cepat dari bos sebelumnya.

### Adegan S3-00 — "Kota yang belum selesai" (cutscene pembuka babak)
| | |
|---|---|
| Tokoh | narator, Rangga Wira (dalam gambar) |
| Isi | Dua tahun setelah 1293: rawa sudah menjadi kota — bata merah, kanal, perancah yang belum diturunkan. "Dan di kota yang baru setengah jadi, sudah ada orang yang merasa tidak dibayar." |
| Visual | kamera sinematik menyapu alun-alun, letterbox, teks narasi, lalu **banner BABAK III / KERIS UNTUK SAHABAT / ALUN-ALUN TROWULAN · 1295** dengan gong |
| Fungsi desain | menunjukkan bahwa Majapahit **dibangun**, bukan muncul begitu saja — sekaligus memasang nada bahwa yang runtuh nanti adalah bangunan yang sama |

### Adegan S3-01 — "Ranggalawe memberontak" (dialog)
| | |
|---|---|
| Tokoh | Arya Wiraraja, Raden Wijaya, Rangga Wira |
| Isi | Ranggalawe — orang yang membuka Hutan Tarik, yang membunuh Sagara Winotan di gerbang timur Kediri, yang berperang bersama pasukan asing — menuntut jabatan **rakryan patih** untuk Lembu Sora, bukan untuk Nambi. Ditolak. Ia pulang ke Tuban dan mengangkat senjata. |
| Kalimat kunci | Wiraraja: *"Ia bukan pemberontak, Paduka. Ia orang yang merasa tidak dibayar."* |
| Fungsi desain | perang saudara pertama: darah pertama Majapahit tertumpah oleh tangan orang yang membangunnya |
| Sumber | Pararaton; Kidung Panji Wijayakrama; Kidung Ranggalawe |

### Adegan S3-02 — "Balai Keraton": MENUNJUK PEJABAT (non-tempur)
| | |
|---|---|
| Tokoh | Rangga Wira (bertindak atas nama raja), Nambi, Ranggalawe, Arya Wiraraja, Lembu Sora, Kebo Anabrang |
| Isi | Sebelum pasukan bergerak, Wira harus mengisi dua kursi kosong: **Patih Amangkubhumi** dan **Senopati**. Lima nama, dua kursi — tidak ada pilihan yang bersih. |
| Pilihan → efek nyata di pertarungan | Nambi: pulih **+20 HP** tiap gelombang · Ranggalawe (dipilih sebagai patih, bukan diberontak): ia ragu → **HP bos −20%** · Wiraraja: **gelombang 1 dikurangi 1 musuh** (ia menahan bupati lain) · Lembu Sora: jeda jurus **12 → 8 detik** · Kebo Anabrang: **tenaga pulih 30% lebih cepat** |
| Fungsi desain | game tidak lagi hanya "dialog → battle": keputusan administratif di keraton mengubah angka di medan perang, dan mencerminkan sebab pemberontakan (kursi yang tidak diberikan) |
| Catatan sejarah | kelima tokoh nyata; jabatan patih & senopati nyata; efek mekanis adalah dramatisasi |

### Arena B3-1 — Gelombang 1 (2 prajurit bertombak + 1 prajurit pedang)
- Prajurit Tuban berseragam zaitun-emas — berbeda dari merah Kediri dan abu Yuan.
- Tujuan: mengajarkan bahwa lawan yang menerjang **tidak bisa dihindari dengan mundur**.

### Arena B3-2 — Gelombang 2 (5 musuh: 2 pemanah di perancah + 2 prajurit + 1 lancer)
- Sebelum gelombang: arena menyempit, **1 obor padam**, kabut menebal.
- Subtitle: *"Tombak melesat lurus. Elak ke samping, bukan ke belakang."*
- Tujuan: memaksa pemain memilih prioritas — pemanah di ketinggian atau lancer di tanah.

### Arena B3-3 — Duel: **RANGGALAWE** (240 HP, fase 2 di 50%)
- Memanggil 2 prajurit bertombak pada fase 2.
- Kalimat kunci: *"Aku membuka hutan ini supaya Majapahit bisa berdiri. Aku hanya minta satu kursi."*
- Penutup: tewas di sungai (dalam game: di alun-alun; lokasi asli Sungai Tambak Beras, Jombang — disederhanakan).

### Adegan S3-04 — "Keris untuk sahabat" (dialog penutup + cutscene)
| | |
|---|---|
| Isi | Ranggalawe mati, bukan oleh raja, tapi oleh orang-orang yang dulu sebarisan. Kerisnya diambil. Wira diberi tugas mengingat namanya. |
| Tema | tidak ada kemenangan. Yang menang hanya kebiasaan lama: memberi kursi kepada orang yang berjasa, lalu mencabutnya. |
| Cutscene penutup | "Tahun 1295. Majapahit belajar sesuatu yang tidak akan pernah ia lupakan: kawan seperjuangan bisa menjadi musuh pertama." → layar akhir |
| Catatan sejarah | ✅ nama, jabatan, sebab, dan urutan peristiwa sesuai Pararaton/Kidung; lokasi & jumlah pasukan disederhanakan |

---

## 3e. Catatan tambahan sejarah — Babak III

| Peristiwa | Nyata? | Keterangan |
|---|---|---|
| Ranggalawe putra Arya Wiraraja | ⚠️ | Kidung Panji Wijayakrama & Kidung Ranggalawe menyebut demikian; Pararaton menyebut Wiraraja ayah Nambi. Dipakai versi Kidung (lebih dramatis) |
| Ranggalawe ikut membuka Hutan Tarik 1292 | ✅ | bersama Raden Wijaya di pengasingan |
| 27 kuda dari Sumbawa | ✅ | asal julukan "Rangga" (kuda) menurut sebagian tafsir |
| Membunuh Sagara Winotan (benteng timur Kediri) | ✅ | 1293 |
| Diangkat Bupati Tuban | ✅ | 12 Nov 1293 — kini hari jadi Kota Tuban |
| Menuntut rakryan patih untuk Lembu Sora (bukan Nambi) | ✅ | pemicu pemberontakan |
| Perang di Sungai Tambak Beras, Jombang | ✅ | Ranggalawe melukai kuda Nambi; diserang dari tiga arah |
| Mati dicekik Kebo Anabrang di tengah sungai | ✅ | disusul Lembu Sora menebas Anabrang dari belakang |
| Lokasi pertempuran | ⚠️ | disederhanakan menjadi alun-alun Trowulan yang sedang dibangun |
| Serangan menerjang (dash) & pemanah di perancah | ⚠️ | mekanik permainan, bukan catatan sejarah |
| Balai Keraton/penunjukan patih sebagai adegan | ⚠️ | dramatized: proses politiknya nyata, rapat & pilihannya disusun untuk permainan |

---

## 3f. BABAK IV — "PETA UNTUK LAMAJANG"

**Tempat:** Benteng darurat Nambi di Pejarakan, Lamajang (Lumajang, Jawa Timur)
**Tanggal:** 1316 — tujuh tahun setelah Raden Wijaya wafat (1309)
**Arena:** `pejarakan` — tanah berlumpur, pagar bambu runcing, parit, dua menara pengawas, tenda pasukan, gapura yang sudah rusak sebelum perang dimulai, unggun di tengah
**Durasi main:** ±8 menit
**Mekanik baru:**
1. **Prajurit berperisai (`lamajang`, `pengawal`)** — perisai tinggi menutup badan. Serangan **ringan dari depan** hanya masuk 22%; **serangan berat dari depan** menghantam perisai dan membuatnya terbuka (stagger 0,85 dtk); serangan dari **samping/belakang** masuk penuh. Jadi jawabannya bukan "pukul lebih keras", tapi **berputar**.
2. **Pemanah di menara** — duduk di dek setinggi 3,15 unit, tidak bisa dijangkau pedang sampai mereka turun.

### Adegan S4-00 — "Benteng yang dibangun karena takut" (cutscene pembuka babak)
| | |
|---|---|
| Isi | Lamajang 1316: pagar bambu, parit, asap. "Sebuah benteng yang dibangun bukan untuk menyerang, tapi karena seseorang takut." Lalu: "Di dalamnya seorang patih yang membunuh Kebo Rubuh supaya Majapahit bisa berdiri — dan sekarang harus dibuktikan sebagai pengkhianat." |
| Visual | kamera menyapu benteng dari luar, lalu close-up ke dalam; banner **BABAK IV / PETA UNTUK LAMAJANG / BENTENG PEJARAKAN · 1316** |

### Adegan S4-01 — "Laporan" (dialog)
| | |
|---|---|
| Tokoh | Sri Jayanagara, Mahapati (Dyah Halayuda), Rangga Wira |
| Isi | Nambi tidak kembali dari Lamajang: ayahnya wafat, ia memperbaiki benteng. Halayuda membacakan laporan yang menuduhnya menyiapkan pemberontakan. Jayanagara ragu — ia ingat Nambi-lah yang membunuh Kebo Rubuh pada 1293 — lalu memerintahkan: *"Bawa dia kembali. Hidup, kalau bisa."* Halayuda menjawab: *"Tentu, Paduka. Hidup, kalau bisa."* |
| Kalimat kunci | Wira: *"Aku tidak mendengar satu pun bukti dalam laporan itu."* — Halayuda: *"Kau tidak perlu mendengar bukti, Wira. Kau hanya perlu mendengar perintah."* |
| Fungsi desain | memperlihatkan bahwa babak ini bukan perang melawan penjajah, tapi melawan **laporan** |
| Sumber | Pararaton; Nagarakretagama; Kidung Sorandaka |

### Adegan S4-02 — "BALAI PETA": RENCANA SERANGAN (non-tempur)
| | |
|---|---|
| Tokoh | Rangga Wira (memegang siasat), peta dari Halayuda |
| Isi | Peta perang digelar. Pemain memilih **urutan serangan** — persis tiga pilihan yang dikenal dari catatan: membereskan benteng luar dulu, memotong jalan mundur, atau langsung mengepung. Ada juga pilihan **mengirim utusan** (surat raja) sebelum pedang. |
| Pilihan → efek nyata | **PEJARAKAN DULU** (setia sejarah): gelombang 1 −1 musuh, darah Nambi **+10%** · **GANDING DULU**: gelombang 2 **+1 pemanah**, darah Nambi **−15%** · **KEPUNG LAMAJANG**: tiap gelombang **+1 musuh**, darah Nambi **−30%** · **Kirim utusan**: pulih **+10 darah** tiap gelombang |
| Fungsi desain | adegan non-tempur kedua yang berbeda rasanya dari Balai Keraton: di Babak III kau memilih **orang**, di Babak IV kau memilih **urutan** — dan peta itu sendiri digambar oleh orang yang ingin Nambi mati |
| Catatan sejarah | urutan Pejarakan → Ganding → Lamajang tercatat; peta & rapatnya dramatisasi |

### Arena B4-1 — Gelombang 1 (3 prajurit berperisai Lamajang)
- Prajurit Lamajang berseragam hijau-laut dengan perisai kayu tinggi.
- Tujuan: mengajarkan bahwa 22% lebih baik daripada 0% — **berputar**, bukan menghantam.
- Dialog pendek sebelum gelombang 2: perwira Lamajang berteriak bahwa Nambi hanya mengurus makam ayahnya; Wira menjawab *"Aku percaya."* — *"Lalu kenapa kau tetap menyerang?"* — *"Karena aku juga hanya mendengar perintah."*

### Arena B4-2 — Gelombang 2 (5 musuh: 2 pemanah di menara + 2 prajurit + 1 pengawal)
- Arena menyempit, satu obor padam.
- Pengawal Nambi (`pengawal`) lebih tebal: 72 HP, perisai lebih rapat.

### Arena B4-3 — Duel: **NAMBI** (250 HP, fase 2 di 50%)
- Memakai keris + perisai: serangan ringan frontal hampir habis — pemain harus menyerang dari samping atau memakai serangan berat.
- Fase 2: memanggil **2 pengawal**.
- Kalimat kunci: *"Tahun 1293 aku membunuh Kebo Rubuh supaya Wijaya bisa jadi raja. Aku yang menulis nama pejabat pertama di prasasti itu. Namaku."* … *"Siapa yang memberontak, Wira: yang membangun, atau yang takut pada yang membangun?"* — Wira: *"Aku tidak diberi hak menjawab itu."* — Nambi: *"Benar. Kau hanya diberi tombak."*

### Adegan S4-04 — "Laporan yang harus masuk akal" (penutup + cutscene)
| | |
|---|---|
| Isi | Nambi sekarat meminta Wira tidak membiarkan Halayuda menulis laporannya: *"Bentengku harus runtuh supaya ceritanya masuk akal."* Lalu datang kabar: **Arya Wiraraja wafat di Lamajang pada tahun yang sama**. Halayuda: *"Artinya sekarang tinggal kita. Kau akan menyukai masa itu."* |
| Penutup naratif | Ra Semi — satu-satunya yang lolos — lari ke timur dan bergabung dengan Ra Kuti; tiga tahun kemudian mereka masuk ke istana dan raja lari dengan hanya seorang pengawal bernama Gajah Mada. |
| Catatan sejarah | ✅ kematian Nambi & keluarganya, tahun 1316, peran Mahapati, wiraraja wafat 1316, Ra Semi lolos ke Kuti |

---

## 3g. Catatan tambahan sejarah — Babak IV

| Peristiwa | Nyata? | Keterangan |
|---|---|---|
| Raden Wijaya wafat 1309; Jayanagara naik takhta | ✅ | Pararaton |
| Nambi = rakryan patih pertama Majapahit | ✅ | Prasasti Kudadu (1294) & Penanggungan (1296) menyebut Rakryan Patih Mpu Tambi |
| Nambi membunuh Kebo Rubuh (1293) | ✅ | Pararaton |
| Nambi menjadi penguasa Lamajang (1300–1316) | ✅ | setelah mundur dari jabatan patih |
| Nambi pergi ke Lamajang karena ayahnya sakit lalu wafat | ✅ | Kidung Sorandaka (ayah: Pranaraja); versi lain: Arya Wiraraja |
| Fitnah Mahapati / Dyah Halayuda | ✅ | Pararaton; Nagarakretagama menyebut "Nambi difitnah" |
| Halayuda jadi patih setelah Nambi | ✅ | Prasasti Sidateka 1323 |
| Urutan serangan Pejarakan → Ganding → Lamajang | ✅ | Kakawin/ kidung & historiografi modern |
| Nambi gugur di bentengnya (desa Rabut Buhayabang) dikeroyok para panglima | ✅ | Pararaton menyebut Jabung Tarewes, Lembu Peteng, Ikal-Ikalan Bang |
| Seluruh keluarga Nambi tewas | ✅ | Pararaton |
| Arya Wiraraja wafat 1316 | ✅ | dalam tahun yang sama dengan Nambi |
| Ra Semi lolos, bergabung dengan Ra Kuti | ✅ | pemberontakan Ra Semi 1318, Ra Kuti 1319 |
| Siapa yang memimpin penumpasan | ⚠️ | Pararaton: Mahapati · Nagarakretagama: Jayanagara sendiri. Game memakai versi Pararaton (Halayuda di balik peta), tetapi menyebut perintah raja |
| Dialog, peta, dan angka (HP, jumlah pasukan) | ❌ | dramatisasi untuk permainan |
| Mekanik perisai & menara | ⚠️ | dramatisasi mekanis, bukan catatan sejarah |

---

## 3h. BABAK V — "MALAM KETIKA RAJA MELARIKAN DIRI"

**Tempat:** Istana Trowulan (halaman pendopo), malam
**Tanggal:** 1319 — tiga tahun setelah Lamajang
**Arena:** `istana` — lantai bata, pendopo bertiang kayu dengan atap sirap bertingkat, singgasana kosong, gapura candi bentar, dua arca dwarapala, umbul-umbul, bara sisa kebakaran
**Durasi main:** ±8 menit
**Mekanik baru:**
1. **Dharmaputra** — pengawal istana: cepat (3,15 u/dtk) dan **menangkis 22% serangan ringan** (kilatan logam, bukan darah). Jawabannya: kombo berat atau jurus.
2. **Pembakar** — melempar **kendi api**. Ledakan meninggalkan **bara di tanah selama 6 detik**; berdiri di dalamnya menguras 5 darah setiap 0,55 detik. Medan perangnya sendiri yang berubah jadi berbahaya.
3. **Fase 2 Ra Kuti** — ia **membakar pendopo**: tiga titik api muncul di dalam bangunan, jadi ruangan yang tadinya tempat berteduh berubah jadi perangkap.

### Adegan S5-00 — "Istana yang dua kali terbakar" (cutscene pembuka babak)
| | |
|---|---|
| Isi | "Trowulan, 1319. Pendopo yang dua puluh enam tahun lalu belum ada, sekarang berdiri dengan tiang kayu dan atap sirap." Lalu: "Malam ini tujuh pengawal istana berjalan masuk membawa obor. Mereka tidak datang untuk menyerang kerajaan. Mereka datang untuk **menagih**." |
| Visual | kamera menyapu halaman dari sisi barat, lalu menyusur ke arah pendopo; banner **BABAK V / MALAM KETIKA RAJA MELARIKAN DIRI / ISTANA TROWULAN · 1319** |

### Adegan S5-01 — "Tujuh orang yang makan di rumah ini" (dialog)
| | |
|---|---|
| Tokoh | Gajah Mada, Rangga Wira, Sri Jayanagara |
| Isi | Gajah Mada menyebut nama pasukan itu: **Dharmaputra** — tujuh pengawal yang digaji istana. Ra Kuti sudah menguasai halaman depan; **Ra Semi** (yang lolos dari Lamajang tiga tahun lalu) berdiri di sampingnya. Gajah Mada membawa raja keluar lewat jalan belakang menuju desa **Badander**. |
| Kalimat kunci | Gajah Mada: *"Kita tidak punya cukup orang untuk semua pintu. Pilih yang kau jaga. Yang kau tinggalkan akan kau dengar sendiri."* |
| Fungsi desain | menyerahkan tempo babak ke pemain lewat satu kalimat — dan itu langsung jadi adegan berikutnya |
| Sumber | Pararaton; Kidung Sorandaka; tradisi Bali tentang Gajah Mada |

### Adegan S5-02 — "MALAM PENJAGAAN": MEMBAGI PENGAWAL (non-tempur)
| | |
|---|---|
| Tokoh | Rangga Wira (mengatur posisi), tiga pasukan pengawal |
| Isi | **Tiga pasukan, empat pintu.** Pemain memilih 3 dari 4 pintu. Pintu yang kosong tidak dihukum dua kali — hanya disebutkan namanya oleh orang yang mati di sana. |
| Pilihan → efek nyata | **GERBANG UTARA**: gelombang 1 −1 musuh · **PINTU PASAR**: gelombang 2 −1 pembakar · **PINTU DALAM**: fase 2 Ra Kuti hanya 1 pengawal (bukan 2) · **LORONG DAPUR**: pulih +12 darah tiap gelombang |
| Fungsi desain | adegan non-tempur ketiga dengan rasa baru: bukan memilih orang (Babak III), bukan memilih urutan (Babak IV), tapi **membagi sumber daya yang tidak cukup** |
| Catatan sejarah | tujuh Dharmaputra & pengepungan istana nyata; konsep "pos penjagaan" adalah dramatisasi mekanis |

### Arena B5-1 — Gelombang 1 (4 Dharmaputra)
- Mereka sudah ada di dalam — datang dari arah pendopo, bukan dari luar arena.
- Dialog pendek sebelum gelombang 2: Dharmaputra menjelaskan bahwa raja membayar mereka dengan tanah lalu mengambilnya kembali untuk membangun istana; Wira: *"Aku tahu rasanya. Aku tetap tidak boleh membiarkan kalian lewat."*

### Arena B5-2 — Gelombang 2 (2 pembakar + 3 Dharmaputra)
- Pembakar berdiri di sisi kiri-kanan; setiap kendi api meninggalkan bara di lantai bata.
- Tujuan: pemain tidak bisa lagi diam di satu tempat — harus berpindah sambil menyerang.

### Arena B5-3 — Duel: **RA KUTI** (270 HP, fase 2 di 50%)
- Menangkis 26% serangan ringan; kecepatan 3,3 u/dtk.
- Fase 2: **pendopo dibakar** (3 titik api) + memanggil pengawal (1 bila PINTU DALAM dijaga).
- Kalimat kunci: *"Aku membakar meja tempat aku tidak pernah diberi kursi. Kau lihat singgasana itu? Kosong. Raja sudah lari. Yang tersisa cuma bangunan — dan bangunan bisa dibangun ulang."*

### Adegan S5-04 — "Yang tersisa setelah malam" (penutup + cutscene)
| | |
|---|---|
| Isi | Gajah Mada kembali dari Badander: raja selamat, desa itu menyembunyikan mereka tiga hari tanpa ada yang membuka mulut. Ra Kuti mati; Ra Semi lari lagi. Gajah Mada: *"Aku tidak menjaga Paduka. Aku menjaga kota ini tetap punya arah. Mulai besok, aku minta lebih banyak daripada tanah."* |
| Cutscene penutup greybox | 1319 → 1328 (Ra Tanca menikam raja; tidak ada yang tahu siapa yang menyuruh) → **1336 Sumpah Palapa**: "atau tidak merasakan buah palapa". |
| Catatan sejarah | ✅ Dharmaputra, Ra Kuti, pelarian ke Badander, jasa Gajah Mada, Ra Semi lolos |

---

## 3i. Catatan tambahan sejarah — Babak V

| Peristiwa | Nyata? | Keterangan |
|---|---|---|
| Tujuh Dharmaputra: Kuti, Semi, Pangsa, Wedeng, Tanca, Juju, Banyak | ✅ | Pararaton; mereka pengawal/abdi raja yang berjasa |
| Pemberontakan Ra Kuti 1319 | ✅ | Pararaton & Kidung Sorandaka |
| Ra Semi lolos dari Lamajang 1316 lalu bergabung dengan Kuti | ✅ | Pararaton (pemberontakan Semi 1318) |
| Jayanegara lari ke desa Badander | ✅ | Pararaton |
| Gajah Mada menyembunyikan raja & merebut kembali kota | ✅ | Pararaton; kemudian diangkat Patih Kahuripan |
| Warga & pembesar kota memihak raja, bukan pemberontak | ✅ | Pararaton (Gajah Mada menemui Tumenggung Amancanegara) |
| Jayanegara dibunuh Ra Tanca (1328) | ✅ | Pararaton; versi lain menyebut Gajah Mada di baliknya (tradisi Bali) |
| Sumpah Palapa 1336 | ✅ | Pararaton — diucapkan Gajah Mada di bawah Tribhuwana |
| Ra Kuti membakar pendopo & jumlah pasti pasukan | ⚠️ | dramatisasi: pembakaran istana adalah tafsir visual, bukan catatan harfiah |
| Pembagian pos penjagaan & angka HP | ❌ | murni mekanik permainan |

---

---

## 3j. BABAK VI — "SUMPAH PALAPA" (1331 – 1336)

Latar: **Sadeng**, desa di lereng berbatu ujung timur yang menutup gerbangnya karena surat-suratnya
tidak pernah dibalas Trowulan. Peran pemain bergeser: **Rangga Wira sudah tua**; babak ini dimainkan
sebagai **Bagus Wira**, anaknya, yang menerima tombak dan keris Ranggalawe.

### Adegan S6-00 — "Desa yang tidak pernah dibalas" (cutscene antar-babak + banner VI)

Cutscene penutup Babak V tidak lagi menutup greybox: setelah Ra Kuti mati dan Ra Tanca menikam
Jayanagara, takhta jatuh ke tangan seorang perempuan, dan Rangga Wira menyerahkan senjatanya.
Kamera lalu masuk ke arena `sadeng` (kabut pagi, hijau pucat), banner **VI "SUMPAH PALAPA — SADENG 1331 · TROWULAN 1336"**.

### Adegan S6-01 — "Yang datang bukan surat" (dialog: `palapaIntro`)

Bagus Wira berdiri di antara teras batu kering dan panji desa yang sudah lama tidak diganti.
Dua pihak sama-sama merasa benar: desa yang tidak pernah dijawab, dan kerajaan yang tidak bisa
membiarkan gerbangnya menutup.

### Adegan S6-02 — "KARTA": MEMBANGUN KOTA (non-tempur, `src/karta.js`)

Sebelum pasukan bergerak, **3 poin tenaga kerja** harus dibagi ke tiga proyek — tidak ada yang bisa dibangun dua kali:

| Proyek | Efek per poin |
|---|---|
| **Kanal & irigasi** | +8 darah pulih tiap gelombang selesai |
| **Pasar & gudang** | +12% pemulihan tenaga (regen) |
| **Benteng & pos jaga** | −1 musuh di gelombang 1 |

Lalu **tarikan pajak**:

| Pajak | Efek |
|---|---|
| **Ringan** | −1 musuh di gelombang 2 · jeda jurus lebih lambat (×0.17) |
| **Sedang** | tanpa efek |
| **Berat** | +1 musuh di tiap gelombang · jeda jurus −0.25 · +10 darah pulih |

Klik kartu menambah poin, klik kanan mengurangi; tombol aktif hanya bila semua poin terpakai dan pajak dipilih.

### Arena B6-1 — Gelombang 1 (5 prajurit Sadeng)

`['sadeng', …]` lima orang, HP 32, membawa **pentung** (lebih lambat, lebih berat). Benteng yang dibangun mengurangi jumlahnya.

### Arena B6-2 — Gelombang 2 (2 penjaring + 3 prajurit Sadeng)

**Penjaring** (26 HP, jarak 6,5) melempar **jaring** — proyektil pipih berwarna gading. Bila kena:
pemain **melambat 0,42× dan tidak bisa mengelak** selama ±1,3 detik (`player.netT`), disertai subtitle peringatan.
Pajak ringan mengurangi satu penjaring.

### Arena B6-3 — Duel: **KI SADENG** (300 HP, fase 2 di 50%)

Bos bertongkat besar (`drawClub`), satu lawan satu, memanggil dua prajurit Sadeng sebagai bantuan.

### Adegan S6-03 — "Buah yang tidak akan dirasakan" (penutup: `palapaVictory` + cutscene)

1331: Sadeng runtuh, Ketha menyerah, Gajah Mada menjadi **patih amangkubhumi** — jabatan yang dulu dipakai untuk membunuh Nambi.
1336: di depan ratu dan seluruh pejabat ia bersumpah tidak akan merasakan buah palapa sebelum Nusantara tunduk —
**tidak ada yang bertepuk tangan; semua orang menghitung.** Babak ditutup dengan bayangan **Bubat 1357**.

---

## 3k. Catatan tambahan sejarah — Babak VI

- **Sadeng & Ketha (1331)** — pemberontakan di ujung timur yang memicu pengangkatan Gajah Mada sebagai
  **patih amangkubhumi** (mapatih), posisi yang sebelumnya kosong sejak Nambi. Sumber utama: Pararaton.
- **Sumpah Palapa (1336)** — diucapkan di hadapan Tribhuwana Wijayatunggadewi; "palapa" = buah (kemungkinan
  pala/rempah) yang tidak akan dimakan sebelum Nusantara tunduk. Isi sumpah di naskah ini diringkas, bukan dikutip mentah.
- **Ra Tanca (1328)** — tabib yang menikam Jayanagara di kamarnya; motif resmi tidak pernah pasti. Naskah memilih
  tidak menuduh siapa pun, sesuai batasan "sejarah tidak diubah".
- **Fiksi yang ditambahkan** hanya bagian pemain: **Bagus Wira** dan pilihan pembangunan/pajak. Keduanya tidak
  mengubah peristiwa, hanya menentukan siapa yang selamat dan apa yang dikenang.

---

## 3l. BABAK VII — "BUBAT" (1357)

Latar: **lapangan utara Majapahit**, siang pucat. Rombongan Sunda berkemah di luar kota:
kain putih, panji merah, balai bambu tempat perundingan, dan seorang putri di atas usungan.
Pemain masih **Bagus Wira** — kini veteran berambut kelabu, 21 tahun setelah Sumpah Palapa.

### Adegan S7-00 — "Dua cara membaca kedatangan" (cutscene antar-babak + banner VII)

Penutup Babak VI tidak lagi mengakhiri greybox. Cutscene memindahkan kamera dari Trowulan ke
lapangan Bubat: pagar bambu, kemah kain putih, panji putih-merah. Banner **VII "BUBAT — LAPANGAN BUBAT · 1357"**.

### Adegan S7-01 — "Yang datang untuk menikah" (dialog: `bubatIntro`)

Utusan Sunda menegaskan bahwa mereka datang sebagai keluarga sederajat, bukan upeti.
Gajah Mada menegaskan sebaliknya tanpa mengucapkan kata "upeti" sekali pun.
Wira berdiri di antaranya sebagai perwira yang harus membuat pagi itu berjalan biasa.

### Adegan S7-02 — "PROTOKOL": MENYAMBUT ROMBONGAN (non-tempur, `src/protokol.js`)

Satu keputusan, tiga akibat — tidak ada pilihan yang bersih:

| Sikap | Efek |
|---|---|
| **Sambut sebagai raja** | Gelombang 1 −1 musuh · +12 darah pulih |
| **Tuntut sebagai bawahan** | +1 musuh di tiap gelombang · jeda jurus −0,2 |
| **Serahkan pada patih** | Gelombang 2 −1 musuh · duel bos +1 pengawal |

### Arena B7-1 — Gelombang 1 (5 pengawal Sunda)

`['sunda', …]` — tombak panjang, tameng rotan, dan kebiasaan **menangkis serangan ringan** (20%).
Bertahan di balik tameng membuat serangan ringan hampir tidak berguna; hantam dengan tebas berat.

### Arena B7-2 — Gelombang 2 (3 pengawal + 2 pemanah Sunda)

**Pemanah Sunda** (`sundaPanah`, 24 HP, jarak 8) memaksa pemain keluar dari kerumunan.
Pilihan protokol menentukan apakah satu pemanah ikut turun atau tidak.

### Arena B7-3 — Duel: **JURU TANDANG** (320 HP, fase 2 di 50%)

Panglima rombongan — bukan raja Sunda, bukan Gajah Mada. Naskah sengaja tidak menaruh kedua tokoh
sejarah itu di ujung tombak pemain. Ia menerjang lurus dengan tombak panjang (`dash`) dan menangkis 24%.
Fase 2 memanggil dua pengawal (tambahan bila pemain memilih "serahkan pada patih").

### Adegan S7-03 — "Kau akan salah hitung" (penutup: `bubatVictory` + cutscene)

Rombongan Sunda musnah; Prabu Maharaja Linggabuana gugur bersama para menterinya; Dyah Pitaloka
memilih mengakhiri hidupnya sendiri. Hayam Wuruk tidak pulih; Gajah Mada — yang sumpahnya
menggerakkan semuanya — kehilangan kepercayaan raja dan menghabiskan sisa hidupnya dalam keheningan.
Bagus Wira pulang tanpa upacara dan menggantung keris Ranggalawe di dinding. Greybox ditutup
dengan bayangan **Paregreg 1404**.

---

## 3m. Catatan tambahan sejarah — Babak VII

- **Peristiwa Bubat (1357)** — Hayam Wuruk hendak mempersunting **Dyah Pitaloka Citraresmi**, putri
  Prabu Maharaja Linggabuana dari Sunda. Sumber utama: **Pararaton** dan **Kidung Sunda**.
- **Dua tafsir** — pihak Sunda memandangnya sebagai pernikahan antarkerajaan sederajat; pihak Majapahit
  (terutama Gajah Mada) menuntut penyerahan putri sebagai tanda tunduk. Naskah memilih menjaga
  ketegangan itu, bukan memutuskan mana yang "benar".
- **Akhir cerita** — pertempuran di lapangan Bubat, gugurnya raja dan rombongan Sunda, dan wafatnya
  Dyah Pitaloka. Angka korban tidak dipakai; naskah hanya menyebut "rombongan itu".
- **Fiksi yang ditambahkan** hanya Bagus Wira, pilihan **Protokol**, dan sosok **Juru Tandang** sebagai
  lawan duel — agar pemain punya lawan tanpa mengubah siapa yang menang atau siapa yang mati.

---

## 3n. BABAK VIII — "PAREGREG" (1404 – 1406)

Latar: **sungai Paregreg**, perbatasan antara dua istana. Jembatan bambu, pematang sawah,
dan dua kemah yang benderanya hanya berbeda warna. Pemain baru: **Wira Danta**, prajurit
generasi keempat keluarga Wira (cicit Bagus Wira) — keris Ranggalawe sudah lama hanya tergantung di dinding.

### Adegan S8-00 — "Dua keluarga, satu kerajaan" (cutscene antar-babak + banner VIII)

Penutup Babak VII memindahkan kamera dari Bubat ke tepi sungai: 1389 Hayam Wuruk wafat,
Gajah Mada lama tiada, dan kerajaan terbelah dua. Banner **VIII "PAREGREG — SUNGAI PAREGREG · 1404–1406"**.

### Adegan S8-01 — "Dua surat datang malam ini" (dialog: `paregregIntro`)

Dua surat bercap berbeda tiba di pos perbatasan dan keduanya memerintahkan hal yang berlawanan.
Perwira pos mengingatkan: yang diseberang jembatan adalah orang yang tahun lalu masih berbagi air irigasi.

### Adegan S8-02 — "SURAT DAN CAP": MEMILIH PIHAK (non-tempur, `src/surat.js`)

Tiga sikap, dan konsekuensinya sampai ke duel:

| Surat | Efek |
|---|---|
| **Cap barat · Trowulan** | Gelombang 1 −1 musuh · gelombang 2 +1 musuh · +10 darah pulih |
| **Cap timur · Blambangan** | Gelombang 1 +1 musuh · gelombang 2 −1 musuh · +15% pemulihan tenaga |
| **Bakar suratnya** | Kedua gelombang −1 musuh · jeda jurus +0,2 · duel bos +1 pengawal |

### Arena B8-1 — Gelombang 1 (5 prajurit istana seberang)

Pilihan surat menentukan **siapa** yang muncul sebagai musuh: `prajaT` (istana timur, tombak & menerjang)
bila membawa cap barat, `prajaB` (istana barat, pedang & tameng) bila membawa cap timur, atau
campuran keduanya bila surat dibakar (`game.paregregType()`).

### Arena B8-2 — Gelombang 2 (pemanah kota + 3 prajurit)

`panahKota` (26 HP, jarak 8,2) menembak dari kabut; seragamnya pucat sehingga hampir tidak bisa
dibedakan milik siapa. Kabut arena (near 13, far 42) sengaja menipiskan warna panji.

### Arena B8-3 — Duel: **KI JURU** (340 HP, fase 2 di 50%)

Panglima lapangan yang dulu guru pemain. Nama dan gelarnya berubah mengikuti surat yang dibawa:
*Ki Juru Timur · Blambangan*, *Ki Juru Barat · Trowulan*, atau *Ki Juru Perbatasan* (tanpa istana).
Ia menangkis serangan ringan 26% dan memanggil pengawal dari pihaknya.

### Adegan S8-03 — "Yang tersisa" (penutup: `paregregVictory` + cutscene)

Bhre Wirabhumi terbunuh dalam pelarian dari istana timur; Wikramawardhana menang atas kerajaan
yang separuh terbakar oleh perangnya sendiri. Pajak naik, wilayah lepas, pelabuhan mengirim upeti
ke tempat lain. Wira Danta pulang dan menggantung keris Ranggalawe di dinding — seperti kakek buyutnya.
Greybox ditutup dengan bayangan **1478: Sirna Ilang Kertaning Bhumi**.

---

## 3o. Catatan tambahan sejarah — Babak VIII

- **Pararaton & Kidung Sundayana** menyebut perang Paregreg sebagai perang saudara antara
  **Wikramawardhana** (menantu Hayam Wuruk, istana barat/Trowulan) dan **Bhre Wirabhumi**
  (putra Hayam Wuruk, istana timur/Blambangan), berlangsung sekitar 1404–1406.
- **Akhir perang** — Bhre Wirabhumi tewas dalam pelarian; menurut tradisi ia dibunuh oleh
  **Raden Gajah**, perwira pihak barat. Naskah menampilkan peristiwa itu sebagai **kabar yang datang
  belakangan**, bukan sebagai adegan yang dimainkan pemain.
- **Sebab jangka panjang** — perang ini dianggap salah satu titik ketika Majapahit mulai kehilangan
  wilayah dan wibawa, jauh sebelum keruntuhan 1478.
- **Fiksi yang ditambahkan** hanya Wira Danta, pos perbatasan, pilihan **Surat dan Cap**, dan sosok
  **Ki Juru** (panglima fiktif yang namanya menyesuaikan pihak lawan).

---

## 3p. BABAK IX — "SIRNA ILANG KERTANING BHUMI" (1478) · PENUTUP

Latar: **Trowulan yang sudah kosong separuh**, senja berdebu. Alun-alun berbata yang pecah,
kanal kering, los pasar tanpa pedagang, gerbang yang tidak lagi dijaga. Pemain terakhir:
**Suta Wira**, juru tulis kanselir generasi kelima — orang pertama di keluarga Wira yang
tidak pernah memegang senjata sampai babak ini.

### Cutscene S9-00 — "Kota yang berhenti" (antar-babak + banner IX)

Tiga gerakan kamera sebelum pemain bergerak: kanal kering, los pasar kosong, gerbang tanpa penjaga.
Banner **IX "SIRNA ILANG KERTANING BHUMI — TROWULAN · 1478"** (durasi 4,2 dtk, lebih panjang
dari banner babak lain karena ini yang terakhir).

### Adegan S9-01 — "Aku cuma bisa membawa kertas" (dialog: `sirnaIntro`)

Penjaga arsip menjelaskan keadaan sebenarnya: pasar kosong sejak tahun lalu, prajurit dibayar
dengan beras yang tidak ada. Suta menyebut bahwa keluarganya selalu pulang dari perang membawa
sesuatu — tombak, keris, cerita — dan ia hanya bisa membawa kertas.

### Adegan S9-02 — "ARSIP": YANG DISELAMATKAN (non-tempur, `src/arsip.js`)

Tiga peti, satu yang bisa dibawa keluar:

| Peti | Efek |
|---|---|
| **Catatan pajak** | Gelombang 1 −1 musuh · +12 darah pulih |
| **Silsilah keluarga** | Gelombang 2 −1 musuh · +15% pemulihan tenaga |
| **Prasasti batu** | Kedua gelombang +1 musuh · +18 darah pulih · jeda jurus −0,3 |

### Arena B9-1 — Gelombang 1 (5 pasukan bayaran)

`['bayaran', …]` — cepat, tanpa panji, tidak menjaga formasi. Mereka tidak datang untuk kerajaan;
mereka datang untuk barang.

### Cutscene S9-02b — "Gerbang terakhir" (di tengah arena, setelah gelombang 1)

Cutscene pendek: gerbang utara jatuh sebelum matahari terbenam, tidak ada bala bantuan, dan yang
tersisa hanya satu panglima tua serta satu peti arsip.

### Arena B9-2 — Gelombang 2 (2 milisi kota + 2 bayaran + 1 pemanah)

`kota` (44 HP, tombak bambu, bertahan di balik tameng) bercampur dengan `bayaran` (34 HP, cepat)
dan `panahKota` dari kabut debu.

### Arena B9-3 — Duel: **KOMANDAN TERAKHIR** (360 HP, fase 2 di 50%)

Panglima Trowulan yang "masih menyebut dirinya Majapahit". Parry 28%, memanggil milisi & bayaran.
Dialognya bukan ancaman, tapi pertanyaan: apakah kata "Majapahit" masih berarti sesuatu.

### Adegan S9-03 — Epilog & kartu penutup

`card()` menampilkan **SIRNA ILANG KERTANING BHUMI · TROWULAN 1478 — MAJAPAHIT: WAR & EXTINCTION**,
layar akhir memakai judul khusus **TAMAT / THE END** (`endTitleFinal`),
lalu empat narasi: tarikh 1478, tidak ada upacara penyerahan, apa yang dibawa Suta keluar dari kota,
dan orang-orang empat ratus tahun kemudian yang masih menyebut nama Majapahit tanpa pernah melihat
pasukannya. Layar akhir menutup seri.

---

## 3q. Catatan tambahan sejarah — Babak IX

- **1478** — tarikh **"sirna ilang kertaning bhumi"** (hilang dan hilanglah kemakmuran bumi) adalah
  salah satu penanda keruntuhan Majapahit yang paling sering dikutip; tahun tepatnya masih diperdebatkan
  sejarawan (beberapa sumber menempatkan keruntuhan terakhir lebih lambat, awal abad ke-16).
- **Sebab** — perang saudara Paregreg, lepasnya wilayah pesisir, dan berdirinya kekuatan baru
  (Demak) disebut sebagai faktor yang saling menumpuk, bukan satu peristiwa tunggal.
- **Yang bertahan** — bukan pasukannya, tapi naskah: **Pararaton, Nagarakretagama, Kidung**, prasasti,
  dan tradisi lisan. Karena itu adegan non-tempur terakhir adalah **arsip**, bukan pidato kemenangan.
- **Fiksi yang ditambahkan** hanya Suta Wira, penjaga arsip, tiga pilihan peti, dan komandan terakhir
  yang tidak bernama. Semua tokoh sejarah tetap mati dan menang sesuai catatan, bukan sesuai pilihan pemain.

## 4. Catatan sejarah (mana yang nyata, mana yang dramatisasi)

| Peristiwa | Nyata? | Keterangan |
|---|---|---|
| Kertanegara dibunuh Jayakatwang (1292) | ✅ | Pararaton; Singhasari jatuh |
| Raden Wijaya mengungsi & membuka Hutan Tarik | ✅ | dengan bantuan Arya Wiraraja (Madura) |
| Aliansi Wijaya–Yuan untuk menghancurkan Kediri | ✅ | ekspedisi Yuan 1293 (Shi Bi, Gao Xing, Yiku Mishi) |
| Wijaya berbalik mengusir Yuan | ✅ | setelah Kediri jatuh |
| Penobatan Wijaya (10 Nov 1293) | ✅ | candra 1215 Saka; **belum ada di game** (rencana: penutup Babak I/awal Babak II) |
| Raden Ardharaja putra Jayakatwang | ✅ (tokoh) | ⚠️ Di sejarah ia **membelot** ke Wijaya; di game ia menjadi komandan yang bertarung di Hutan Tarik — **dramatisasi** |
| Rangga Wira (pemain) | ❌ | tokoh fiktif, wakil "orang kecil" yang hadir di peristiwa besar |
| Tumenggung Surantika | ❌ | fiktif — nama & pangkat dibuat agar tidak menodai nama tokoh nyata |
| Jumlah & urutan pasukan, cuaca, detail gerbang | ❌ | disusun untuk kebutuhan permainan |

**Prinsip penulisan:** tokoh nyata hanya diberi dialog yang **tidak bertentangan** dengan sumber; kekejaman & kesalahan sejarah tidak dihapus (Bubat nanti tetap pembantaian).

---

## 5. Status implementasi

| Adegan | Status | File |
|---|---|---|
| S1-01 dialog pembuka | ✅ | `src/dialogue.js` → `intro` |
| A1-1 / A1-2 / A1-3 | ✅ | `src/game.js` → `WAVES.hutan`, `BOSSES.hutan` |
| S1-02 penutup bagian 1 | ✅ | `hutanOutro` |
| S1-03 pembuka bagian 2 | ✅ | `kediriIntro` |
| A2-1 / A2-2 / A2-3 | ✅ | `WAVES.gerbang`, `BOSSES.gerbang` |
| S1-04 penutup | ✅ | `kediriVictory` |
| S2-01 pembuka Babak II | ✅ | `pantaiIntro` |
| B2-1 / B2-2 / B2-3 | ✅ | `WAVES.pantai`, `BOSSES.pantai` |
| S3-00 cutscene + banner Babak III | ✅ | `src/game.js` → `startRun` + `src/cutscene.js` |
| S3-01 pembuka Babak III | ✅ | `alunIntro` |
| S3-02 **Balai Keraton** (non-tempur) | ✅ | `src/court.js` + `courtScene()` |
| B3-1 / B3-2 / B3-3 | ✅ | `WAVES.alun`, `BOSSES.alun` |
| S3-04 penutup + cutscene akhir | ✅ | `alunVictory` + cutscene penutup |
| S2-04 penutup + kartu penobatan | ✅ | `pantaiVictory` + `card()` |
| Cutscene & banner Babak I / I-2 / II / III / IV | ✅ | `src/cutscene.js`, data `CH` di `src/game.js` |
| S4-00 cutscene + banner Babak IV | ✅ | `src/game.js` → `startRun` |
| S4-01 pembuka Babak IV | ✅ | `lamajangIntro` |
| S4-02 **Balai Peta** (non-tempur) | ✅ | `src/map.js` + `mapScene()` |
| B4-1 / B4-2 / B4-3 | ✅ | `WAVES.pejarakan`, `BOSSES.pejarakan` |
| S4-04 penutup + cutscene akhir greybox | ✅ | `lamajangVictory` |
| S5-00 cutscene + banner Babak V | ✅ | `src/game.js` → `startRun` |
| S5-01 pembuka Babak V | ✅ | `istanaIntro` |
| S5-02 **Malam Penjagaan** (non-tempur) | ✅ | `src/guard.js` + `watchScene()` |
| B5-1 / B5-2 / B5-3 | ✅ | `WAVES.istana`, `BOSSES.istana` |
| S5-04 penutup + cutscene akhir greybox | ✅ | `istanaVictory` |
| Bara api (pembakar & fase 2 Ra Kuti) | ✅ | `spawnFire/updateFires` di `src/game.js` |
| Prolog 1527 | ⬜ | rencana |
| S6-00 cutscene + banner Babak VI | ✅ | `src/game.js` → alur setelah `istanaVictory` |
| S6-01 pembuka Babak VI | ✅ | `palapaIntro` |
| S6-02 **Karta** (non-tempur) | ✅ | `src/karta.js` + `kartaScene()` |
| B6-1 / B6-2 / B6-3 | ✅ | `WAVES.sadeng`, `BOSSES.sadeng` |
| Jaring penjaring (`netT`) | ✅ | `src/enemy.js` + `netPlayer()` |
| S6-03 penutup + cutscene akhir greybox | ✅ | `palapaVictory` |
| S7-00 cutscene + banner Babak VII | ✅ | `src/game.js` → alur setelah `palapaVictory` |
| S7-01 pembuka Babak VII | ✅ | `bubatIntro` |
| S7-02 **Protokol** (non-tempur) | ✅ | `src/protokol.js` + `protokolScene()` |
| B7-1 / B7-2 / B7-3 | ✅ | `WAVES.bubat`, `BOSSES.bubat` |
| S7-03 penutup + cutscene akhir greybox | ✅ | `bubatVictory` |
| Layar judul bernuansa foto (Bubat) | ✅ | `art/title-bubat.jpg` (inline, tanpa aset eksternal) |
| S8-00 cutscene + banner Babak VIII | ✅ | `src/game.js` → alur setelah `bubatVictory` |
| S8-01 pembuka Babak VIII | ✅ | `paregregIntro` |
| S8-02 **Surat dan Cap** (non-tempur) | ✅ | `src/surat.js` + `suratScene()` |
| B8-1 / B8-2 / B8-3 | ✅ | `WAVES.paregreg` (+ `paregregType()`), `BOSSES.paregreg` |
| S8-03 penutup + cutscene akhir greybox | ✅ | `paregregVictory` |
| Cutscene S9-00 + banner IX | ✅ | `src/game.js` → alur setelah `paregregVictory` |
| S9-01 pembuka Babak IX | ✅ | `sirnaIntro` |
| S9-02 **Arsip** (non-tempur) | ✅ | `src/arsip.js` + `arsipScene()` |
| Cutscene S9-02b (gerbang terakhir) | ✅ | di dalam `playSirna()` |
| B9-1 / B9-2 / B9-3 | ✅ | `WAVES.sirna`, `BOSSES.sirna` |
| S9-03 epilog + kartu penutup + layar akhir | ✅ | `sirnaVictory` + `finalCard*` |

---

## 3r. BINGKAI 1527 & LAYAR "YANG KAU TINGGALKAN" (penutup)

- **Prolog 1527** — dimainkan sebelum narasi 1292: tiga narasi penyalin naskah di Trowulan
  yang sudah bukan kota kerajaan, lalu kartu `PROLOG` / `1527 · YANG TERSISA ADALAH CATATAN`.
  Fungsinya menyatakan aturan seri: yang dimainkan adalah **salinan**, bukan sejarah itu sendiri.
- **Ringkasan pilihan** (`src/ringkasan.js`) — muncul setelah kartu penutup Babak IX dan
  sebelum layar TAMAT: satu layar berjudul `YANG KAU TINGGALKAN` / `WHAT YOU LEFT BEHIND`,
  berisi tujuh baris keputusan pemain sepanjang I–IX:
  | Baris | Sumber |
  |---|---|
  | Penjabatan (1295) | `appoint` (Patih + Senopati) |
  | Rencana perang (1316) | `plan` (Pejarakan / lainnya) |
  | Penjagaan istana (1319) | `guardPosts` |
  | Pembangunan kota (1331) | `kartaPicks` (proyek + pajak) |
  | Sikap di Bubat (1357) | `protokolPick` |
  | Surat yang dibawa (1404) | `suratPick` |
  | Yang diselamatkan (1478) | `arsipPick` |
  Subjudul tetap: *"Sembilan babak, tujuh keputusan. Tidak ada satu pun yang mengubah sejarah —
  semuanya mengubah siapa yang selamat dan apa yang dikenang."* Tombol `TUTUP CATATAN` → TAMAT.

## 3s. NG+ "KRONIK" & SELINGAN HUJAN (1477)

- **Prolog (NG+)**: satu narasi tambahan — penyalin 1527 memegang salinan ke-n, dan dua versi
  itu tidak sepakat soal siapa yang selamat.
- **Kutipan pinggir halaman** di bawah setiap banner babak (9 kutipan, lihat `src/ngplus.js`).
  Fungsinya menyatakan aturan NG+ secara langsung: yang berubah adalah catatan, bukan peristiwa.
- **Selingan `hujan` — 1477, jalan utara**: satu malam yang tidak ada di naskah utama. Satu
  gelombang penyamun jalan + duel **PENJAGA JALAN** (tokoh fiktif, tidak tercatat di naskah
  mana pun — dialognya sendiri menyatakan itu). Setelah hujan berhenti: *"Jalan itu tetap
  kosong, dan tidak ada satu pun naskah yang mencatat siapa yang berdiri di sana semalam."*
- **Ringkasan (NG+)**: subjudul ditambah "Ini salinan kedua: yang kau tinggalkan di salinan
  pertama masih dihitung."

## 6. Status naskah

**Seri selesai pada naskah:** Babak I–IX (1292 → 1478), 10 arena, 6 adegan non-tempur
(Balai Keraton, Balai Peta, Malam Penjagaan, Karta, Protokol, Surat & Cap, Arsip).

**Kandidat pengembangan berikutnya (bukan naskah baru):**
- **Prolog 1527** — adegan pembingkai: seorang penyalin menyalin ulang naskah tua di kota yang sudah berganti nama.
- **New Game+ / arsip pilihan** — menampilkan ringkasan semua pilihan pemain (siapa yang selamat, apa yang dikenang) di layar akhir.
- **Mode foto/teater** — memutar ulang cutscene yang sudah dibuka.
- **Port Android (Capacitor) & Desktop (Tauri)** dari build single-file yang sama.
