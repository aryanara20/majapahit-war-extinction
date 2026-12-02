# 12 — AUDIT KODE & PERBAIKAN (Desember 2026)

Audit menyeluruh `src/` (≈ 9.500 baris, Vite 5 + Three.js 0.169) + `index.html`, kemudian perbaikan
langsung diterapkan. Setiap perbaikan yang disebut **REGRESI** punya uji otomatis yang *terbukti gagal pada
kode lama* dan lolos pada kode baru.

Jalankan semua uji: `npm test` → **39/39** (30 unit + 9 alur penuh headless, tanpa browser).
Build: `npm run build` bersih, `greybox-babak-1.html` == `dist/index.html`.

---

## A. Bug kritis (membekukan / merusak permainan)

| # | Gejala di pemain | Akar masalah | Perbaikan |
|---|---|---|---|
| 1 | **Mati → ULANGI / MENU → MULAI**: arena baru langsung sempit & gelap, dialog aneh menimpa intro, **bos muncul di tengah gelombang 1**, bos dobel di akhir | Alur lama (`_runFlow`) tetap hidup: `waitForClear()` polling rAF tanpa cara membatalkan; saat arena baru dibangun `enemies = []` → polling lama *resolve sukses* → `healPlayer → tightenStage → say(wave2) → runBoss`. `startRun()` tidak membatalkan apa pun | **REGRESI.** `src/runabort.js` (`RUN_ABORTED`); `abortRun()` (generasi run `_runGen`, menolak semua `wait()`/`say()`/`waitForClear()`/`openScene()`/cutscene yang menggantung, menutup adegan); `startRun()` = `abortRun()` lalu alur baru menangkap `RUN_ABORTED`; `toTitle()` juga membatalkan; `waitForClear()` berhenti polling saat dibatalkan; timer layar tewas 0,9 dtk terikat generasi run |
| 2 | **Berdiri di bara sampai darah habis → layar membeku** | `updateFires()` menugaskan `this.player.alive = false`; `alive` adalah getter hanya-baca → `TypeError` di dalam `frame()` → loop animasi Three berhenti | **REGRESI.** `player.dead = true` (satu-satunya sumber kebenaran) |
| 3 | Setelah bos mana pun masuk fase 2, **semua bos & run berikutnya lebih cepat permanen** | Fase 2 menulis `PARAMS[type].speed` (objek bersama) | **REGRESI.** `this.p = { ...PARAMS[type] }` per musuh; PARAMS diekspor & diuji tidak berubah |
| 4 | Dialog "melompat" dua baris per klik | Dua listener klik terpasang | Satu listener; `cancel()`; uji hitungan klik = baris × 2 |
| 5 | Cutscene tidak bisa dilewati/dibatalkan; jeda tidak dihormati; `hold` satuan kacau | `cutscene.js` lama | Tulis ulang: `hold` dalam **detik**, `skip()`/`cancel()`, sadar-jeda, hint **LEWATI** (SPASI/ENTER), `fast` untuk mode teater |
| 6 | Bunyi "meledak" saat suara dinyalakan lagi; gong ganda | Scheduler audio tetap jalan saat bisu; gong tanpa penjaga | Scheduler sadar-mute, buffer derau bersama, `buzz()`, `setTension()` |
| 7 | Hanya 3 bos pertama yang diperbesar; jenis musuh tak dikenal → crash | Daftar bos hard-code; kunci `ranggalawe` ganda | `BOSS_TYPES` (`characters.js`) satu sumber kebenaran; fallback `soldier` |
| 8 | Memori GPU membengkak setelah beberapa gelombang | Geometri/material partikel & pejuang dibuat per spawn tanpa dispose | Cache `planeGeo`/geo+mat partikel; `disposeFighter()`, `Enemy.dispose()` |
| 9 | **Mode teater menandai kemajuan** (tanda KRONIK terisi tanpa memainkan) | `ban()` selalu mencatat | `ban(key, record = true)`; teater memanggil `record = false` |
| 10 | Warning tekstur di konsol, sprite blur | `MinimalFilter` bukan filter Three yang ada | `NearestFilter` |

## B. Pemain tidak punya cara jeda / membisukan

Ditambahkan (belum ada sebelumnya):
- **Layar jeda** — ESC / P / tombol ❚❚ di HUD; hanya saat bertarung (ditolak saat dialog/cutscene/adegan); saat jaga `frame()` hanya render.
- **Suara nyala/mati** — M / tombol di layar judul & jeda; preferensi tersimpan di `localStorage`.
- Hint kontrol memuat ESC; hint **LEWATI** pada cutscene; prolog NG+ berbentuk kartu seperti babak lain.

## C. Bahasa Inggris setengah jadi

Balai Keraton, Balai Peta, Malam Penjagaan, Karta, label ● Protokol/Surat/Arsip hanya punya teks ID.
Semua kartu kini punya `subEn`/bahasa sadar-`LANG`; diuji (data.test).

## D. Kualitas kode & infrastruktur

- `package.json`: `main: index.js` (file tak ada) dihapus; script `test`, `test:unit`, `test:flow` ditambah.
- **Harness uji tanpa browser** (`test/headless/`): loader `register.mjs` → `hooks.mjs` mengalihkan `'three'` ke
  `three-stub.mjs` (three asli, `WebGLRenderer` palsu yang menghitung `render()`), DOM palsu (`test/unit/fakedom.mjs`).
  `Game` **asli** dijalankan di Node dengan autopilot 60 Hz: 11 arena + selingan NG+ sampai TAMAT dalam ± 10 dtk.
- `Game.timeScale` (default 1) hanya untuk mempercepat `wait()` di uji.
- `README.md`: struktur repo (`shots/` → `screenshots/`, `test/`), roadmap yang sudah dilampaui, kontrol lengkap
  (J/K/L/M/ESC), bos & adegan arena 7–10 sesuai kode, cara uji.
- Kecil: `NG_QUOTES.HJ` (catatan pinggir halaman selingan hujan), typo `'Air pundao.'` → `'Air naik perlahan.'`,
  label tombol suara terbalik.

## E. API internal yang berubah (bagi yang mengubah kode)

- `Game.openScene(scene, ...)` menggantikan panggilan `scene.open()` langsung; hasil `{aborted:true}` → `RUN_ABORTED`.
- `Game.ban(key, record = true)`.
- `Cutscene.play()` menolak `RUN_ABORTED` saat `cancel()`; `step.hold` = detik.
- `characters.js`: `BOSS_TYPES`, `disposeFighter`; `enemy.js`: `PARAMS` diekspor, `Enemy.isBoss`, `dispose()`.
- `Ringkasan.open()` = alias `show()` (nama seragam untuk `openScene`).

## F. Belum dikerjakan / sisa risiko

1. **Verifikasi visual di browser asli belum dilakukan** di lingkungan ini (Chromium Playwright tidak dapat dipasang).
   Build bersih dan 39 uji Node lulus, tetapi tampilan jeda, tombol suara, dan hint sebaiknya dicek mata manusi:
   `npm run dev` → buka, mainkan sampai mati → ULANGI, tekan ESC, M.
2. 46 skrip Playwright lama di `test/*.mjs` masih ada (opsional, butuh lib grafis); bisa dirapikan ke `test/playwright/`.
3. Belum ada lint/format (ESLint/Prettier) dan CI — `npm test` ± 1 menit, cocok untuk GitHub Actions.
4. `localStorage` progres tanpa nomor versi; tidak ada simpanan di tengah run (hanya babak terjauh).
5. `docs/00–05` menggambarkan arah RPG yang sudah dibatalkan (`docs/09` adalah sumber kebenaran).
6. Android (Capacitor) / Desktop (Tauri) belum dimulai; audio masih prosedural (tanpa berkas).
