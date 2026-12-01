# 02 — DESAIN DUNIA (WORLD DESIGN)

## 1. Prinsip dunia

1. **Satu kota yang berubah, banyak wilayah yang hilang.** HUB-nya selalu Trowulan, tapi tampil beda di tiap era: 1293 (hutan & pondok), 1350-an (kota bata merah gemilang, kanal, pasar ramai), 1404 (kota terbakar sisa perang saudara), 1478 (gerbang jebol), 1527 (reruntuhan yang ditumbuhi semak).
2. **Bata merah adalah identitas.** Semua bangunan utama: bata merah + atap sirap + gapura *candi bentar* & *paduraksa*. Ini yang membuat dunia langsung dikenali sebagai Majapahit, bukan "kerajaan fantasi generik".
3. **Air di mana-mana.** Trowulan asli punya sistem kanal, kolam (Segaran), dan waduk. Air = navigasi, puzzle, dan suasana.
4. **Vertikalitas jangan berlebihan.** Dunia datar-sedikit berbukit (Jawa Timur), supaya traversal murah & cocok kamera pixel.

## 2. Peta besar (Nusantara dalam 4 "cincin")

```
        CINCIN 4 — DUNIA LUAR (epilog, 1511+)
        Malaka, pelabuhan Portugis, kapal jung besar

   CINCIN 3 — TANAH JAJAHAN
   Bali (Bedahulu) · Palembang · Temasek/Singapura · Pagaruyung · Sunda/Pajajaran

   CINCIN 2 — JAWA TIMUR (inti permainan)
   Trowulan · Hutan Tarik · Kediri/Daha · Blambangan · Tuban/Jepara (pelabuhan)

   CINCIN 1 — TROWULAN (HUB)
   Alun-alun · Keraton · Segaran · Pasar · Candi · Permukiman pengrajin
```

Setiap chapter hanya membuka 2–4 simpul. Ini menjaga beban produksi.

## 3. Region playable (ringkas)

### R1 — TROWULAN (HUB, 5 varian era)
Ikon: **Gapura Bajang Ratu**, **Candi Tikus** (pemandian), **Kolam Segaran**, pasar, bengkel empu, dinding bata kota.
Fungsi: dialog, toko, upgrade keris, arsip (codex), titik pemicu misi.
Tiga lapisan ruang: **publik** (pasar/alun-alun) → **administratif** (keraton) → **sakral** (candi & makam). Reputasi pemain membuka lapisan.
Level design: alun-alun sebagai "ruang baca" — pemain selalu bisa melihat keraton di kejauhan sebagai jangkar orientasi.

### R2 — HUTAN TARIK & DELTA BRANTAS (Babak I, 1292–93)
Hutan bakau/rawa, ilalang tinggi, sungai berlumpur, pondok kayu. Musuh: pasukan Kediri yang berpatroli. Gameplay: **sembunyi-sembunyi** (stealth ringan, semak menutupi), buka lahan (mekanik "babat alas": pemain menebang & membuka pos).
Cuaca: hujan tropis deras → penglihatan pendek, suara memantul.

### R3 — KEDIRI / DAHA (Babak I & VIII, 1293 & 1478)
Kota tua di tepi Sungai Brantas, benteng tanah + bata, alun-alun dengan beringin. Musuh: pasukan Jayakatwang (1293) / pasukan Girindrawardhana (1478 — sisi sebaliknya).
Desain: **pengepungan dua arah** — sungai & darat.

### R4 — BEDAHULU, BALI (Babak III, 1343)
Tebing, pura batu andesit, hutan bambu, jurang. Musuh: pasukan Kebo Iwa & Pasung Grigis. Gameplay: **perang tanjakan** + duel jembatan bambu.
Catatan: desain visual Bali harus **berbeda** dari Jawa Timur (batu vulkanik kelabu, bukan bata merah) supaya terasa ekspedisi.

### R5 — LAPANGAN BUBAT & PAJAJARAN (Babak IV, 1357)
Lapangan utara Trowulan + jalan masuk dari Sunda. Palet lebih dingin, hujan, bendera Sunda. Ini babak **tanpa kemenangan** — desain level menutup semua pintu keluar (secara naratif), fokus pada pertarungan yang harus kau hentikan, bukan menangkan.

### R6 — PALEMBANG & SELAT (Babak V, 1377)
Sungai Musi, rumah panggung, rawa nipah, kapal jung di lepas pantai. Gameplay: **pertempuran di dek kapal** (platform bergerak) + boarding. Perkenalan "musuh yang bukan penjajah": pemberontakan daerah yang merasa ditinggalkan pusat.

### R7 — BLAMBANGAN (Babak VI, 1404–06)
Hutan keras, kawah, benteng Bhre Wirabhumi. Perang saudara: kedua pihak berebana Majapahit — desain kostum **hanya dibedakan warna panji** (abu vs merah), supaya pemain merasakan absurditas perang saudara.

### R8 — PESISIR TUBAN–JEPARA & DEMAK (Babak VII & IX)
Pelabuhan multikultur: pedagang Gujarat, Cina, Arab; masjid kayu beratap tumpang; bandar dengan galangan kapal. Palet: kayu, kapur, bir laut. Ini gerbang "dunia baru" — sengaja terasa **lebih hidup dan bersih** daripada keraton yang mulai lapuk.

### R9 — TEMASEK/SINGAPURA & PAGARUYUNG (opsional, side chapter 1398/1409)
Untuk konten sisi: ekspedisi jauh, menunjukkan Majapahit masih bisa menyerang saat sudah mulai keropos. Cocok jadi DLC/konten tambahan, bukan jalur utama.

## 4. Sistem dunia

| Sistem | Spesifikasi |
|---|---|
| Siklus waktu | 1 hari = 12 menit nyata. Siang/senja/malam mengubah pencahayaan & NPC yang hadir. Beberapa misi hanya malam. |
| Cuaca | hujan, gerimis, panas terik, kabut pagi. Berpengaruh ke penglihatan & suara, bukan damage. |
| Keramaian | NPC berjalan pada jalur (pasar, kanal, tanggul). Maksimal 24 NPC aktif; sisanya *culled*. |
| Navigasi | grid 1×1 unit, A* untuk NPC; pemain bebas. Jembatan & gapura = chokepoint sengaja. |
| Kepadatan prop | 1 mesh gabungan per 20×20 unit area (batching), LOD 2 tingkat. |
| Interaksi | semua objek interaktif punya `Interactable` + ikon kontekstual (bukan crosshair kecil). |

## 5. Bentuk dunia (layout Trowulan untuk vertical slice)

```
                      [Candi Tikus — pemandian]
                                |
   [Bengkel Empu] --- [Alun-alun Utara / Bubat] --- [Gapura Bajang Ratu]
        |                    |                            |
   [Permukiman] -------- [KERATON] -------- [Pasar & Pelabuhan Kanal]
        |                    |                            |
   [Makam Sakral] ------ [Kolam Segaran] ----------- [Gerbang Kota Timur]
```
- Panjang total area ±180 × 140 unit.
- 3 jalur masuk/keluar (utara, timur, kanal) → pemain punya pilihan rute.
- Titik pandang (vista) di 4 tempat yang sengaja memperlihatkan menara keraton.

## 6. Bahasa visual per era (cheat sheet palet)

| Era | Palet dominan | Mood |
|---|---|---|
| 1293 Berdiri | hijau rawa, coklat kayu, abu asap | harapan, kotor, hidup |
| 1350 Puncak | bata merah terang, emas, hijau sawah, biru langit | agung, ramai, megah |
| 1404 Paregreg | arang, abu, merah gelap, langit kelabu | kacau, dingin, sedih |
| 1478 Sirna | merah bata gelap, jingga api, hitam malam | panik, tragis |
| 1527 Extinction | hijau lumut, abu batu, kabut pagi | sunyi, tenang, elegi |

## 7. Codex dunia (konten pengetahuan)
Setiap region punya 5–8 entri codex yang terbuka saat pemain menemukan **prasasti** atau bercakap dengan NPC: sistem kanal, pajak, armada laut, perdagangan rempah, aturan keraton, Kidung, hingga catatan Tomé Pires tentang Jawa. Ini yang membuat game ini juga "belajar sejarah tanpa ceramah".
