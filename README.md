# MAJAPAHIT: WAR & EXTINCTION
### 3D Pixel Arena Action — dari Sumpah Palapa sampai Sirna Ilang Kertaning Bhumi

> **Status:** GREYBOX **BABAK I–IX · LENGKAP** — **11 arena + 1 arena NG+** (Hutan Tarik 1292 · Gerbang Kediri 1293 · Pantai Tuban 1293 · Alun-alun Trowulan 1295 · Benteng Pejarakan 1316 · Istana Trowulan 1319 · Sadeng 1331 · Bubat 1357 · Sungai Paregreg 1404 · Trowulan 1478 · Hujan 1477 [NG+]), cutscene + banner antarbabak, adegan non-tempur **Balai Keraton**, **Balai Peta**, **Malam Penjagaan**, **Karta**, **Protokol**, **Surat dan Cap** & **Arsip**, layar judul berfoto, **prolog 1527**, layar **“Yang Kau Tinggalkan”** (ringkasan 7 pilihan + angka *yang selamat* 0–9) sebelum TAMAT, **KRONIK** sembilan babak + **MODE TEATER** + **NG+ "kronik"** di layar judul (penanda kemajuan lokal), **pass sinematik v1.1–v1.2** (halo obor, debu melayang, ACES tone mapping, grading vignette+tint per arena, grain, lapis parallax, punch-in kamera, sprite detail: wajah/zirah/kaki/senjata), ambience prosedural (angin/air/drone + nada gamelan tiap gelombang), getar haptic di HP, keyboard **+ sentuh**, bisa dimainkan sampai akhir: Sirna Ilang Kertaning Bhumi (`greybox-babak-1.html`)
> **Genre final:** arena action naratif — **bukan RPG**. Cutscene → dialog → (adegan keraton) → gelombang prajurit → duel komandan.
> **Tujuan akhir:** 1 codebase → Web (XAMPP) + Android (WebView) + Desktop (Windows/Linux)
> **Rating:** dewasa (18+) · **Bahasa:** ID + EN

---

## 1. Cara memasang di komputermu

Repo ini dibuat di workspace agent, **bukan** langsung di laptopmu. Pindahkan seperti ini:

```
1. Download / copy folder "majapahit-war-extinction"
2. Taruh di:  C:\xampp\htdocs\project_game\majapahit-war-extinction
3. Jalankan XAMPP → start Apache
4. Buka:      http://localhost/project_game/majapahit-war-extinction/
```

Struktur saat ini (dokumen desain dulu, kode menyusul):

```
majapahit-war-extinction/
├─ README.md                  ← kamu di sini
├─ docs/
│  ├─ 00-visi-dan-genre.md    ← RPG macam apa, loop permainannya
│  ├─ 01-teknologi.md         ← stack, 3D pixel pipeline, build Android/Desktop
│  ├─ 02-dunia.md             ← desain world, peta, region, level design Trowulan
│  ├─ 03-karakter.md          ← roster karakter + spesifikasi visual pixel
│  ├─ 04-cerita-chapter.md    ← 9 babak berbasis sejarah 1293–1527
│  ├─ 05-sistem-rpg.md        ← stat, skill tree "Sumpah", combat
│  ├─ 06-perang-dan-kerajaan.md ← MODE PERANG ala Total War + peta kerajaan
│  ├─ 07-rekrutmen-hero.md    ← (DIBATALKAN — lihat 09)
│  ├─ 08-keputusan.md         ← log keputusan desain
│  ├─ 09-arah-arena-action.md ← ARAH FINAL: arena action tanpa RPG
│  ├─ 10-story-log.md         ← ⭐ CATATAN STORY: naskah per adegan (I–IX) + catatan sejarah
│  └─ 11-desain-world.md      ← ⭐ DESAIN WORLD: prinsip, cetak biru arena, 11 arena, ide lanjutan (bertanda ✅ = sudah masuk)
├─ greybox-babak-1.html       ← ⭐ GAME GREYBOX (buka langsung di browser)
├─ src/                       ← kode sumber (Vite + Three.js)
├─ shots/                     ← tangkapan layar hasil uji otomatis
├─ index.html · package.json · vite.config.js
├─ art/                       ← concept art
├─ assets/                    ← (nanti) model .glb, tekstur, audio
└─ src/                       ← (nanti) kode game
```

**Baca berurutan:** `00 → 01 → 02 → 03 → 04 → 05`.

---

## 2. Ringkasan keputusan desain (versi 1 halaman)

| Aspek | Keputusan | Alasan |
|---|---|---|
| Genre | **Arena action naratif — tanpa RPG** (`09`) | keputusan pemilik proyek: RPG dihilangkan |
| Struktur | Dialog → gelombang prajurit → duel komandan/raja | semua battle diawali dialog, langsung di arena |
| Progresi | **tidak ada stat/level**; skill pemain satu-satunya progresi | fokus ketegangan, bukan angka |
| Mode perang besar | ditunda ke fase 3 sebagai "Champion Mode" (`06`) | biaya Total War penuh terlalu tinggi |
| Kamera | 3rd-person *fixed-angle isometric-ish* (35–45°) + free-look saat eksplorasi | Murah secara teknis, khas game pixel modern |
| Gaya visual | **3D pixel**: model low-poly (300–900 tri) + tekstur 16–32px, render ke target 480×270 lalu di-upscale *nearest* | Retro tapi tetap 3D; ringan di HP |
| Protagonis | **Garis keturunan Wira** — 9 generasi Bhayangkara, satu per babak | melintasi 234 tahun dengan 1 keluarga |
| Objek pusaka | **Keris Nagari** — kini hanya benda cerita, bukan sistem skill | tidak ada progresi angka |
| Batasan cerita | Sejarah **tidak bisa diubah**; pilihan pemain menentukan siapa yang selamat & apa yang dikenang | menghormati sejarah |
| Stack | Vite + TypeScript + Three.js (+ Capacitor, + Tauri) | Satu kode, tiga platform, cocok dengan XAMPP |
| Babak | 1 prolog + **9 chapter** + epilog | Dari 1293 (berdiri) → 1527 (padam) |
| Variasi adegan | tiap babak: **cutscene + banner**, satu **adegan non-tempur** (keraton / peta perang / bagi pengawal), lalu battle | bukan cuma loop dialog+battle |

---

## 3. Roadmap ringkas

| Fase | Isi | Estimasi (santai) |
|---|---|---|
| 0 | Dokumen desain (sekarang) + concept art | ✅ selesai |
| 1 | Greybox: 1 karakter, 1 area (alun-alun Trowulan), jalan + serang + kamera | 1–2 minggu |
| 2 | Vertical slice Babak I "Hutan Tarik & Bubat 1293" (10–15 menit main) | 3–4 minggu |
| 3 | Sistem RPG: keris, skill Sumpah, dialog, save | 3–4 minggu |
| 4 | Chapter II–IV konten | 6–8 minggu |
| 5 | Android (Capacitor) + Desktop (Tauri) build | 1–2 minggu |
| 6 | Chapter V–IX + polish + audio | 8+ minggu |

> Catatan realistis: game ini **proyek jangka panjang**. Yang penting sekarang: keputusan desain benar dulu, baru kode.

---

## 4. Keputusan yang sudah diambil

| No | Keputusan | Hasil |
|---|---|---|
| 1 | Genre | **Arena action naratif, tanpa RPG** (`09`) |
| 2 | Battle | cutscene → dialog → adegan keraton → gelombang → duel komandan (sudah jadi di greybox, Babak I–III) |
| 3 | Protagonis | Lini 9 generasi "Wira" (kerangka cerita tetap) |
| 4 | Visual | **2.5D pixel**: karakter & pohon = sprite piksel, dunia = 3D (`docs/09` §9b) |
| 5 | Platform | **Web/XAMPP dulu**, lalu Capacitor & Tauri |
| 6 | Rating & bahasa | **Dewasa (18+)**, **ID + EN** |

Sisa pertanyaan terbuka ada di `docs/08-keputusan.md` §2.

## 4b. Cara memainkan greybox

```
1. Buka file:  greybox-babak-1.html   (klik dua kali / drag ke browser)
   — atau lewat XAMPP: http://localhost/project_game/majapahit-war-extinction/greybox-babak-1.html
2. Klik MULAI → lewati dialog dengan klik/SPASI
3. W A S D gerak · Klik kiri serang · Shift serangan berat
   Spasi mengelak · Klik kanan tahan blok (tekan tepat = TANGKIS) · Q jurus · TAB ganti target
4. Arena 1 (Hutan Tarik 1292): 3 prajurit → 3 prajurit + pemanah → Raden Ardharaja
5. Arena 2 (Gerbang Kediri 1293): 4 prajurit → 3 prajurit + 2 pemanah di tembok → Tumenggung Surantika
6. Arena 3 (Pantai Tuban 1293): 3 prajurit Yuan berzirah → 4 prajurit Yuan → Zhang Baihu → penobatan
7. Arena 4 (Alun-alun Trowulan 1295): 2 prajurit bertombak + 1 prajurit → 5 musuh (2 pemanah di perancah) → RANGGALAWE
   · Sebelum bertarung: **BALAI KERATON** — tunjuk **Patih** & **Senopati**; pilihanmu mengubah pertarungan
     (pulih +20/gelombang · HP bos −20% · 1 musuh lebih sedikit · jeda jurus 8 s · tenaga +30%)
   · Lawan bertombak **menerjang lurus** — elak ke samping, jangan mundur
   (arena menyempit & obor padam tiap gelombang — makin sempit, makin gelap, makin sedikit ruang)
   · Tiap babak dibuka **cutscene**: letterbox, kamera sinematik, narasi, lalu **banner chapter** + gong
8. Arena 5 (Benteng Pejarakan 1316): 3 prajurit berperisai → 5 musuh (2 pemanah di menara) → **NAMBI**
   · Sebelum bertarung: **BALAI PETA** — pilih urutan serangan (mengubah jumlah musuh & darah Nambi)
   · Prajurit berperisai hanya menahan serangan **dari depan** — putar ke samping, atau hantam dengan serangan berat (perisai terbuka)
9. Arena 6 (Istana Trowulan 1319): 4 Dharmaputra → 2 pembakar + 3 Dharmaputra → **RA KUTI**
   · Sebelum bertarung: **MALAM PENJAGAAN** — 3 pasukan untuk 4 pintu; pilih 3
   · **Jangan berdiri di lantai yang terbakar**: kendi api pembakar dan fase 2 Ra Kuti meninggalkan bara (5 darah / 0,55 dtk)
   · Dharmaputra menangkis sebagian serangan ringan — pakai serangan berat atau jurus

**Di HP:** kontrol sentuh otomatis aktif (joystick kiri, tombol SERANG/BERAT/ELAK/BLOK/JURUS).
Mainkan dalam posisi **landscape**.
```

Untuk mengubah kode: `npm install` lalu `npm run dev`, build ulang dengan
`npx vite build && cp dist/index.html greybox-babak-1.html` (hasilnya satu file `dist/index.html`).

### Uji otomatis (butuh Chromium Playwright)

```bash
bash test/setup-libs.sh                 # sekali saja: pasang lib grafis
npx playwright install chromium         # sekali saja
source test/env.sh && node test/playtest2.mjs   # main penuh Babak I → II → III sampai layar akhir
source test/env.sh && node test/touchtest.mjs   # kontrol sentuh di Pixel 7 landscape
```

Hasil uji terakhir: **tidak ada error**, alur berakhir di `end: true` dengan bos `kuti`,
pilihan Balai Keraton (`patih: nambi`, `senopati: sora`), Balai Peta (`plan: pejarakan`) dan
Malam Penjagaan (`posts: gerbang/pasar/pendopo`) tercatat.

## 5. Concept art
- `art/concept-karakter-bhayangkara.png` — protagonist generasi I (Rangga Wira)
- `art/concept-dunia-trowulan.png` — Trowulan era puncak (golden hour)
