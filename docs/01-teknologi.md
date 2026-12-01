# 01 — TEKNOLOGI & PIPELINE

## 1. Pilihan stack (rekomendasi kuat)

**Web-first: Vite + TypeScript + Three.js**, dibungkus jadi app Android dan desktop.

```
       ┌──────────────────────────────┐
       │  src/ (TS + Three.js)        │
       │  UI: HTML/CSS overlay        │
       └───────────┬──────────────────┘
                   │ build → dist/ (static, ~2–4 MB gzip)
      ┌────────────┼─────────────────────────┐
      ▼            ▼                         ▼
  XAMPP/Apache   Capacitor                 Tauri
  (localhost)    (Android APK, WebView)    (Windows .exe, Linux)
```

| Kebutuhan | Pilihan | Catatan |
|---|---|---|
| Render 3D | **Three.js** (r170+) | ringan, jalan di WebGL Android modern |
| Build | **Vite 5** + TypeScript | HMR cepat, output static → langsung masuk `htdocs` |
| Animasi | skeletal (glTF) + **AnimationMixer**, plus procedural (bob, lean) | jangan pakai physics ragdoll |
| Fisika | **kapsul + raycast manual** (cukup!), opsional Rapier WASM | hindari physics engine berat di HP |
| Audio | **Howler.js** | sprite audio, hemat memori |
| State | `zustand` (vanilla store) | ringan, tanpa React |
| UI | HTML/CSS overlay (bukan canvas) | tajam di semua DPI, aksesibilitas gampang |
| Simpan | `localStorage` + ekspor JSON | sinkron mudah di Capacitor |
| Android | **Capacitor 6** | `npx cap add android`; WebView Chromium bawaan |
| Desktop | **Tauri 2** (kecil ~10 MB) atau Electron (lebih gampang) | Tauri butuh Rust; kalau malas, Electron fine |

### Kenapa bukan Godot 4?
Godot memang lebih nyaman untuk game 3D (animasi, terrain, particle built-in) dan bisa export Android/Windows/Web satu proyek. **Tapi**: export web-nya ~30–40 MB dan WebView Android butuh setup tambahan; sedangkan kamu sudah punya XAMPP (artinya alur kerja "web dulu" paling mulus). Kalau nanti kamu mulai kewalahan dengan animasi & tooling, migrasi ke Godot masih realistis karena **desain (docs ini) tidak terikat engine**. Itu sebabnya semua dokumen ditulis engine-agnostic.

## 2. Pipeline "3D Pixel" — ini bagian paling penting

3D pixel ≠ Minecraft. Resepnya:

### a) Render ke kanvas kecil, upscale nearest
```ts
const W = 480, H = 270;                       // target internal
renderer.setPixelRatio(1);                    // WAJIB 1
const rt = new THREE.WebGLRenderTarget(W, H, {
  minFilter: THREE.NearestFilter,
  magFilter: THREE.NearestFilter,
  format: THREE.RGBAFormat,
});
// kamera & postprocess menggambar ke rt, lalu quad fullscreen ke layar
```
- Naikkan resolusi internal bertahap: **360×202 (low) → 480×270 (default) → 640×360 (high)**. Setting di menu grafis.
- `renderer.setSize` selalu pakai skala integer biar tidak blur.

### b) Tekstur & material
- Tekstur **16×16 atau 32×32 px**, `NearestFilter`, **tanpa mipmap** untuk karakter; mipmap boleh untuk tanah besar.
- Semua material: `MeshLambertMaterial` atau custom `toon` 3-step — **hindari PBR** (mewah tapi mem-bunuh "pixel" look).
- Normal di-flatten (`geometry.computeVertexNormals()` lalu matikan smooth) → permukaan terasa keras, khas voxel.
- **Palet terbatas**: 48 warna. Palet Majapahit: bata merah `#9C3B28`, terakota `#C1663F`, teak/coklat `#5A3A22`, emas `#D9A227`, hijau lumut `#4A6B3A`, langit senja `#E9A05A`, malam `#1B2233`.

### c) Model & budget
| Objek | Tri | Tekstur |
|---|---|---|
| Karakter pemain | 500–900 | 32×32 atlas |
| NPC umum | 250–400 | 16×16 |
| Musuh | 300–700 | 16×16/32×32 |
| Bangunan utama (candi, gapura) | 1.200–2.500 | 32×32/64×64 |
| Props (kendil, tempayan, pohon) | 30–150 | 16×16 |

Target performa: **60 fps di HP mid-range**, 30 fps minimum di HP low-end; draw call < 120 (gabungkan propaset jadi 1 mesh per area).

### d) 4 trik "cheat" yang bikin murah tapi cantik
1. **Vertex snapping**: geser vertex ke grid 0.05 unit → siluet terlihat "pixel" walau 3D.
2. **Billboard foliage**: pohon/ilalang dari 2–3 quad cross dengan tekstur pixel + alpha test.
3. **Water**: 1 plane dengan scroll tekstur 16×16 + pembelahan garis (kanal Trowulan wajib ada).
4. **Bayangan**: 1 directional light, `shadowMap 512`, hanya untuk objek penting (`castShadow` selektif). Jangan pakai soft shadow.

### e) Kamera
- **Default**: orbit 3rd-person, pitch 30–40°, jarak 6–8 unit, FOV 45°, sedikit *shoulder offset*.
- **War Mode**: kamera naik ke 55–65° (quasi-isometrik) + zoom out 18 unit.
- Sertakan opsi **toggle kamera isometrik penuh** untuk pemain yang ingin nuansa RPG klasik.

## 3. Kontrol 3 platform (satu skema input)

| Aksi | Keyboard/Mouse | Touch | Gamepad |
|---|---|---|---|
| Gerak | WASD | virtual stick kiri | LS |
| Kamera | mouse | drag kanan | RS |
| Serang ringan | LMB | tombol A | X/□ |
| Serang berat | RMB / Shift | tombol B (tahan) | Y/△ |
| Dodge/roll | Space | swipe | B/○ |
| Interaksi | E | tombol kontekstual | A/× |
| War Mode command | 1–4 | radial menu | D-pad |
| Keris/Skill | Q / 1-4 | skill wheel | LB/RB |

Aturan: **semua input lewat satu `InputManager`** → `{moveX, moveY, lookX, lookY, buttons}`. Jangan pernah baca `event.key` langsung di gameplay.

## 4. Struktur folder target (fase 1)

```
src/
├─ main.ts                 # bootstrap
├─ core/
│  ├─ Game.ts              # loop, state machine (Boot/Play/Pause)
│  ├─ Input.ts
│  ├─ Renderer.ts          # low-res RT + upscale
│  ├─ Assets.ts            # loader glTF/tekstur + cache
│  └─ Save.ts
├─ world/
│  ├─ Trowulan.ts          # definisi scene hub
│  ├─ Level.ts             # loader layout JSON
│  └─ Nav.ts               # grid A* sederhana untuk NPC
├─ entities/
│  ├─ Player.ts
│  ├─ Enemy.ts
│  ├─ Npc.ts
│  └─ Combat.ts            # hitbox, i-frame, damage
├─ systems/
│  ├─ KerisSystem.ts       # warisan & skill tree
│  ├─ WarMode.ts           # unit, formasi, perintah
│  └─ Dialogue.ts          # grafik cerita + reputasi
├─ ui/                     # overlay HTML/CSS (hud, dialog, menu)
└─ data/                   # JSON: chapters, dialogue, enemies, items
```

## 5. Build & deploy

**Web / XAMPP**
```bash
npm install
npm run build          # hasil di dist/
# copy isi dist/ ke C:\xampp\htdocs\project_game\majapahit-war-extinction\
# atau arahkan saat dev: npm run dev → http://localhost:5173
```
> Kalau pakai `npm run dev` + XAMPP bersamaan, taruh `dist/` di htdocs dan set `base: './'` di `vite.config.ts` supaya path relatif aman di subfolder.

**Android (Capacitor)**
```bash
npm i @capacitor/core @capacitor/cli @capacitor/android
npx cap init "Majapahit War" com.majapahit.war --web-dir=dist
npm run build && npx cap add android && npx cap sync
npx cap open android     # build APK di Android Studio
```
Checklist Android: orientasi landscape, `hardwareAccelerated`, audio butuh interaksi user dulu, ukuran APK target < 30 MB, uji di RAM 3 GB.

**Desktop (Tauri)**
```bash
npm i -D @tauri-apps/cli && npx tauri init   # frontendDist = ../dist
npx tauri build
```

## 6. Risiko teknis & mitigasi
| Risiko | Mitigasi |
|---|---|
| Perf WebView Android jelek | internal res 360p, batasi draw call, particle max 200, tes di HP asli sejak fase 1 |
| Animasi karakter bikin lama | mulai dari 1 set gerak dasar (idle/walk/run/attack/hit/death) & 1 musuh; beli/pakai sumber CC0 lalu di-retro-fit |
| Aset 3D pixel mahal | pakai **MagicaVoxel** (gratis) untuk prop, Blender untuk karakter, atau generasi mandiri via skrip |
| Skala cerita terlalu besar | vertical slice Babak I dulu, jangan sentuh chapter lain sebelum enak dimainkan |
