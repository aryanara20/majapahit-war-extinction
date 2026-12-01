# DESAIN WORLD — Majapahit: War & Extinction

Dokumen ini menjelaskan **bagaimana dunia dibangun**, bukan ceritanya (cerita ada di
`docs/10-story-log.md`). Isinya: prinsip, cetak biru satu arena, tabel 11 arena,
aturan greybox, lalu **daftar ide** bertingkat (murah → besar) untuk pengembangan lanjut.

---

## 1. Prinsip: dunia adalah lawan, bukan latar

Sepuluh arena bukan "pemandangan yang dipakai lagi". Tiap arena menagih sesuatu:

1. **Siluet dulu, tekstur kemudian.** Semua objek harus terbaca sebagai bentuk hitam-putih
   dalam 1 detik: gapura, tiang, pohon bercabang, batu candi. Pemain harus tahu "pintu
   keluar" dan "dinding" sebelum tahu bahannya apa.
2. **Satu landmark per arena.** Satu benda besar yang bisa disebut namanya (candi bentar,
   pohon beringin, jembatan, los pasar). Benda itu juga yang dipakai untuk orientasi saat
   kamera berputar — bukan minimap.
3. **Tiga warna + satu aksen.** Palet dibatasi: tanah/gelap, bata/hangat, dan aksen
   (obor, panji, darah). Warna keempat hanya untuk hal penting (musuh elit, pintu, api).
4. **Kepadatan tidak merata.** Ada sisi lapang (untuk menarik napas dan membaca pola) dan
   sisi sesak (untuk kena jebakan). Kalau semua rata, tempur jadi berputar-putar tanpa arah.
5. **Jarak = tempo.** Radius dan kabut (`fogNear/fogFar`) dipakai sebagai alat musik:
   `sirna` 18–56 (lapang, sedih), `paregreg` 13–42 (sesak, panik), `istana` 14–40 (gelap,
   intim). Arena yang menyempit di gelombang 2 adalah "ketukan" yang bisa dirasakan.
6. **Tidak ada dunia yang bagus tanpa yang tidak dipakai.** Kalau sesuatu tidak bisa
   dibaca di layar 640 px, ia dibuang — bukan diperhalus.

---

## 2. Cetak biru satu arena (6 lapis)

Setiap `build*()` di `src/world.js` mengisi enam lapis yang sama. Ini yang membuat 11 arena
terasa satu dunia walau bahannya berbeda.

| Lapis | Isi | Contoh |
|---|---|---|
| **L1 · Lantai** | bidang besar bertekstur kasar, batas main (±8.3–15 m), noda/tanah | bata pecah `0x8a7565` (sirna), lumpur (hutan), pasir basah (pantai) |
| **L2 · Landmark** | satu objek raksasa, selalu di sisi jauh (−z) | candi bentar patah x=±8.8, pohon beringin, gerbang kota |
| **L3 · Tepi & corong** | dinding rendah, pagar bambu, tumpukan bata, kanal kering — memberi bentuk "ruangan" | los pasar, dinding kota, jembatan |
| **L4 · Langit & cahaya** | `scene.background` + `Fog` + hemi/sun; obor menyala di titik tempo | fajar `0x2b2419`, senja `0xa08a68` |
| **L5 · Hidup** | partikel: asap, debu, kunang-kunang, hujan abu, air | asap los pasar (sirna), kunang (hutan) |
| **L6 · Bunyi (implisit)** | tidak ada audio; ritme diganti visual — obor mati, asap menipis, warna mendingin | `extinguish()` memadamkan obor saat gelombang naik |

API yang dipakai permainan (dan harus dimiliki arena baru):
`clamp(x,z)` (batas), `tighten()` (menyempit di gelombang 2), `extinguish()` (padam),
`bounds`, `radius`, `outCount`.

### Aturan penempatan (hasil banyak uji tampilan)
- Objek tinggi **tidak boleh** di dekat kamera (±3 m dari garis kamera) — menutupi pandangan.
  Tiang gerbang dipindah ke `|x| ≈ 8.8` justru karena ini.
- Kamera default `y≈7.5, z≈13`, melihat `y≈1.6`: apa pun di atas `y=6` dekat kamera akan
  memotong layar. Landmark tinggi ditaruh di belakang (−z) atau di tepi kiri/kanan.
- Musuh harus selalu punya **kontras** dengan lantai di belakangnya. Karena itu lantai
  cenderung terang di arena terang (sirna, bubat) dan gelap di arena malam (istana).
- Noda/noda darah kecil (≤0.6 m) dan sedikit (≈22); kalau lebih, lantai jadi "ramai" dan
  musuh tenggelam.

---

## 3. Tabel 11 arena

| # | Arena | Babak | Palet (kabut / latar) | Landmark | Bentuk ruang | Tempo | Musuh ↔ latar |
|---|---|---|---|---|---|---|---|
| 1 | `hutan` | I | `0x2a3327` / `0x1d241e` malam rawa | beringin bercabang, api unggun | bulat sempit, pohon sebagai kolom | lambat, penuh tanya | perampok desa, senjata kasar; api = satu-satunya warna |
| 2 | `gerbang` | I | `0x241a18` / `0x1a1114` malam kota | gerbang bata + tiang panji | koridor panjang, dua dinding | cepat, sempit | penjaga gerbang; panji merah sebagai penunjuk arah |
| 3 | `pantai` | II | `0x3a3038` / `0x2b2430` senja ungu | kapal/karang | terbuka lebar, satu sisi air | napas lega | bajak laut; siluet di langit |
| 4 | `alun` | III | gelap kota | pendopo, pohon alun-alun | lapangan + pilar | sedang | pasukan kota; bata & kain |
| 5 | `sawah` | IV | `0x54614f` / `0x3d4a3c` pagi hijau | pematang & pondok | labirin rendah (pematang) | mengelak, bukan memukul | petani jadi milisi; warna hijau/baju |
| 6 | `pejarakan` | V | `0x2b2419` / `0x181410` fajar kelabu | benteng darurat, bambu runcing | parit + tanggul, lorong | bertahan | pasukan Bubat; bambu = garis vertikal |
| 7 | `istana` | VI | `0x241a1c` / `0x140f13` malam istana | gapura dalam, obor panjang | ruang dalam, dinding tinggi | intim, mengerikan | pemberontak dalam; obor satu-satunya sumber cahaya |
| 8 | `sadeng` | VII | `0x8a9484` / `0x6a746a` pagi berkabut | lereng & batu | menanjak, batu besar | berat | pasukan Sadeng; kabut menyembunyikan jumlah |
| 9 | `bubat` | VIII | `0xb3a892` / `0x9c9280` siang pucat | lapangan utara, kain putih | lapang, tanpa tempat sembunyi | terbuka & berdarah | pasukan Sunda; kain putih → darah paling terlihat |
| 10 | `paregreg` | IX | `0x8b9098` / `0x767c86` subuh | jembatan + dua panji | jembatan sempit, air di kiri-kanan | paling sesak | dua faksi; panji warna = siapa kawan |
| 11 | `sirna` | IX | `0xa08a68` / `0x8f7a5c` senja berdebu | candi bentar patah, los pasar | kota kosong, kanal kering | sunyi lalu panik | sisa pasukan; debu membuat jarak jauh samar |
| 12 | `hujan` | NG+ (1477) | `0x39424c` / `0x252d36` malam hujan | kereta rusak, pagar bambu miring | koridor lumpur, dua obor saja | gelap & sempit | penjaga jalan; satu-satunya cahaya: kilat |

**Busur warna seluruh game** (dibaca berurutan): malam hijau → malam bata → senja ungu →
gelap → pagi hijau → fajar kelabu → malam intim → pagi pucat → siang pucat → subuh biru →
senja kering. Tujuannya satu: **pemain merasa waktu berjalan 186 tahun** tanpa satu pun
teks yang menjelaskannya.

**Busur bentuk**: bulat sempit → koridor → terbuka → lapangan → labirin → parit → ruang
dalam → menanjak → lapang tanpa sembunu → jembatan → kota kosong. Semakin akhir, semakin
sedikit tempat bersembunyi — kecuali `sirna` yang justru mengembalikan ruang kosong,
karena di sana tidak ada lagi yang perlu dipertahankan.

---

## 4. Aturan greybox (yang dipatuhi build sekarang)

- Tanpa aset eksternal; hanya geometri + `CanvasTexture` yang digambar di runtime.
- Satu file HTML (sekarang **979 kB**) — bisa dibuka dari flashdisk, tanpa internet.
- Semua teks ID/EN; semua input keyboard **dan** sentuh.
- Tidak ada stat, level, inventori: kemajuan hanya cerita + pilihan.
- Tidak ada kekerasan eksplisit berlebih: darah sedikit, tubuh hilang cepat.

---

## 5. IDE PENGEMBANGAN (bertingkat)

> Bagian yang bertanda ✅ sudah dikerjakan (lihat juga §8 untuk pass sinematik v1.1).

### A. Murah (< 1 sesi kerja) — dampak besar per usaha
1. ✅ **SUDAH MASUK — Prolog 1527** (penyalin naskah) — pembingkai yang membuat TAMAT terasa
   seperti halaman terakhir, bukan tombol.
2. ✅ **SUDAH MASUK — layar "YANG KAU TINGGALKAN"**: 7 baris pilihan sebelum TAMAT,
   ditutup angka **"YANG SELAMAT — n DARI 9"** + satu kalimat vonis per tingkat (0–2 / 3–5 /
   6–8 / 9). Ini yang membuat semua pilihan sebelumnya terasa "dihitung".
3. **Kartu tahun di setiap banner** (mis. `1331 · PEMBANGUNAN KOTA`) — gratis, langsung
   memperkuat rasa kronik.
4. ✅ **SUDAH MASUK — getar** (`src/audio.js` → `buzz()`, dipanggil dari `hit/heavyHit/parry/
   block/hurt/death/roar/gong`). Aman di perangkat tanpa dukungan (diabaikan diam-diam).
5. ✅ **SUDAH MASUK — mode KRONIK di layar judul** (`src/kronik.js` + `src/progress.js`):
   sembilan baris babak (tahun · judul · tempat · sinopsis 2 baris). Babak yang belum pernah
   dimasuki tampil redup. Kemajuan disimpan lokal (`localStorage: mwe.progress.v1`) — hanya
   untuk menandai arsip, tidak pernah mengubah permainan.
6. ✅ **SUDAH MASUK — "berapa yang selamat"** (0–9), dihitung dari tujuh keputusan
   (`survivorsOf()` di `src/ringkasan.js`), tampil di layar ringkasan **dan** di TAMAT.
   Rumusnya tidak pernah dijelaskan — itu disengaja.
7. **Belum — kalimat penutup per kombinasi** (bukan hanya per tingkat): mis. penjaga banyak
   → "yang kau tinggalkan adalah penjagaan". Sekarang baru 4 tingkat vonis; versi kombinatorial
   akan terasa lebih pribadi.

### B. Menengah (2–4 sesi)
8. ✅ **SUDAH MASUK — NG+ "kronik"** (`src/ngplus.js`): tombol `NG+` di layar judul muncul
   setelah pemain pernah menutup catatan sekali. Yang berubah bukan kekuatan musuh, tetapi
   **catatan**: (a) satu baris prolog tentang "salinan ke-n", (b) **kutipan di pinggir halaman**
   di bawah setiap banner babak ("Salinan lain menulis dua belas orang di rawa itu, bukan
   sembilan."), (c) babak selingan **hujan 1477** sebelum 1478, (d) catatan tambahan di layar
   ringkasan: "Ini salinan kedua: yang kau tinggalkan di salinan pertama masih dihitung." 
9. **Pilihan yang saling mengunci**: memilih `prasasti` di Babak IX mengubah satu baris
   dialog di epilog Babak I saat NG+ — murah secara teknologi, mahal secara rasa.
10. ✅ **SUDAH MASUK — arena `hujan`** (malam hujan, 1477): lumpur, 10 genangan, pagar bambu
    rusak, kereta tanpa roda, 2 obor, 900 butir hujan sebagai `LineSegments` yang bergerak tiap
    frame, dan **kilat sebagai sumber cahaya** (`DirectionalLight` + hemi/rim yang dipulse,
    timer 7–16 dtk, tanpa pola tetap). Kabut 11–38 (paling sesak setelah istana).
    Hanya muncul di NG+ sebagai babak selingan sebelum 1478.
11. ✅ **SUDAH MASUK — ambience prosedural** (`Sfx.ambience(kind)`): satu loop noise "coklat"
    lewat lowpass + LFO lambat, disetel per arena (hutan 520 Hz, pantai 980 Hz, istana 250 Hz,
    dst). Ada `note()` — nada gamelan (261,6 / 293,7 / 349,2 / 392 / 440 / 523,3 Hz) yang
    berbunyi **satu kali setiap gelombang naik**, jadi tempo pertarungan terdengar, bukan hanya
    terasa.
12. ✅ **SUDAH MASUK — MODE TEATER** (`src/teater.js`): sembilan babak diputar berurutan
    tanpa tempur — kamera lambat, dua narasi per babak, lalu banner. Ada bar `TEATER · n / 9`
    dan tombol `LEWATI` yang langsung memotong (`cutscene.fast` + `abort`, jeda dicek tiap
    60 ms). Pemain tidak digambar di teater. Selesai → kembali ke layar judul.
    Berguna juga untuk merekam trailer tanpa memainkan sembilan babak.

### C. Besar (perlu arsitektur baru)
13. **Enam babak tambahan (X–XV) sampai 1527**: Demak, portugis, jatuhnya ibu kota.
    Ini mengubah struktur seri dari "9 babak" menjadi "kronik 235 tahun". Butuh naskah baru.
14. **Port ke aplikasi**: Capacitor (Android) / Tauri (desktop). Build sekarang single-file,
    jadi hambatannya kecil; yang perlu disiapkan hanya kontrol sentuh + ikon + splash.
15. **Mode "teater"**: semua cutscene diputar berurutan tanpa tempur, untuk yang ingin
    menonton ceritanya saja (juga bagus untuk trailer).
16. **Editor arena**: halaman kecil untuk menaruh objek dan mengekspor JSON, lalu dipakai
    `buildArena` — menghemat waktu saat membuat 6 babak baru.

---

## 6. Yang sengaja TIDAK dibuat (dan alasannya)

| Tidak dibuat | Alasan |
|---|---|
| Statistik/level/inventori | Sudah ditolak: game ini tentang keputusan, bukan angka. |
| Duel dengan tokoh sejarah nyata (Gajah Mada, Hayam Wuruk, raja Sunda) | Sejarah tidak diubah; lawan adalah tokoh fiktif/panglima lapangan. |
| Minimap / kompas | Orientasi harus dari landmark — itu inti desainnya. |
| Suara penuh (voice) | Bertentangan dengan "satu file, tanpa aset". |
| Musik orkestra | Idem; ambience prosedural adalah jalur yang benar. |
| Darah berlebih / finishing move | Nada seri ini adalah kronik, bukan gore. |

---

*Dokumen ini hidup: setiap arena baru wajib mengisi tabel §3 dan mematuhi §2.*

---

## 7. Catatan teknis tambahan (yang sudah dibuat)

| Berkas | Isi |
|---|---|
| `src/progress.js` | `loadProgress/markChapter/markRun/markFinished` — `localStorage: mwe.progress.v1`. Hanya penanda arsip; **bukan** save-game, tidak memengaruhi permainan. |
| `src/kronik.js` | Panel KRONIK: 9 baris babak (tahun · judul · tempat · sinopsis), babak yang belum dimasuki redup, satu baris meta ("Catatan terakhirmu berhenti di babak n."). |
| `src/ringkasan.js` | 7 baris pilihan + `survivorsOf()` (0–9) + 4 tingkat kalimat vonis. Angka yang sama dipakai di layar TAMAT. |
| `src/audio.js` | `buzz(pattern)` — getar haptic yang dipanggil dari `hit/heavyHit/parry/block/hurt/death/roar/gong`; aman bila perangkat tak mendukung. |
| `src/ngplus.js` | Teks NG+: `NG_QUOTES` (kutipan per babak), `NG_HUJAN` (selingan 1477), `ngPrologue(run)`. |
| `src/world.js` | `buildHujan`: arena malam hujan + sistem `state.rain` (900 garis) dan `state.kilat` (pulse cahaya, `state.thunder` dihitung untuk suara). |
| `src/audio.js` | `ambience` ditambah setelan `hujan`; (opsional) `state.thunder` bisa dipetakan ke `roar()`/`fizzle()`. |
| `src/teater.js` | MODE TEATER: 9 babak berurutan (2 narasi + banner per babak), bar progres, tombol LEWATI. |
| `src/audio.js` | `ambience()` (angin/air/drone per arena), `note()` (nada gamelan per gelombang naik via `setTension`). |
| `src/ringkasan.js` | `legacyOf()` — satu kalimat warisan ("Yang kau tinggalkan adalah …") dipilih dari keputusan yang paling menentukan. |
| `index.html` | `.screen{ z-index:45 }` — **perbaikan penting**: sebelumnya lapisan sentuh (`#touch`, z-index 40) menutupi tombol di layar judul pada HP, sehingga MULAI/KRONIK tidak bisa ditekan. |

---

## 8. Pass sinematik (v1.1) — apa yang berubah dan kenapa

Sasaran: terasa filmis **tanpa satu pun aset baru**, dan tetap terbaca di HP.

### 8.1 Dunia
| Perubahan | Teknis | Alasan desain |
|---|---|---|
| **Halo obor** | tiap obor dapat `THREE.Sprite` additive (tekstur radial dibuat runtime) yang berdenyut bersama api; ikut padam saat `extinguish()` | cahaya sekarang *terlihat* sebagai cahaya, bukan titik kecil di ujung tiang |
| **Debu melayang** | 150 `THREE.Points` additive, warna per arena (abu di `istana`, spora di `hutan`, kabut asin di `pantai`), melayang naik pelan + goyang | memberi kedalaman & "udara" di ruang yang tadinya kosong |
| **Tone mapping** | `ACESFilmicToneMapping`, exposure 1.06 | highlight obor tidak lagi "putih mati", bayangan tetap punya warna |
| **Arah cahaya per arena** | `hujan`: ambient 0.92 + bulan 0.75 (sebelumnya 0.5/0.55) | arena malam hujan tadinya tidak terbaca; sekarang gelap tapi musuh masih jelas |

### 8.2 Grading layar (CSS, bukan shader)
Dua lapis di atas canvas, HUD selalu di atasnya:
1. **Vignette** — `radial-gradient` dengan kekuatan per arena (`--vig` 0.52–0.76). Bingkai gelap
   membuat mata tertuju ke tengah (tempat pertarungan).
2. **Tint** — warna arena dicampur **`mix-blend-mode: soft-light`** (`--tint`, `--tintOp` 0.22–0.32).
   Ini penting: percobaan pertama memakai `multiply` dan hasilnya **mematikan** arena terang
   (`bubat` jadi hijau zaitun) serta **menenggelamkan** arena gelap (`hujan` hampir hitam).
   Soft-light menambah warna tanpa membunuh kontras.
3. **Grain** — noise SVG inline 5% + `steps(3)` 1.2 s. Sangat halus; fungsinya menyatukan
   permukaan 3D dengan UI 2D agar tidak terasa "tempelan".

Contoh tint: `hutan` hijau lumut · `istana` oranye bara · `bubat` gading pucat · `hujan` biru baja ·
`sirna` kuning gersang.

### 8.3 UI
- **HUD**: bar lebih tipis (9 px) dengan gradien tiga tingkat + glow halus, garis skala tiap 22 px,
  label `DARAH/TENAGA` dinaikkan kontrasnya, teks hint diberi bayangan tipis agar terbaca di lantai terang.
- **Banner babak**: animasi masuk dengan blur 3 px → tajam, `letter-spacing` menutup dari 26 px.
  Efeknya seperti judul yang "datang dari kabut", bukan sekadar fade.
- **Kartu arena**: easing `cubic-bezier(.16,.84,.3,1)`.
- **Tombol**: `translateY` saat hover/tekan + `:focus-visible` (penting untuk keyboard & aksesibilitas).

### 8.4 Sprite
`addShading()` baru di `src/sprites.js` — shading prosedural di grid 36×48 sebelum outline:
sisi atas/kiri dicerahkan (cahaya dari kiri-atas), sisi bawah/kanan digelapkan, tepi atas dapat
rim tipis, dan tubuh bagian bawah diberi gradien gelap 10%. Hasil: sprite tidak lagi terbaca
sebagai stiker datar, tetap pixel-perfect, dan **nol aset**.

### 8.5 Aturan yang dijaga
- Tidak ada aset eksternal (semua tekstur dibuat runtime / CSS inline).
- Tidak ada shader tambahan yang mahal; semua efek = sprite additive + CSS.
- Kontras dijaga: arena gelap tidak boleh lebih gelap dari `#1a1410` di area bermain.
- HUD **selalu** di atas grading (`#hud{z-index:9}` vs `#grade{z-index:6}`).

---

## 9. Pass detail v1.2 — karakter & kedalaman

### 9.1 Karakter (semua di grid 36×48 yang sama)
Ditambahkan `detailPass()` di `src/sprites.js` — satu lapisan gambar tambahan yang
dijalankan **sebelum** shading & outline, jadi tetap pixel-perfect:

| Bagian | Yang ditambahkan |
|---|---|
| **Wajah** | mata (putih + pupil + tepi gelap), alis, hidung dua nada, mulut, dagu |
| **Rambut** | tiga kilau `hairLit`, simpul iket kepala (kiri untuk pejuang, kanan untuk pemanah) |
| **Zirah** | kerah bertepi, pundak dua lapis + paku logam, tali dada menyilang, gesper sabuk |
| **Kain** | tiga lipatan sarung, simpul kain di pinggang, tepi emas untuk tokoh utama + tiga titik pangkat |
| **Kaki** | kain di atas lutut, pelindung betis dua nada, tali sandal, ujung sandal |
| **Senjata** | tombak ditulis ulang: gagang dua arah, lilitan pegangan, kerah logam, sepatu bawah, **mata belah ketupat** dengan sisi gelap + sorotan, dan genggaman tangan di gagang |
| **Per tipe** | pemanah: tabung panah + bulu panah · Yuan: baris lamela + jumbai helm · bos: pundak bertanduk + tepi jubah emas · Ki Sadeng: kalung tulang · penjaring: gulungan tali · pembakar: jelaga di wajah |
| **Tameng** | rim berkilau, paku, garis lukis melintang |

Arah tombak juga dibalik: **0° = mata ke atas** (dulu ke bawah sehingga tampak seperti
menancap). Sekarang tombak tegak saat diam dan menyapu saat menyerang.

### 9.2 Kedalaman: lapis parallax
Satu grup siluet di `z ≈ −34…−39` (blok tinggi + pohon gelap, warna `cols[kind]`) yang
bergeser **berlawanan arah kamera** (`x = −camera.x × 0.12`, `y = −camera.y × 0.03`).
Hanya dibuat untuk arena yang kabutnya > 34, supaya arena sesak (`istana`, `pejarakan`)
tetap terasa tertutup.

### 9.3 Rasa pukulan: punch-in
`zoomPunch` menaikkan satu langkah saat pukulan ≥ 24 damage, lalu menyempitkan FOV
46° → 43,2° dan kembali dalam ~0,3 detik. Digabung dengan hit-stop 55 ms yang sudah ada,
`shake`, dan percikan: hantaman berat sekarang punya tiga lapis umpan balik.

### 9.4 Catatan alat
`window.__sprites = { paintFrame, KITS }` diekspos untuk debugging, sehingga
`test/sheet.mjs` bisa menggambar **lembar sprite 14 tipe** untuk diperiksa tanpa
memainkan gamenya. Ini yang dipakai untuk menilai pass ini sebelum masuk ke build.
