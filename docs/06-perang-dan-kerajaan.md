# 06 — MODE PERANG (ala Total War) + PETA KERAJAAN

> Menjawab permintaanmu: *"kalau seperti Total War nantinya bisa? ada bisa untuk perang antar kerajaan juga"* → **Bisa. Dan itu justru pas dengan sejarah Majapahit**, karena 234 tahun itu isinya perang antar kerajaan (Kediri, Sunda, Bali, Blambangan, Demak) dan pemberontakan internal.

## 1. Arsitektur: DUA LAPIS, SATU KARAKTER

```
┌───────────────────────────────┐        ┌────────────────────────────────┐
│ LAPIS A — RPG PERSONAL        │        │ LAPIS B — PERANG (RTS)         │
│ eksplorasi, dialog, duel      │  ⇄     │ perang antar kerajaan,         │
│ 1 karakter, kamera dekat      │        │ 400–1200 prajurit, kamera jauh │
└───────────────────────────────┘        └────────────────────────────────┘
        ▲                                          ▲
        └──────── karakter & keris yang SAMA ──────┘
             (jenderalmu ikut bertarung di medan)
```

Kuncinya: **karaktermu adalah jenderal di mode perang**. Kamu tetap mengendalikan satu orang (bisa masuk ke tengah barisan, memimpin *charge*), tapi juga memberi perintah ke unit-unit. Inilah "Total War + RPG" yang kamu maksud, dan ini yang membuat dua lapis tidak terasa seperti dua game berbeda.

## 2. Pengendalian di Mode Perang

| Kontrol | Fungsi |
|---|---|
| Kamera | orbit + zoom (dekat → 3rd person, jauh → quasi-isometrik) |
| Klik/tap unit | pilih unit |
| Klik/tap tanah | gerak; klik musuh | serang |
| Drag | formasi seleksi beberapa unit |
| Tombol 1–6 | formasi cepat: **Garis, Baji, Tembok Tameng, Longgar, Sayap, Lingkaran** |
| Spasi | jeda taktis (*slow-mo 0.25×*) — bisa dimatikan |
| Q/E | perintah cepat: **Maju, Tahan, Tembak, Mundur, Kejar** |
| R | *rally* lewat jenderal (biaya Kewibawaan) |
| Tab | lihat moral & kelelahan semua unit |

Keyboard+mouse di desktop, **radial menu + tarik-garis** di HP. Unit dipilih dengan tap; perintah dengan tap-ganda.

## 3. Sistem unit (Total War-ish, disederhanakan)

Setiap unit = **1 blok 24 prajurit** (dirender `InstancedMesh`, 1 draw call per tipe).

| Unit | Biaya | Peran | Kuat lawan | Lemah lawan |
|---|---|---|---|---|
| **Prajurit Tombak** | murah | garis depan, tahan kavaleri | kavaleri, gajah | pemanah, infantri berat |
| **Pembawa Tameng** | sedang | tembok, tahan panah | pemanah, tombak | infantri berat, api |
| **Pemanah** | sedang | jarak, api moral | infantri ringan | kavaleri, hujan |
| **Infantri Berat (Bhayangkara)** | mahal | penyerang utama | hampir semua jarak dekat | gajah, kelelahan |
| **Kavaleri/Kuda** | mahal | *charge* & pengejaran | pemanah, unit yang lari | tombak, rawa |
| **Kereta Perang** | mahal | menerobos garis (historis: Nambi & Gajah Mada memakai kereta) | formasi rapat | medan berlumpur |
| **Gajah Perang** | sangat mahal | *shock*, menakuti | formasi rapat | panah api, rawa |
| **Bedil / Cetbang** (era akhir) | mahal | artileri, rusak moral | formasi rapat | hujan, jarak dekat |
| **Armada: Lancaran / Jung** | mahal | perang laut, angkut pasukan | kapal kecil | kapal besar, cuaca |

**Stat per unit (5 angka saja):** Serang, Pertahanan, Kecepatan, Moral, Kelelahan.

## 4. Empat pilar rasa "Total War" yang WAJIB ada

1. **MORAL** — unit tidak mati sampai habis; mereka **pecah dan lari** kalau moral 0.
   Faktor: kehilangan prajurit, diserang dari belakang/samping (-40%), jenderal mati (-60%), dikepung, kelelahan, panah api, gajah musuh di dekat.
   → Inilah yang membuat kemenangan terasa taktis, bukan sekadar angka HP.
2. **FLANKING & REAR CHARGE** — bonus damage dari samping (+25%) dan belakang (+50%); kavaleri *charge* dari belakang hampir selalu memecah unit.
3. **MEDAN** — sawah berlumpur lambat, sungai memperlambat & merusak formasi, tanjakan memberi +pertahanan, hutan menyembunyikan unit (ambush), **kanal Trowulan bisa dibendung/dibuka** untuk membanjiri lapangan — mekanik unik khas Majapahit.
4. **FOG OF WAR + PENGAWASAN** — kamu hanya melihat apa yang terlihat unit-mu; bukit & hutan menyembunyikan musuh. Pemanah di bukit terlihat dari jauh; pasukan di hutan tidak.

## 5. Struktur satu pertempuran (target 6–12 menit)

```
1. BRIEFING        30 dtk  — tujuan, kekuatan musuh (perkiraan), cuaca
2. DEPLOYMENT      60–90 dtk— taruh unit di zona biru; lihat medan
3. ENGAGEMENT      4–8 mnt  — fase utama; jenderal ikut bertarung
4. CRISIS          — titik balik: unit pecah, bala bantuan, atau jenderal lawan maju
5. ROUT & PURSUIT  — kejar atau lepaskan (mengejar = korban lebih banyak, tapi kelelahan)
6. AFTERMATH       — tawanan: **bebaskan / tebus / bunuh** → reputasi, Kewibawaan, cerita
```

**Kondisi menang:** moral pasukan lawan runtuh / jenderal lawan tumbang / titik kunci dikuasai (gapura, alun-alun, jembatan) / waktu habis.
**Kondisi kalah:** jenderalmu tumbang (kamu *down*, bukan mati — bisa di-evakuasi).

## 6. Pengepungan (khas kota bata Majapahit)

- Tembok bata merah + **gapura** sebagai titik rebut.
- Alat: tangga, **rambatan bambu**, pendobrak, panah api, dan **penggalian terowongan** (Majapahit sangat relevan: banyak kota dibangun dari bata, tembok bisa dirubuhkan).
- Mekanik unik: **bendungan kanal** — banjiri parit, atau keringkan parit untuk lewat.
- Pertahanan: minyak panas, panah dari atas, sortie mendadak.

## 7. Perang laut (Babak V & IX)

- Kapal sebagai unit; angin & arus memengaruhi kecepatan.
- **Boarding**: dua kapal menempel → pertarungan dek (ini menyambung ke Lapis A: kamu bertarung langsung sebagai karakter di dek).
- Jung besar = platform bergerak; bisa jadi arena duel jenderal.

## 8. LAPIS STRATEGI — "Peta Nusantara" (campaign-lite)

Bukan Total War penuh (tanpa bangun kota & pajak rumit). **Node-based, berbasis 1 musim per giliran.**

```
Faksi: Majapahit (Trowulan) · Kediri/Daha · Blambangan · Sunda/Pajajaran
       Bali/Bedahulu · Palembang · Malayu/Pagaruyung · Demak · Portugis (akhir) · Yuan (B.I)
```

**3 sumber daya saja:**
| Sumber | Fungsi | Habis kalau |
|---|---|---|
| **Beras** | memberi makan pasukan; kurang → moral turun | kelaparan, perang panjang |
| **Emas** | rekrut, upeti, sogok, tebus tawanan | perang terus-menerus |
| **Kewibawaan (Wahyu)** | legitimasi; buka aliansi & rekrut hero legendaris | kalah besar, membantai tawanan, mengkhianati sumpah |

**Aksi per giliran (maks 3):** gerakkan pasukan · rekrut unit · kirim utusan (aliansi/ultimatum/upeti) · bangun pos atau bendungan · istirahat (pulihkan moral) · *auto-resolve* pertempuran.

**Aturan penting:** peta strategi **mengikuti babak cerita**, bukan bebas. Kamu tidak bisa menaklukkan Demak pada 1350. Wilayah yang tersedia dibuka per babak — ini menjaga sejarah tetap utuh sekaligus memberi kebebasan taktis.

**Auto-resolve:** selalu tersedia (dengan perkiraan hasil), supaya pemain yang tidak suka RTS tetap bisa main.

## 9. Bagaimana kerajaan bereaksi (AI ringan tapi terasa hidup)

- Setiap faksi punya 2 sifat: **Agresif/Jaga** dan **Sopan/Brutal**.
- Majapahit yang lemah → faksi lain menuntut upeti lebih besar atau melepaskan diri (sesuai sejarah!).
- Kalau pemain membantai tawanan → Kewibawaan turun → faksi lain lebih berani.
- Aliansi dengan Portugis (Babak IX) memicu Demak menyerang — **persis seperti sejarah 1527**. Ini contoh terbaik: mekanik strategi menghasilkan peristiwa sejarah tanpa cutscene yang memaksa.

## 10. Batas teknis (penting untuk webview Android)

| Parameter | Mobile | Desktop |
|---|---|---|
| Prajurit maksimum di layar | 500 | 1.200 |
| Draw call target | < 90 | < 160 |
| Unit per sisi | 12 | 24 |
| Update AI per frame | tiap 3 frame (staggered) | tiap frame |
| Shadow | 1 directional, 512 | 1 directional, 1024 |

Model prajurit mode perang **jauh lebih murah** dari karakter RPG: 60–120 tri, animasi prosedural (bukan skeletal) — cukup untuk 500 instance 60 fps.

## 11. Urutan pembuatan yang aku sarankan

1. **Duel 1v1** (RPG) — sudah jadi fondasi rasa.
2. **Pertempuran 4 vs 4 unit** di lapangan datar — uji moral + flanking.
3. **Medan & formasi** — sawah, sungai, bukit.
4. **Jenderal ikut bertarung** — gabungkan lapis A dan B.
5. **Pengepungan sederhana** — 1 gapura, 1 tembok.
6. **Peta Nusantara** — baru setelah pertempuran enak dimainkan.

> **Peringatan scope (jujur):** RPG 9 babak + Total War-lite + peta strategi = skala studio kecil 3–5 orang selama 2–3 tahun. Untuk 1 orang, target realistis: **1 pertempuran + 1 area RPG yang enak**, lalu rilis demo.
