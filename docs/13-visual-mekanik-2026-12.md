# 13 — Peningkatan Visual & Mekanik (Desember 2026)

Laporan ini mendampingi `docs/12-audit-kode-2026-12.md`. Audit memperbaiki *bug*; putaran ini menambah
**variasi mekanik** (game tidak lagi tempur terus-menerus) dan **keragaman visual** per arena.
Build: `npm run build` → `dist/index.html` = `greybox-babak-1.html`. Tes: `npm test` = 37 unit + 10 alur headless.

---

## A. Kondisi visual sebelum

Semua arena memakai satu resep pencahayaan yang sama: `HemisphereLight` cerah + satu `DirectionalLight`,
langit biru `scene.background` polos, air berupa bidang statis satu warna, dan hanya arena `hujan` yang punya cuaca.
Akibatnya babak-babak yang seharusnya berbeda suasana (Bubat yang kelam, istana yang terbakar, Sirna yang penuh asap)
tampil nyaris identik. Tidak ada jejak darah di tanah, tidak ada umpan balik visual saat HP kritis, dan panel UI polos.

## B. Yang ditambahkan (visual)

| Lapisan | Sebelum | Sesudah |
|---|---|---|
| Langit | warna polos | kubah gradien per arena (`SphereGeometry` vertex-color, zenith→horizon) + piringan matahari/bulan (kecuali sadeng/paregreg/hujan yang mendung) |
| Cahaya | satu resep | tabel `LIGHT` 12 arena: hemi/sun/rim warna + intensitas + posisi. Gerbang = senja jingga; Istana = malam merah terbakar; Sirna = kelabu berasap; Bubat/Paregreg = abu-abu; Hujan = gelap kebiruan |
| Air | bidang statis | tekstur `waterTile()` dianimasikan (`state.waterY`) |
| Cuaca | hanya hujan | partikel `WEATHER`: **bara** (istana, sirna), **abu** (bubat, paregreg), **daun** (hutan, sadeng, sawah), **debu** (pantai, pejarakan, gerbang, alun) |
| Asap | — | kolom asap (sirna, istana) |
| Darah | — | decal darah 18 bidang berputar (`spawnDecal` saat musuh/sekutu tumbang, `clearDecals` saat ganti arena) |
| HP kritis | — | `#stage.lowhp` saat HP < 30 %: vignette merah berdenyut, saturasi turun |
| Bos tewas | — | hit-stop 0,42 s + zoom punch + gong |
| UI | polos | ornamen CSS: ukiran `#dlgBox`, ujung `#bossBar`, latar `#chapterBanner`; HUD sekutu (`#allyWrap/#allyPips`), bar waktu pengepungan (`#siegeBar`) |

Pipeline dasar tidak berubah (480×270 pixelated, ACESFilmic, billboard `MeshBasicMaterial`) — hanya lapisan
atasnya yang diperkaya, sehingga performa dan gaya "pixel" tetap.

> Catatan: verifikasi visual di browser belum dilakukan di sandbox ini (Playwright Chromium tidak bisa dipasang).
> Yang sudah diverifikasi: build bersih, `node --check` semua `src/*.js`, dan tes headless (logika).

## C. Yang ditambahkan (mekanik)

Alur `Game._runFlow` sekarang:

```
… karta → sadeng → [penutup VI] → BUILD → bubat → paregreg → hujan (NG+) → SIEGE → bos sirna → ringkasan
```

### C.1 BABAK VI·2 — MEMBANGUN TROWULAN (1334–1350)  — `src/build.js`

Mini-game membangun kota di peta 8×6 selama **5 tahun** (5 giliran). Kas awal 8; tiap tahun dapat penghasilan
dan satu peristiwa (7 kejadian, ada yang berbentuk teka-teki logika dengan hadiah `prot` = perlindungan).

| Bangunan | Harga | Efek |
|---|---|---|
| Pasar | 3 | penghasilan tinggi |
| Pedudan | 2 | penduduk (skor) |
| Bendung | 3 | **hanya di sel sungai**, mengairi 8 tetangga → sawah jadi subur |
| Benteng | 4 | +1 prajurit sekutu di babak terakhir |
| Candi | 5 | skor besar |

`scoreCity` → tier: **TROWULAN MAKMUR** (≥30) / **KOTA YANG HIDUP** (≥20) / **KOTA YANG BERTAHAN** (≥10) /
**KOTA YANG LETA** → bonus heal 14/10/6/3, prajurit 2/1/0/0, HP maks +24/16/8/0.
Kontrol: klik kartu bangunan atau tombol **1–5** untuk memilih, **klik sel** untuk memasang/membongkar,
**Enter / Spasi** (atau tombol di panel) untuk mengakhiri tahun. Ada `Build.auto()` untuk mode otomatis
(dipakai tes headless). Hasil kota juga muncul di `ringkasan.js` (`KOTA YANG DIBANGUN`) dan memengaruhi tier Legacy.

### C.2 PERANG BESAR — 1478  — `Game.playSirna`, `src/ally.js`

Sebelum duel bos terakhir, ada pengepungan **48 detik**:
- pemain didampingi **prajurit sekutu** (2–6 tergantung hasil pembangunan); mereka bermartabat sendiri:
  mendekati musuh, windup 0,34 s, memukul 7 dmg, bisa tewas (mayatnya dibuang setelah 2,4 s, meninggalkan decal darah);
- musuh memilih sasaran terdekat (pemain diberi bobot 0,72 agar tetap utama), sehingga bisa berpindah ke sekutu;
- **5 gelombang** dengan komposisi campuran (bayaran, prajurit kota, pemanah kota, komandan, tandang); gelombang 3 dipimpin
  seorang komandan; pemanah gerbang menembak dari `{x:±4.5, y:3.4, z:8.6}`;
- kota terbakar (bara acak ≤ 7), warga dievakuasi, HP panglima ×0,55;
- selesai bila waktu habis **dan** semua gelombang keluar **dan** tidak ada musuh hidup; ditolak `RUN_ABORTED` bila pemain mati / `abortRun()`;
- heal akhir `20 + 4 × sekutu yang masih hidup`, lalu cutscene penutupan gerbang → duel **KOMANDAN TERAKHIR**.

HUD: `#allyPips` = ● per sekutu **hidup**; `#siegeFill` = sisa waktu.

## D. Pengujian

- `test/unit/build.test.mjs` (7): ekonomi, `canPlace` bendung hanya di sungai, `endYear` + penghasilan, 4 tier skor, EVENTS punya `prot`, `auto()` mencapai ≥ makmur, `close()` me-resolve.
- `test/headless/flow.test.mjs` (10): alur penuh (12 arena, 10 bos, mini-game, pengepungan), uji khusus **PERANG BESAR**
  (sekutu melukai, sekutu tewas, sasaran berpindah, pengepungan selesai, `endSiege`, `abortRun` menolak `RUN_ABORTED`), regresi lama.
- Pitfall yang ditemukan: **jangan** memakai `assert.equal(a, b)` pada objek game (Player/Enemy/Ally). Saat gagal,
  Node membuat diff dengan `util.inspect` terhadap graf THREE + DOM → RSS naik 200–300 MB/detik → OOM (exit 137).
  Pakai `assert.ok(a === b, pesan)` — helper `isSame` ditambahkan di `flow.test.mjs`.

## E. Berkas

- baru: `src/build.js`, `src/ally.js`, `test/unit/build.test.mjs`
- diubah: `src/game.js` (integrasi, HUD, decal, siege, `buildScene`, `playSirna`), `src/world.js` (`LIGHT`, `WEATHER`, kubah langit, air, asap),
  `index.html` (panel `#build`, HUD, `.lowhp`, ornamen), `src/dialogue.js` (`buildIntro`, `siegeStart`), `src/ngplus.js` (`NG_QUOTES.VI2`),
  `src/ringkasan.js` (`rows.kota`, tier kota), `src/enemy.js` (idle bila pemain mati), `test/headless/flow.test.mjs`
