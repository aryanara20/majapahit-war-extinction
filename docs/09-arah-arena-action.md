# 09 — ARAH BARU: ARENA ACTION (TANPA RPG)

> Dokumen ini **menggantikan** `05-sistem-rpg.md` dan `07-rekrutmen-hero.md`.
> `06-perang-dan-kerajaan.md` diubah statusnya menjadi **opsional/fase lanjut** (lihat §6).

## 1. Keputusan arah (dari pemilik proyek)

> "Hilangkan RPG-nya. Battle semua dimulai dari dialog yang akhirnya mengarah ke battle. Scene battle dibuat menegangkan dan langsung di arena. Lawan beberapa prajurit, lalu 1 vs 1 dengan komandan, sampai mungkin raja."

Jadi bentuk akhirnya: **aksi naratif ber-antena**, bukan RPG.

| Hal | Sebelum | Sesudah |
|---|---|---|
| Genre | Action-RPG (stat, level, skill tree, item) | **Action naratif / arena combat** |
| Progresi | stat & skill dari keris | **tidak ada** — semua pemain punya kemampuan sama |
| Struktur | HUB Trowulan + eksplorasi + side quest | **babak linear**: dialog → arena → dialog |
| Peta strategi | node + pasukan | **dihapus** dari desain inti (opsional, §6) |
| Rekrutmen hero | sistem party | **dihapus**; tokoh sejarah hanya muncul di naskah |
| Keris Nagari | pusaka pemberi skill | tetap ada, **sebagai benda cerita** saja |
| Protagonis | 9 generasi | tetap 9 generasi (kerangka cerita tetap sah) |
| Rating | 13+ | **dewasa** (18+ / mature) |
| Bahasa | ID | **ID + EN** |

## 2. Alur satu babak (formula baku)

```
CUTSCENE PEMBUKA BABAK  (letterbox · kamera sinematik · narasi 1–2 baris)
   → BANNER CHAPTER (nomor · judul · tempat/tanggal · gong)
      → DIALOG PEMBUKA (2–4 menit)
         → ADEGAN NON-TEMPUR  (mis. BALAI KERATON: tunjuk patih/senopati)
            → "ARENA CARD" (nama tempat + tanggal, gong)
      → GELOMBANG 1: 3–5 prajurit        (menguji dasar: serang, elak)
         → DIALOG PENDEK (1–3 baris, tensi naik)
            → GELOMBANG 2: prajurit + pemanah (menguji target & tekanan)
               → DIALOG PENDEK
                  → DUEL 1v1: PERWIRA/KOMANDAN  (menguji tangkis & membaca serangan)
                     → (opsional) BOSS RAJA / SET-PIECE
                        → DIALOG PENUTUP + konsekuensi cerita
```

Aturan pacing per babak: **8–14 menit**. Tidak ada menu inventori, tidak ada grinding, tidak ada peta. Hanya cerita + keputusan + pertarungan.

**Adegan non-tempur (D25/D27).** Supaya babak tidak terasa sebagai loop "dialog → pukul → dialog":
tiap babak punya **satu adegan memutuskan** yang hasilnya terasa di pertarungan berikutnya.
Yang sudah jadi:
- **Balai Keraton** (Babak III) — 5 tokoh nyata, 2 kursi (Patih & Senopati), 5 efek berbeda.
- **Balai Peta** (Babak IV) — memilih **urutan serangan** (3 rencana) + opsi kirim utusan; mengubah jumlah musuh dan darah bos.
- **Malam Penjagaan** (Babak V) — 3 pasukan, 4 pintu; satu pintu pasti kosong.
Rencana babak berikutnya: pembangunan kota (kanal/pasar/benteng) & pajak-logistik.

**Cutscene & banner (D24).** `src/cutscene.js` — data-driven: `{banner}`, `{cam}`, `{narration}`, `{fade}`, `{snap}`, `{sfx}`.
Semua teks cutscene ada di `src/game.js` (dua bahasa, lewat `this.n(id, en)`), judul banner di tabel `CH`.

## 3. Yang membuat "menegangkan" (ini inti desain baru)

RPG biasanya mengandalkan angka. Karena angka dihapus, ketegangan harus datang dari **informasi & waktu**:

1. **Tidak ada regen HP.** HP hanya pulih **antar gelombang** (sedikit) — jadi satu kesalahan di gelombang 1 masih terasa di gelombang 3.
2. **Telegraf serangan jelas tapi cepat.** Musuh menyala merah sebelum menyerang; serangan berat menyala **merah menyala + lebih lambat** (tidak bisa diblok, wajib elak).
3. **Stamina kecil & lambat pulih.** Menyerang terus = mati. Harus memilih: blok, elak, atau tekan.
4. **Tangkis (parry) adalah satu-satunya cara aman.** Blok saja menguras tenaga; tangkis memberi jeda + membuka serangan balasan.
5. **Jeda kamera (hitstop 55 ms) + getar + darah** setiap kena — rasa berat.
6. **Degup jantung** saat HP < 32.
7. **Musik prosedural naik tingkat per gelombang** (drum 72 → 128 BPM).
8. **Arena menyempit secara naratif**: obor padam, kabut menebal, pohon terbakar di gelombang akhir (rencana fase 2).
9. **Tidak ada checkpoint di tengah gelombang.** Mati = ulang dari gelombang yang sedang berjalan (bukan dari awal babak).

## 4. Sistem tempur final (tanpa stat)

| Aksi | Input | Biaya | Catatan |
|---|---|---|---|
| Serang ringan (kombo 3) | Klik kiri / J | 8–12 tenaga | hit ke-3 paling kuat |
| Serangan berat | Shift / K | 24 tenaga | lambat, mematahkan blok musuh |
| Mengelak | Spasi | 22 tenaga | kebal 0,26 dtk |
| Blok | Tahan klik kanan / L | menyerap tenaga | menahan 86% damage |
| **Tangkis** | Tekan blok **tepat** sebelum kena | +18 tenaga | musuh terhuyung 1,3 dtk |
| Jurus "Tebasan" | Q | 30, jeda 12 dtk | AoE 360°, menjatuhkan |

Tidak ada level, tidak ada angka naik. **Skill pemain = satu-satunya progresi** — cocok untuk game naratif pendek dan cocok untuk kompetisi waktu (speedrun / arena ranking nanti).

## 5. Konsekuensi cerita (menggantikan "pilihan RPG")

Pilihan tidak lagi mengubah stat, tapi mengubah **naskah & siapa yang masih hidup**:
- Dialog bercabang ringan (2 pilihan, tanpa sistem reputasi).
- Keputusan taktis di akhir pertarungan: *ampuni atau habisi* perwira yang kalah → memengaruhi dialog babak berikutnya.
- Ending tetap 1 garis besar (Majapahit tetap runtuh), tapi **epilog punya 3 varian** menurut siapa yang kau selamatkan.

## 6. Status mode perang besar (Total War) — DITUNDA, bukan dibuang

Karena kamu sebelumnya meminta perang antar kerajaan, aku simpan sebagai **set-piece opsional di fase 3**, bentuknya disederhanakan agar tidak butuh RTS penuh:

> **"Champion Mode"** — kamu tetap bertarung 1 karakter di tengah lapangan, sementara 200–400 prajurit bertarung sebagai *background* terskrip di sekelilingmu. Tujuannya: membunuh panji komandan musuh / bertahan 3 menit / tembus garis. Epik tanpa biaya AI pasukan penuh.

Kalau nanti mau Total War sungguhan, desainnya masih tersimpan di `06-perang-dan-kerajaan.md`.

## 7. Rating dewasa — apa artinya secara konkret

- Darah: partikel merah, noda di tanah, tidak ada model tubuh terpotong.
- Kekerasan naratif: pembantaian Bubat (1357) dan kejatuhan Trowangan (1478) digambarkan lewat dialog & suara, bukan tontonan gore.
- Tema: pengkhianatan, perang saudara, kekalahan yang tidak bisa dihindari.
- Tidak ada konten seksual.
- Label: **18+ / Mature** (darah, kekerasan, tema berat).

## 8. Bahasa ID + EN

- Semua teks lewat `src/i18n.js` + `src/dialogue.js` (dua bahasa berdampingan per baris).
- Tombol bahasa di layar judul (sudah jalan di greybox).
- Nanti: tambahkan pilihan di menu jeda + ingat pilihan pemain (`localStorage`).

## 9. Apa yang SUDAH jadi (greybox Babak I)

File: `greybox-babak-1.html` (satu file, bisa dibuka langsung di browser).

| Fitur | Status |
|---|---|
| Render 3D low-res 480×270 (piksel tajam) | ✅ |
| Arena rawa Hutan Tarik (pohon, kabut, obor, genangan) | ✅ |
| Gerak, kamera 3rd-person, lock target otomatis | ✅ |
| Kombo 3-hit, serangan berat, mengelak (i-frame), blok | ✅ |
| **Tangkis (parry)** + musuh terhuyung | ✅ |
| Jurus Tebasan (AoE, jeda 12 dtk) | ✅ |
| 3 gelombang: prajurit → prajurit+pemanah → **duel komandan** | ✅ |
| HP, tenaga, degup jantung, darah, getar kamera, hitstop | ✅ |
| Dialog pembuka/pendek/penutup (ID & EN) + letterbox | ✅ |
| Musik & SFX prosedural (WebAudio, tanpa file) | ✅ |
| Layar mati & menang | ✅ |
| Kontrol sentuh (joystick + 5 tombol, landscape) | ✅ |
| **Karakter 2.5D piksel** (bukan kotak lagi) | ✅ |
| Arena menyempit / obor padam saat gelombang | ✅ |
| Babak II: pantai Tuban, prajurit Yuan berzirah, bos Zhang Baihu | ✅ |
| Babak III: alun-alun Trowulan, prajurit bertombak (dash), Ranggalawe | ✅ |
| Babak IV: benteng Pejarakan, prajurit berperisai, Nambi | ✅ |
| **Balai Peta** — pilih urutan serangan, efek ke battle | ✅ (`src/map.js`) |
| Babak V: istana Trowulan, Dharmaputra, pembakar (bara api), Ra Kuti | ✅ |
| **Malam Penjagaan** — bagi 3 pengawal ke 4 pintu | ✅ (`src/guard.js`) |
| Bara api sebagai bahaya medan (5 darah / 0,55 dtk) | ✅ |
| **Cutscene + banner chapter** tiap babak | ✅ (`src/cutscene.js`) |
| **Balai Keraton** — tunjuk patih & senopati, efek ke battle | ✅ (`src/court.js`) |
| Adegan non-tempur lain (pembangunan kota, pajak, jaga istana, diplomasi) | ⬜ rencana (D27/D30) |

## 9a. Mekanik musuh per babak

| Babak | Musuh | Jawaban yang diminta dari pemain |
|---|---|---|
| I (1292–93) | prajurit Kediri, pemanah di tembok | dasar: kombo, elak, target |
| II (1293) | prajurit Yuan **berzirah** | serangan berat (ringan dipantulkan zirah) |
| III (1295) | prajurit **bertombak** (menerjang lurus 13 u/dtk), pemanah di perancah | elak ke **samping**, bukan mundur |
| IV (1316) | prajurit **berperisai** (`guard`), pengawal, pemanah di menara | **berputar** ke samping atau hantam perisai dengan serangan berat |
| V (1319) | **Dharmaputra** (menangkis serangan ringan), **pembakar** (bara di tanah), fase 2 Ra Kuti membakar pendopo | **jangan diam**: berpindah sambil menyerang, hindari lantai yang terbakar |

Uji perisai (headless Chromium): serangan ringanfrontal 20 → 4,4 (22%); ringan dari belakang 20 → 20; serangan berat dari depan 20 → 20 + perisai terbuka (stagger 0,85 dtk).

## 9b. Gaya visual 2.5D (keputusan baru)

Karakter **bukan** model 3D kotak lagi, tapi **sprite piksel yang berdiri di dunia 3D**:

| Lapisan | Cara |
|---|---|
| Tanah | tekstur piksel 32×32 diulang (NearestFilter) → terlihat pecahan piksel |
| Pohon, ilalang, obor | billboard piksel (selalu menghadap kamera) di dalam ruang 3D |
| **Karakter** | sprite piksel 36×48 (diperbesar 6×, NearestFilter) sebagai billboard |
| Bayangan | bulat gelap di tanah → memberi kesan "berdiri" |
| Kamera | 3D bebas (mengikuti pemain), tapi karakter selalu menghadap kamera |

Kenapa ini bagus:
- Persis seperti konsep yang kamu kirim: karakter **chunky pixel** dengan outline tebal & pola bata.
- Jauh lebih murah daripada model 3D bertekstur: 4 karakter × 8 pose = 32 gambar kecil, digambar prosedural saat start (0 KB aset).
- Animasi 8 frame cukup (idle, walkA, walkB, windup, swing, follow, block, hit).
- **Nanti bisa diganti sprite sheet PNG buatan tangan** tanpa mengubah kode: cukup tukar `frameTexture()`.

Keterbatasan yang disadari:
- Karakter tidak menerima pencahayaan dinamis (selalu warna sprite apa adanya) → sudah diakali dengan tint merah saat menyerang.
- Butuh penyesuaian sudut kamera supaya kesan 2.5D tetap enak (kamera sekarang 30–35° dari horizontal).
- Kalau nanti mau 4/8 arah hadap, tinggal tambah varian sprite per arah.

## 10. Langkah setelah greybox

1. **Uji rasa** — mainkan, catat: terlalu mudah? terlalu gelap? kombo terasa berat?
2. ~~Ganti model kotak → pixel~~ ✅ selesai (lihat §9b).
3. **Arena kedua**: gerbang Kediri (pengepungan) — uji ruang sempit.
4. **Kontrol sentuh** agar bisa dicoba di Android.
5. Baru lanjut menulis Babak II–IX dengan formula §2.
