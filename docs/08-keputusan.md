# 08 — LOG KEPUTUSAN

## 1. Keputusan yang sudah FINAL

| # | Tanggal | Keputusan | Alasan | Dampak |
|---|---|---|---|---|
| D1 | sesi 1 | Judul kerja **Majapahit: War & Extinction** | sesuai nama folder | branding, domain, package id `com.majapahit.war` |
| D2 | sesi 1 | **Action-RPG** real-time (bukan turn-based murni) | tema perang & pelarian | sistem combat `05` |
| D3 | sesi 1 | **Mode perang ala Total War** (RTS ringan) | permintaan pemilik proyek | dokumen `06` — ini fitur termahal, hati-hati scope |
| D4 | sesi 1 | Protagonis **lini 9 generasi "Wira"** | rentang 234 tahun | 9 karakter, 1 rig |
| D5 | sesi 1 | **Rekrutmen hero sejarah** (pendamping/jenderal/penasihat) | permintaan pemilik proyek | dokumen `07` |
| D6 | sesi 1 | Visual **low-poly + tekstur pixel**, render 480×270 upscale nearest | mudah dianimasikan, ringan di HP | pipeline `01` |
| D7 | sesi 1 | **Web/XAMPP dulu**, Android & desktop belakangan | paling cepat lihat hasil | Vite + Three.js |
| D8 | sesi 1 | Sejarah tidak bisa diubah; pemain mengubah "apa yang dikenang" | integritas sejarah | 5 varian epilog |

### Tambahan (sesi 2)
| # | Keputusan | Dampak |
|---|---|---|
| D9 | **RPG dihilangkan** — jadi arena action naratif | `05` & `07` dibatalkan; `09` jadi acuan |
| D10 | Semua battle **diawali dialog**, langsung di arena: prajurit → komandan → raja | formula babak `09` §2 |
| D11 | **Rating dewasa (18+)** | darah & tema berat boleh, tanpa gore berlebihan |
| D12 | **Bahasa ID + EN** sejak awal | semua teks lewat `i18n.js` + `dialogue.js` |
| D13 | Total War / peta strategi **ditunda** ke fase 3 ("Champion Mode") | scope turun drastis |
| D14 | Greybox Babak I dibuat lebih dulu (web/Three.js) | `greybox-babak-1.html` |

### Tambahan (sesi 3)
| # | Keputusan | Dampak |
|---|---|---|
| D15 | Karakter memakai **2.5D pixel**: sprite piksel prosedural dipasang sebagai billboard di dunia 3D | file `src/sprites.js`, `src/pixeltex.js`; kotak greybox sudah tidak dipakai |
| D16 | **Arena menyempit + obor padam** tiap gelombang selesai | mekanik "menegangkan" tanpa stat |
| D17 | **Boss fase 2** (di 50% darah): tempo naik, serangan tak-bisa-diblok lebih sering, memanggil pengawal | tekanan puncak per arena |
| D18 | **Babak I dipecah 2 arena**: Hutan Tarik (1292) → Gerbang Kediri (1293) | cerita & naskah dicatat di `10-story-log.md` |
| D19 | Retry mengulang **arena yang sedang dimainkan**, bukan seluruh babak | mengurangi frustrasi |

### Tambahan (sesi 4)
| # | Keputusan | Dampak |
|---|---|---|
| D20 | **Babak II dibuat**: Pantai Tuban 1293, pengusiran pasukan Yuan | arena ke-3, cerita `10-story-log.md` §3b |
| D21 | **Musuh berzirah**: serangan ringan hanya 50% | memaksa pemain memakai serangan berat/jurus |
| D22 | **Kontrol sentuh** (joystick + 5 tombol) + peringatan landscape | siap dicoba di Android/WebView |
| D23 | Bos tiap arena punya **tipe sprite sendiri** (`boss`, `yuanboss`, `ranggalawe`) | mudah menambah bos baru per babak |
| D24 | **Cutscene antarbabak** (`src/cutscene.js`): data-driven `banner` / `cam` / `narration` / `fade` / `snap` / `sfx`; letterbox + teks narasi + **banner chapter** (nomor, judul, tanggal) dengan gong | setiap babak dibuka sinematik, bukan layar hitam; kamera disetel ulang (`snap`) agar tidak nyangkut di geometri |
| D25 | **Balai Keraton** (`src/court.js`): adegan non-tempur menunjuk **Patih** & **Senopati** dari 5 tokoh nyata; pilihan memberi efek angka nyata di battle | game tidak lagi hanya loop dialog+battle (D26 lanjutan) |
| D26 | Babak III **Ranggalawe 1295**, arena **Alun-alun Trowulan** (`buildAlun`), musuh **prajurit bertombak (dash menerjang)** + pemanah di perancah | variasi taktik: mundur tidak menyelamatkan, harus menyamping |
| D27 | Rencana variasi non-tempur berikutnya: pembangunan kota (bata/kanal), pajak & logistik, rekrut hero, diplomasi bupati | supaya tiap babak punya satu adegan "membangun", bukan hanya "membunuh" |
| D28 | Babak IV **Nambi 1316**, arena **Benteng Pejarakan (Lamajang)**; musuh **prajurit berperisai** (`guard`: serangan ringan frontal ×0,22; serangan berat merusak perisai; dari samping/belakang penuh) + pemanah di menara | mekanik baru yang memaksa **memutar posisi**, bukan menambah damage |
| D29 | **Balai Peta** (`src/map.js`): adegan non-tempur kedua — memilih **urutan serangan** (Pejarakan → Ganding → Lamajang / Ganding dulu / kepung langsung) + opsi kirim utusan; tiap pilihan mengubah jumlah musuh & darah bos | beda rasa dari Balai Keraton (memilih orang vs memilih urutan) |
| D30 | Greybox resmi berakhir di **Babak IV**; rencana Babak V **Ra Kuti 1319** dengan adegan non-tempur "jaga istana sepanjang malam" (membagi pengawal ke pintu) | menjaga pola: cutscene + banner → dialog → satu adegan memutuskan → battle |
| D31 | Babak V **Ra Kuti 1319**, arena **Istana Trowulan** (`buildIstana`: pendopo, gapura candi bentar, arca dwarapala, malam); musuh **Dharmaputra** (menangkis 22% serangan ringan) + **pembakar** (kendi api → bara di tanah) | mekanik baru: **medan yang berubah berbahaya**, bukan cuma lawan baru |
| D32 | **Malam Penjagaan** (`src/guard.js`): 3 pasukan untuk 4 pintu — satu pintu pasti kosong; tiap pintu yang dijaga meringankan bagian pertarungan yang berbeda | adegan non-tempur ketiga dengan rasa berbeda: membagi sumber daya yang tidak cukup |
| D33 | Greybox berakhir di **Babak V**; rencana Babak VI **Tribhuwana & Sumpah Palapa (1328–1336)** dengan adegan non-tempur pembangunan kota (kanal/pasar/benteng) | pola yang sama dijaga sampai akhir |


## 2. Keputusan yang MENUNGGU jawabanmu

| # | Pertanyaan | Rekomendasiku |
|---|---|---|
| Q1 | Rating konten: **13+** (tidak berdarah) atau lebih dewasa (eksekusi, tawanan dibantai terlihat)? | **13+** — supaya bisa dipakai untuk edukasi |
| Q2 | Skala peta strategi: **node-based ringan** (rekomendasi) atau provinsi-per-provinsi ala Total War? | node-based (10–14 simpul) |
| Q3 | Besar pertempuran default: **400** (mobile-friendly) atau **1000+** (epik, desktop-only)? | 400 default, 1000 sebagai opsi grafis "Epik" |
| Q4 | Bahasa utama: **Indonesia** saja dulu, atau ID + EN sejak awal? | ID dulu, struktur i18n disiapkan |
| Q5 | Apakah **Kebo Iwa & Pasung Grigis** boleh direkrut (jalur alternatif dari sejarah)? | boleh, tapi hanya di jalur rahasia |
| Q6 | Keris Nagari: **fiktif** (rekomendasi) atau pakai nama pusaka nyata (mis. Condong Campur)? | fiktif — menghormati benda yang dimuliakan |

## 3. Yang harus diputuskan SEBELUM menulis kode fase 1

1. **Mana yang dibangun dulu: duel RPG atau pertempuran 4v4 unit?**
   → Rekomendasi: **duel RPG** (fondasi rasa + semua sistem lain menumpang di sana).
2. **Satu area vertical slice: Hutan Tarik (Babak I)** atau **Trowulan era puncak**?
   → Rekomendasi: **Hutan Tarik** (medan sederhana, atmosfer kuat, cocok demo).
3. **Anggaran waktu realistis per minggu** (mis. 5 jam/minggu vs 20 jam/minggu)?
   → Menentukan apakah target 9 babak realistis atau harus jadi 3 babak.

## 4. Sumber sejarah yang dipakai

| Sumber | Dipakai untuk |
|---|---|
| **Pararaton** | silsilah raja, pemberontakan (Ranggalawe, Nambi, Kuti), peristiwa 1478 |
| **Nagarakretagama** (1365, Mpu Prapanca) | gambaran Trowulan & puncak kejayaan Hayam Wuruk |
| **Kidung Sundayana** | Perang Bubat 1357 |
| **Serat Kandha / Babad Tanah Jawi** | tradiri Jawa tentang Brawijaya, Raden Patah |
| **Prasasti Trailokyapuri (Jiyu) & Petak** | klaim Girindrawardhana mengalahkan Kertabhumi |
| **Kronik Cina (Sam Po Kong), Tomé Pires (1515), Pigafetta** | peralihan kekuasaan 1518–1527, perdagangan |
| Historiografi modern (Wikipedia ID/EN, kajian akademik) | penanggalan & koreksi |

⚠️ **Catatan penting:** sumber-sumber ini saling bertentangan di beberapa titik (tahun Paregreg, siapa raja terakhir, peran Demak pada 1478). Game memilih **satu versi** untuk dimainkan, dan menampilkan versi lain di codex sebagai "sumber berbeda pendapat". Ini bukan cacat — ini justru daya tarik edukatifnya.

## 5. Perubahan sejak versi 1 dokumen
- `05` §7 diubah: keputusan dipindahkan ke tabel hasil.
- `README` struktur folder & ringkasan diperbarui.
- Ditambah: `06-perang-dan-kerajaan.md`, `07-rekrutmen-hero.md`, `08-keputusan.md`.
| D34 | Babak VI **Sadeng 1331 → Sumpah Palapa 1336**, arena `sadeng`: `sadeng` (32 HP, pentung), `penjaring` (26 HP, jaring → `netT` 1,35 dtk: lambat 0,42×, tanpa elak), bos `ksadeng` Ki Sadeng 300 HP; adegan **Karta** (`src/karta.js`) 3 poin tenaga kerja + pajak; pemain berganti ke **Bagus Wira** | menjaga pola: pembangunan kota memengaruhi pertarungan, sejarah tetap utuh |
| D35 | Babak VII **Bubat 1357**, arena `bubat`: `sunda` (36 HP, tombak + tameng rotan, parry 20%), `sundaPanah` (24 HP, jarak 8), bos `tandang` Juru Tandang 320 HP; adegan **Protokol** (`src/protokol.js`) tiga sikap; layar judul memakai foto panorama (inline base64, tanpa aset eksternal) | pemain tetap Bagus Wira; tidak ada tokoh sejarah yang dijadikan lawan duel |
| D36 | Babak VIII **Paregreg 1404–1406**, arena `paregreg` (sungai + jembatan bambu): `prajaB`/`prajaT`/`panahKota`, bos `komandan` Ki Juru 340 HP dengan nama menyesuaikan pilihan; adegan **Surat dan Cap** (`src/surat.js`) menentukan pihak lawan lewat `paregregType()` | perang saudara: pilihan pemain mengubah siapa yang dianggap musuh, bukan hasil sejarah |
| D37 | Babak IX **Sirna Ilang Kertaning Bhumi 1478**, arena `sirna` (Trowulan kosong separuh): `bayaran`/`kota`/`panahKota`, bos `terakhir` Komandan Terakhir 360 HP; adegan **Arsip** (`src/arsip.js`) memilih satu dari tiga peti; epilog memakai `card()` lalu layar akhir | penutup seri: yang diselamatkan adalah catatan, bukan kemenangan |
| D38 | **Prolog 1527** di awal permainan (3 narasi penyalin naskah + kartu `PROLOG`/`1527 · YANG TERSISA ADALAH CATATAN`) dan **layar RINGKASAN** `YANG KAU TINGGALKAN` (`src/ringkasan.js`, 7 baris) sebelum layar TAMAT | membingkai kronik: pemain melihat 1292 sebagai yang disalin, dan 1478 sebagai catatan yang ditinggalkan |
| D39 | **Tiga tambahan setelah seri selesai**: (a) getar haptic di `Sfx` (`buzz()`), (b) mode **KRONIK** di layar judul dengan `localStorage: mwe.progress.v1` (hanya penanda, bukan save-game), (c) angka **"YANG SELAMAT — n DARI 9"** (`survivorsOf()`) di layar ringkasan dan TAMAT | menambah rasa "kronik" tanpa menambah sistem RPG: getar untuk tubuh, kronik untuk ingatan, angka untuk akibat |
| D40 | **Ambience prosedural** (`Sfx.ambience` + `note()`), **kalimat warisan** (`legacyOf()` di ringkasan), dan **MODE TEATER** (`src/teater.js`, tombol `TEATER` di judul, `cutscene.fast/abort`) | menambah suasana dan nilai tonton tanpa satu pun file aset baru; teater juga jadi alat membuat trailer |
| D41 | **NG+ "kronik"** (`src/ngplus.js`): tombol `NG+` di judul (muncul setelah `finished > 0`), kutipan pinggir halaman per babak, baris prolog "salinan ke-n", dan **arena `hujan` 1477** sebagai babak selingan sebelum 1478 (900 garis hujan, kilat sebagai sumber cahaya, bos `hujan` = `terakhir` **PENJAGA JALAN** 300 HP) | NG+ mengubah *cara membaca* naskah, bukan angka: kekuatan musuh tetap, yang bertambah hanya versi lain dari cerita |
| D42 | **Pass sinematik v1.1**: halo obor (sprite additive), debu melayang (150 Points/arena), ACES tone mapping (exposure 1.06), grading CSS 3 lapis (vignette + tint **soft-light** per arena + grain), HUD/banner/tombol dipoles, dan `addShading()` prosedural untuk semua sprite | menaikkan kualitas visual tanpa aset eksternal; percobaan `multiply` ditolak karena mematikan arena terang dan menenggelamkan arena gelap |
| D43 | **Pass detail v1.2**: `detailPass()` (wajah, zirah, kain, kaki, aksesori per tipe), tombak ditulis ulang dengan mata belah ketupat & arah 0°=ke atas, shading diturunkan (highlight 0.11) agar warna zirah tidak pudar, lapis **parallax** jauh, dan **punch-in FOV** saat pukulan berat | sprite terasa lebih hidup tanpa menambah satu piksel pun ke grid; parallax & punch-in menambah kedalaman dan rasa pukulan tanpa biaya render berarti |
