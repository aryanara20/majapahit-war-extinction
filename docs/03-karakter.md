# 03 — DESAIN KARAKTER

> Fokus babak diskusi ini. Semua entri: **peran → fungsi gameplay → spesifikasi visual pixel**.
> Prinsip: kalau siluet karakter tidak terbaca dalam 32×32 px, desainnya salah.

---

## 1. Protagonis: GARIS KETURUNAN "WIRA"

### Kenapa lini keturunan?
Cerita membentang **1293 → 1527 (234 tahun)**. Satu manusia tidak bisa. Tiga opsi:

| Opsi | Kelebihan | Masalah |
|---|---|---|
| A. Satu tokoh yang dimainkan di tiap era | praktis | tidak logis secara biologis |
| B. Tokoh sejarah (jadi Gajah Mada/Hayam Wuruk) | epik | membatasi pilihan & berisiko merusak fakta |
| **C. Lini keturunan penjaga (rekomendasi)** | logis, progresi warisan, tiap babak bisa ganti gender/gaya | butuh penulisan 9 protagonis |

**Keputusan yang aku usulkan: C.** Satu keluarga **Bhayangkara** (pasukan pengawal elite Majapahit yang nyata ada) bernama marga **Wira**, bersumpah menjaga **Keris Nagari**. Tiap babak = generasi berbeda; wajah, gender, dan gaya bertarung boleh berubah, tapi keris (dan sebagian skill) tetap.

> Twist naratif: keris itu **bukan pusaka keramat pemberi kekuatan** — ia adalah *benda yang merekam kesaksian*. Setiap generasi "mengisi" keris dengan ingatan. Di akhir game, pemain memilih **ingatan apa yang tertinggal di keris** — itulah "apa yang dikenang".

### Daftar protagonis per babak

| Babak | Tahun | Nama | Umur | Senjata | Siluet visual |
|---|---|---|---|---|---|
| I | 1292–93 | **Rangga Wira** | 19 | tombak pendek + tameng rotan | ikat kepala putih, armor kulit-dengan-bata, celana pendek |
| II | 1316–31 | **Gatra Wira** | 24 | panah pendek + keris | jubah pengintai berkerudung, anak panah di punggung |
| III | 1342–43 | **Sura Wira** (♀) | 27 | pedang panjang + tameng | wanita, baju zirah bata, rambut dikuncir tinggi, tebal di bahu |
| IV | 1357 | **Anggara Wira** | 22 | dua bilah (keris + pedang) | pucat, gelang anyaman, tanpa tameng — cepat |
| V | 1377 | **Samudra Wira** | 31 | trisula/garpu kapal | jubah biru laut, ikat pinggang tambang, kulit gelap |
| VI | 1404–06 | **Kala Wira** | 35 | pedang lebar + busur | bekas luka wajah, panji abu, zirah tidak seragam |
| VII | 1447–66 | **Tirta Wira** (♀) | 29 | keris + cambuk rantai | pakaian pegawai istana berhias emas, sedikit gemuk (bukan pahlawan khas) |
| VIII | 1474–78 | **Naga Wira** | 41 | keris pusaka + tameng besar | tua, jenggot, zirah tua yang dipoles ulang |
| IX | 1518–27 | **Dyah Wira Pamungkas** (♀) | 23 | keris Nagari + busur pendek | muda, baju compang, membawa keris di punggung, satu mata diperban |

### Spesifikasi teknis protagonis
- Mesh dasar 620 tri, 1 rig humanoid (standard: pelvis, spine, chest, neck, head, 2 lengan, 2 kaki, 1 slot senjata).
- Atlas 32×32 per karakter, 6 warna per karakter + 1 warna aksen (biar jelas beda generasi di minimap).
- Set animasi minimum: `idle, walk, run, attack_light(3 hit), attack_heavy, dodge, hurt, death, interact, war_command` = **12 klip**.
- Semua protagonis berbagi rig & sebagian besar klip → animasi dibuat sekali, dipakai 9×. **Ini penghematan terbesar di proyek ini.**

---

## 2. Tokoh sejarah kunci (NPC / boss / ally)

### Sisi "pendiri & puncak"
| Tokoh | Peran | Fungsi gameplay | Ciri visual pixel |
|---|---|---|---|
| **Raden Wijaya** (Kertarajasa) | Raja pendiri | Ally Babak I, sumber quest | muda, tenang, jubah putih-emas, mahkota sederhana; versi tua di Babak II (bercakap dari singgasana) |
| **Arya Wiraraja** | Bupati Madura, penasihat licik | Pemberi strategi, ambigu | tua, rambut putih, jubah hijau tua, tongkat; mata sipit mencurigakan |
| **Ranggalawe** | Pemberontak pertama (1295) | Boss Babak I (opsional) | besar, berkumis tebal, pedang dua tangan, tanpa baju |
| **Nambi** | Mahapatih yang memberontak (1316) | Boss Babak II | zirah megah, kereta perang, busur |
| **Rakuti/Kuti** | Pemberontak yang hampir menjatuhkan Majapahit (1319) | Boss Babak II (kota terbakar) | pemberontak rakyat, ikat kepala merah, sabit |
| **Tribhuwana Wijayatunggadewi** | Ratu (1328–50) | Ally utama Babak II–III | wanita tegas, mahkota lebar, kain ungu-emas |
| **Gajah Mada** | Mahapatih, Sumpah Palapa | **Ally → antagonis moral** | gemuk kekar, kepala plontos/kuncir, kain cawat, *tanpa* mahkota — paling ikonik: postur condong ke depan & keris besar di pinggang |
| **Hayam Wuruk** | Raja (1350–89) | Protagonis kedua secara emosi (Babak III–V) | muda, tampan menurut standar Jawa kuno, mahkota bersayap |
| **Adityawarman** | Jenderal, kemudian raja Pagaruyung | Ally Babak II, hilang ke Sumatera | zirah Minang-India, senjata cakra |
| **Kebo Iwa & Pasung Grigis** | Penjaga Bali | Boss duo Babak III | raksasa batu (Kebo Iwa) & duelist (Pasung Grigis) |

### Sisi "Bubat" (Babak IV)
| Tokoh | Peran | Fungsi | Ciri visual |
|---|---|---|---|
| **Maharaja Linggabuana** | Raja Sunda/Pajajaran | Boss yang **tidak boleh dibunuh tanpa konsekuensi** | tua, jubah putih, di kelilingi pengawal; berdiri tegak sampai akhir |
| **Dyah Pitaloka Citraresmi** | Putri Sunda | Titik moral babak | muda, kain putih, tanpa senjata — tidak pernah terlihat bertarung |
| **Gajah Mada** | Di sini jadi **antagonis** | Memicu pembantaian | versi dingin, tanpa dialog panjang |

### Sisi "keruntuhan"
| Tokoh | Peran | Fungsi | Ciri visual |
|---|---|---|---|
| **Bhre Wirabhumi** | Raja Blambangan, anak Hayam Wuruk dari selir | Antagonis Babak VI | zirah hitam-emas, helm bertanduk |
| **Wikramawardhana** | Raja (1389–1429), menantu Hayam Wuruk | Ally sekaligus lemah | kurus, jubah panjang, sering digambarkan ragu |
| **Kusumawardhani** | Putri mahkota | Tragedi Paregreg | kain putih, wajah pucat |
| **Bhre Kertabhumi** (Brawijaya V) | Raja Trowulan, ayah Raden Patah menurut Babad | Ally Babak VIII, mati di istana | tua, mahkota berat, jubah merah |
| **Girindrawardhana Dyah Ranawijaya** | Raja Daha/Kling, penakluk Trowulan 1478 | **Antagonis utama paruh kedua** | zirah bata gelap, helm rendah, keris panjang |
| **Patih Udara** | Jenderal Girindrawardhana, kemudian penguasa terakhir | Antagonis akhir yang tragis | tegap, botak, tanpa hiasan, baju perang polos |
| **Raden Patah** | Pendiri Demak (1475) | Tokoh yang **tidak pernah jadi boss penuh** — selalu di balik layar | jubah pedagang, songkok, tenang; kehadirannya terasa sebagai "masa depan" |
| **Pati Unus / Sultan Trenggana** | Penguasa Demak | Ancaman Babak IX | zirah pesisir, panji hijau-emas |
| **Sunan Ngudung & Sunan Kudus** | Panglima & ulama Demak (1478) | Ally sementara yang menyelamatkan pemain | jubah putih, tanpa zirah |
| **Tomé Pires** | Penulis Portugis | Narator bingkai (buku harian) | pakaian Eropa abad-16, kontras total dengan dunia Jawa |

---

## 3. Karakter fiktif pendukung (perekat cerita)
- **Mpu Sagara** — empu pembuat/penjaga keris. Muncul di 3 era sebagai "penerus" (nama diwariskan). Fungsi: upgrade keris, penjelas mekanik.
- **Ni Tirtha** — perempuan pedagang kanal, kawan seperjalanan di Babak I & II; keturunannya muncul lagi di Babak VII sebagai bangsawan kaya.
- **Banjir** — veteran tua, "suara sejarah" yang muncul di tiap era dengan wajah berbeda; mengingatkan pemain bahwa semua ini pernah terjadi.
- **Bocah Tanpa Nama** — anak yang diselamatkan pemain di Babak I; di Babak IX cucunya bisa jadi NPC terakhir yang menguburkan keris.

---

## 4. Musuh (roster minimal untuk vertical slice)

| Unit | Arketipe | Perilaku | Warna pembeda |
|---|---|---|---|
| Prajurit Kediri | grunt | mendekat & tebas | merah gelap |
| Pemanah | ranged | jaga jarak, tembak | coklat muda |
| Pembawa Tameng | tank | lambat, harus di-*parry* | abu bata |
| Pelari | rusher | mengejar cepat, flank | kuning tanah |
| Perwira | elite | kombo 3 hit + perintah | emas |
| **War Elephant / kuda** (opsional) | heavy | charge mematikan di garis lurus | hitam-emas |

Aturan desain musuh: **maksimal 6 tipe per babak**, 3 gelombang per pertemuan, waktu tempur 40–70 detik per gelombang.

---

## 5. Spesifikasi visual karakter (panduan produksi)

**Siluet & warna**
- Setiap karakter punya 1 bentuk kepala khas (ikat, mahkota, helm, plontos) → terbaca dari 32 px.
- Kain bawah = bidang warna besar; zirah bata = pola garis horizontal rapat.
- Aksen emas hanya 1 per karakter (tidak boleh semua megah, nanti tidak ada yang menonjol).

**Proporsi (chibi-heroik, khas 3D pixel)**
- Kepala 1 : 3.5 tinggi badan (sedikit chibi agar terbaca), tangan sedikit besar, kaki pendek.
- Tinggi di dunia: 1.7 unit; kepala 0.42 unit.

**Arah produksi**
1. Sketsa siluet 64×64 (hitam) — harus jelas.
2. Low-poly di Blender, UV flat, tanpa bevel.
3. Tekstur di Aseprite (32×32 atlas).
4. Rig + 12 klip animasi; retarget antar protagonis.
5. Ekspor glTF (draco off untuk webview lama), 1 file per karakter.

---

## 6. Kebutuhan aset karakter (total proyek)

| Kategori | Jumlah | Prioritas |
|---|---|---|
| Protagonis (9 generasi) | 9 | wajib (vertical slice: 1) |
| Tokoh sejarah | 16 | wajib (slice: 4) |
| NPC generik | 12 varian | menengah |
| Musuh | 14 varian | wajib (slice: 4) |
| Hewan/ambient (kambing, ayam, burung) | 6 | rendah |
| Set kendaraan: kereta, jung, sampan | 3 | menengah |

Ukuran total aset karakter ditargetkan **< 20 MB**.
