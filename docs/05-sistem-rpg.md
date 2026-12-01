# 05 — SISTEM RPG

## 1. Statistik (5 atribut, angka kecil — mudah dibaca di layar kecil)

| Atribut | Fungsi | Efek |
|---|---|---|
| **Kasekten** (ATK) | kekuatan serangan | +damage fisik |
| **Ketangkasan** (AGI) | kecepatan, i-frame dodge | -waktu animasi, +durasi dodge invuln |
| **Ketahanan** (VIT) | HP & poin *tahan* (block) | +HP, +stamina saat menahan |
| **Wicaksana** (WIS) | kekuatan keris & dialog | +damage keris, +opsi dialog halus |
| **Kawibawan** (CHA) | reputasi & harga | +diskon toko, +NPC mau membantu |

Formula damage: `dmg = (ATK * w_senjata) - (DEF_target * 0.6)` dengan variasi ±10%. **Sengaja sederhana** — biar fokus ke timing, bukan spreadsheet.

## 2. Progresi: KERIS NAGARI sebagai "karakter kedua"

Keris punya 4 tingkat yang tumbuh sepanjang 9 babak, dan **tidak reset antar generasi**:

```
Keris Nagari
├─ Tingkat 1 "Bilah Baru"     (B.I)   : 1 slot skill
├─ Tingkat 2 "Bilah Berpamor" (B.III) : 2 slot + dash-serang
├─ Tingkat 3 "Bilah Beringatan"(B.VI) : 3 slot + "Ingatan Lawan" (baca serangan)
└─ Tingkat 4 "Bilah Terakhir" (B.VIII): 4 slot + "Sumpah Terakhir" (ultimate)
```

Setiap kali pemain menyelesaikan babak, keris menyerap **Nagar** (memori). Pemain memilih 1 dari 3 nagar → itu menentukan skill yang diwariskan ke generasi berikutnya. **Ini mekanik "legacy"**: build-mu adalah cerita keluargamu.

## 3. Tiga jalur Sumpah (skill tree)

| Jalur | Tema | Contoh skill |
|---|---|---|
| **Bhayangkara** (tempur) | pengawal | *Tebasan Bata* (AoE), *Tameng Hidup* (taunt), *Langkah Bayangan* (dash+invuln) |
| **Nararya** (komando) | perwira | *Panji Tegak* (buff unit), *Perintah Kepung*, *Seruan Mundur* (War Mode) |
| **Empu** (pusaka) | mistik | *Baca Pamor* (slow-mo & reveal), *Tusuk Wicaksana* (damage ke musuh yang menyerang dari belakang), *Sumpah Terakhir* |

Aturan: pemain bisa mengambil dari 3 jalur, tapi kapasitas nagar terbatas → **tidak bisa jadi sempurna**. Ini disengaja.

## 4. Combat (action, 3 lapis)

**Lapis 1 — dasar**
- Combo ringan 3-hit, berat (charge 0.6 s), **parry** (jendela 0.22 s, memberi *poin tahan*), dodge 0.35 s dengan i-frame.
- Stamina: 100, regen 18/s; serangan berat memakan 25. **Tanpa stamina, tidak bisa blok** — bukan tidak bisa bergerak.
- Hitstop 60 ms saat hit terasa + screen shake kecil. Ini yang membuat combat "berisi".

**Lapis 2 — senjata (mengubah rasa, bukan angka)**
| Senjata | Kelebihan | Kekurangan |
|---|---|---|
| Tombak | jangkauan panjang, tusuk | combo lambat |
| Pedang + tameng | seimbang, block kuat | damage kecil |
| Keris ganda | cepat, crit dari belakang | tak bisa block besar |
| Busur | ranged, jaga jarak | lemah jarak dekat |
| Trisula kapal | AoE lebar di ruang sempit | berat di darat |

**Lapis 3 — War Mode (set-piece)**
- 20–60 unit, dua formasi (garis & sayap), 4 perintah: `Maju, Tahan, Tembak, Mundur`.
- Pemain tetap bertarung sebagai satu entitas, tapi bisa menekan tombol perintah → unit bergerak.
- Morale: kalau pemain mati/di-repel, unit panik. Kalau pemain membunuh perwira lawan, unit lawan bubar.
- Target: 3–5 menit per set-piece, 2–4 set-piece per babak.

## 5. Dialog & reputasi
- Dialog bercabang dengan tag: `[Jujur] [Licik] [Wicaksana] [Diam]`.
- Reputasi 2 sumbu: **Kesetiaan** (pada atasan) ↔ **Kebenaran** (pada nilai). Bukan baik/jahat.
- Konsekuensi: siapa yang muncul di babak berikutnya, akses ruang keraton, harga toko, dan 5 varian epilog.
- **Aturan penting:** tidak ada pilihan yang membatalkan sejarah. Semua pilihan mengubah *detail* sejarah.

## 6. Sistem pendukung
- **Codex/prasasti**: 40–60 entri, terbuka lewat eksplorasi. Semua bersumber nyata (Pararaton, Nagarakretagama, prasasti, catatan Portugis).
- **Save**: 3 slot + auto-save di tiap babak. Progresi keris berlaku lintas babak (satu "run").
- **Aksesibilitas**: skala UI 3 tingkat, teks besar, warna aman buta warna, opsi matikan screen shake/hitstop, mode "cerita" (damage diterima -50%).
- **Bahasa**: ID default, EN opsional. Semua teks di `src/data/*.json`.

## 7. Keputusan (SUDAH DIJAWAB) — lihat `08-keputusan.md`

| No | Pertanyaan | Hasil |
|---|---|---|
| 1 | Combat | **A + C**: duel action real-time, perang besar pakai **mode perang ala Total War** (`06`) |
| 2 | Protagonis | **A** lini 9 generasi + **rekrutmen hero sejarah** (`07`) |
| 3 | Visual | **A** low-poly + tekstur pixel |
| 4 | Platform pertama | **A** Web/XAMPP dulu |

## 8. Anggaran scope (jujur)
- Kalau 1 orang, sisa waktu: **vertical slice Babak I** = 1–2 bulan. Full 9 babak = 1,5–3 tahun.
- Rekomendasi: bangun **1 babak yang benar-benar enak**, rilis sebagai demo gratis (itch.io + web), pakai feedback untuk memutuskan lanjut.
