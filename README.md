# MAJAPAHIT: WAR & EXTINCTION
### 3D Pixel Arena Action — dari Sumpah Palapa sampai Sirna Ilang Kertaning Bhumi

> **Status:** GREYBOX **BABAK I–IX · LENGKAP** — **11 arena + 1 arena NG+** (Hutan Tarik 1292 · Gerbang Kediri 1293 · Pantai Tuban 1293 · Alun-alun Trowulan 1295 · Benteng Pejarakan 1316 · Istana Trowulan 1319 · Sadeng 1331 · Bubat 1357 · Sungai Paregreg 1404 · Trowulan 1478 · Hujan 1477 [NG+]), cutscene + banner antarbabak, adegan non-tempur **Balai Keraton**, **Balai Peta**, **Malam Penjagaan**, **Karta**, **Protokol**, **Surat dan Cap** & **Arsip**, layar judul berfoto, **prolog 1527**, layar **“Yang Kau Tinggalkan”** (ringkasan 7 pilihan + angka *yang selamat* 0–9) sebelum TAMAT, **KRONIK** sembilan babak + **MODE TEATER** + **NG+ "kronik"** di layar judul (penanda kemajuan lokal), **pass sinematik v1.1–v1.2** (halo obor, debu melayang, ACES tone mapping, grading vignette+tint per arena, grain, lapis parallax, punch-in kamera, sprite detail: wajah/zirah/kaki/senjata), ambience prosedural (angin/air/drone + nada gamelan tiap gelombang), getar haptic di HP, keyboard **+ sentuh**, bisa dimainkan sampai akhir: Sirna Ilang Kertaning Bhumi (`greybox-babak-1.html`), **jeda** (ESC/P · tombol ❚❚), **suara nyala/mati** (M · preferensi tersimpan), dan **rangkaian uji otomatis tanpa browser** (`npm test`: 39 uji Node)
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

Struktur repo:

```
majapahit-war-extinction/
├─ README.md                  ← kamu di sini
├─ docs/
│  ├─ 00–05 …                 ← dokumen awal (RPG, mode perang) — sebagian besar SUDAH DILAMPAUI
│  ├─ 06-perang-dan-kerajaan.md ← ditunda ("Champion Mode")
│  ├─ 07-rekrutmen-hero.md    ← (DIBATALKAN — lihat 09)
│  ├─ 08-keputusan.md         ← log keputusan desain
│  ├─ 09-arah-arena-action.md ← ⭐ ARAH FINAL: arena action tanpa RPG
│  ├─ 10-story-log.md         ← ⭐ CATATAN STORY: naskah per adegan (I–IX) + catatan sejarah
│  └─ 11-desain-world.md      ← ⭐ DESAIN WORLD: prinsip, cetak biru arena, 11 arena
├─ greybox-babak-1.html       ← ⭐ BUILD SATU FILE (hasil `npm run build` — jangan diedit tangan)
├─ src/                       ← kode sumber (Vite + Three.js): game.js (alur & loop), world.js (arena),
│                               sprites.js/pixeltex.js (visual), enemy.js/player.js (tempur), dialogue.js,
│                               cutscene.js, 7 adegan non-tempur, i18n.js (ID/EN), audio.js, ngplus.js
├─ test/
│  ├─ unit/*.test.mjs         ← uji Node tanpa browser (`npm run test:unit`)
│  ├─ headless/               ← uji alur penuh, Game asli di Node dengan WebGLRenderer palsu (`npm run test:flow`)
│  └─ *.mjs, env.sh           ← skrip Playwright lama (butuh Chromium, opsional)
├─ screenshots/               ← tangkapan layar
├─ index.html                 ← semua CSS + overlay DOM (HUD, dialog, layar, panel adegan, sentuh)
├─ package.json · vite.config.js
└─ art/                       ← concept art
```

**Baca berurutan:** `09 → 10 → 11` (arah final, naskah, dunia). `00–05` adalah sejarah keputusan.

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
| 0 | Dokumen desain + concept art | ✅ selesai |
| 1 | Greybox: 1 karakter, 1 area, jalan + serang + kamera | ✅ selesai |
| 2 | Babak I "Hutan Tarik 1292" | ✅ selesai |
| ~~3~~ | ~~Sistem RPG: keris, skill Sumpah~~ | ✗ dibatalkan (`docs/09`) |
| 4 | Babak II–IX + 7 adegan non-tempur + cutscene/banner + ringkasan | ✅ selesai |
| 5 | Android (Capacitor) + Desktop (Tauri) build | belum dimulai |
| 6 | Polish: audio, visual pass, keseimbangan, uji otomatis | ✅ berjalan (uji Node ada; audio/visual masih proses) |

> Yang sudah ada sekarang adalah **versi lengkap yang bisa dimainkan dari prolog sampai epilog**.

---

## 4. Keputusan yang sudah diambil

| No | Keputusan | Hasil |
|---|---|---|
| 1 | Genre | **Arena action naratif, tanpa RPG** (`09`) |
| 2 | Battle | cutscene → dialog → adegan non-tempur → gelombang → duel komandan (sudah jadi, Babak I–IX) |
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
3. W A S D gerak · J / klik kiri serang · K / Shift serangan berat
   SPASI mengelak · L / klik kanan tahan blok (tekan tepat = TANGKIS) · Q jurus · TAB ganti target
   M suara nyala/mati · ESC atau P jeda (❚❚ di HUD) — jeda hanya saat bertarung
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
10. Arena 7 (Sadeng 1331) → **KI SADENG** · sebelum: **KARTA** (kerja paksa & pajak)
11. Arena 8 (Bubat 1357) → **JURU TANDANG** · sebelum: **PROTOKOL** (aturan kedatangan)
12. Arena 9 (Sungai Paregreg 1404) → **KI JURU** · sebelum: **SURAT & CAP**
13. Arena 10 (Trowulan 1478) → **KOMANDAN TERAKHIR** · sebelum: **ARSIP**
    · epilog → layar **YANG KAU TINGGALKAN** (ringkasan 7 pilihan + yang selamat) → TAMAT → tombol **NG+** terbuka
    · NG+ menambah **selingan hujan 1477** (lawan: **PENJAGA JALAN**) dan catatan pinggir halaman di tiap banner

**Di HP:** kontrol sentuh otomatis aktif (joystick kiri, tombol SERANG/BERAT/ELAK/BLOK/JURUS).
Mainkan dalam posisi **landscape**.
```

Untuk mengubah kode: `npm install` lalu `npm run dev`, build ulang dengan `npm run build`
(= `vite build` + salin `dist/index.html` → `greybox-babak-1.html`, satu file mandiri).

### Uji otomatis

**Tanpa browser** (Node ≥ 20, tidak butuh apa pun lagi) — inilah yang dijalankan `npm test`:

```bash
npm run test:unit    # 30 uji: data musuh, dialog, pembatalan run, tempur, cutscene (DOM palsu)
npm run test:flow    #  9 uji: Game ASLI di Node (WebGLRenderer palsu) — alur penuh 11 arena sampai TAMAT,
                     #          mati → ULANGI / MENU tanpa bos hantu, bos fase 2, jeda, TAB, bara, NG+, suara
npm test             # keduanya
```

Uji alur memakai "autopilot" (frame 60 Hz, dialog & adegan dikonfirmasi otomatis, musuh dibunuh otomatis,
`timeScale` 25×) — satu run penuh ± 10 detik. Setiap uji regresi diverifikasi **gagal pada kode lama**.

**Dengan Chromium** (opsional, skrip Playwright lama, butuh lib grafis sistem):

```bash
npx playwright install chromium
source test/env.sh && node test/playtest2.mjs   # main penuh sampai layar akhir
source test/env.sh && node test/touchtest.mjs   # kontrol sentuh di Pixel 7 landscape
```

## 5. Concept art
- `art/concept-karakter-bhayangkara.png` — protagonist generasi I (Rangga Wira)
- `art/concept-dunia-trowulan.png` — Trowulan era puncak (golden hour)
