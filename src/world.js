// src/world.js — arena 2.5D: Hutan Tarik (rawa) & Gerbang Kediri (pengepungan)
import * as THREE from 'three';
import { groundTile, sandTile, paddyTile, brickTile, lawnTile, treeSprite, grassSprite, flameSprite, shadowSprite, palmSprite, bambooSprite } from './pixeltex.js';

function pixTex(canvas, repeat = 1) {
  const t = new THREE.CanvasTexture(canvas);
  t.magFilter = THREE.NearestFilter;
  t.minFilter = THREE.NearestFilter;
  t.generateMipmaps = false;
  t.colorSpace = THREE.SRGBColorSpace;
  if (repeat !== 1) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeat, repeat);
  }
  return t;
}


/** tekstur cahaya lembut (radial gradient) untuk halo obor & partikel */
function glowTexture(inner = 'rgba(255,200,120,0.95)', outer = 'rgba(255,140,50,0)') {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const x = c.getContext('2d');
  const gr = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, inner);
  gr.addColorStop(0.45, 'rgba(255,170,80,0.35)');
  gr.addColorStop(1, outer);
  x.fillStyle = gr;
  x.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

/** billboard piksel yang selalu menghadap kamera */
function billboard(tex, w, h, opacity = 1) {
  return new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.35, depthWrite: true, toneMapped: false, opacity })
  );
}

const flat = (color, opts = {}) => new THREE.MeshLambertMaterial({ color, flatShading: true, ...opts });

export const ARENA_KINDS = ['hutan', 'gerbang', 'pantai', 'alun', 'sawah', 'pejarakan', 'istana', 'sadeng', 'bubat', 'paregreg', 'sirna', 'hujan'];

/**
 * CAHAYA & LANGIT per arena. Sebelumnya semua arena memakai cahaya yang sama (siang cerah);
 * sekarang tiap arena punya jam dan cuacanya sendiri: senja jingga di Gerbang Kediri, bulan
 * merah di atas istana yang terbakar, matahari tertutup asap di Trowulan 1478.
 * sky: [zenith, horizon]; sunDisc: piringan matahari/bulan (null = tertutup awan) atau {color,x,y,z,size}.
 */
const LIGHT = {
  hutan:     { hemiSky: 0xa8c4a0, hemiGround: 0x3a3320, hemiI: 1.15, sunColor: 0xffe6b8, sunI: 1.95, rimColor: 0x6a8fa3, rimI: 0.75, sunPos: [-9, 14, 8],  sky: ['#5f90b0', '#dccba6'], sunDisc: { color: 0xfff0c8, x: -40, y: 28, z: -56, size: 15 } },
  gerbang:   { hemiSky: 0xd9a878, hemiGround: 0x3a2416, hemiI: 1.10, sunColor: 0xffb070, sunI: 2.10, rimColor: 0x7a5a6a, rimI: 0.60, sunPos: [-14, 8, 6],  sky: ['#7a3a4a', '#f0a868'], sunDisc: { color: 0xffd9a0, x: -50, y: 10, z: -60, size: 22 } },
  pantai:    { hemiSky: 0x9aa0c8, hemiGround: 0x2e2a3a, hemiI: 1.10, sunColor: 0xc8b8e0, sunI: 1.50, rimColor: 0x5a7aa8, rimI: 0.90, sunPos: [10, 10, -6],  sky: ['#3f4a86', '#d08a8a'], sunDisc: { color: 0xffe0c0, x: 48, y: 8, z: -58, size: 18 } },
  alun:      { hemiSky: 0xd8c8a8, hemiGround: 0x3a2e20, hemiI: 1.20, sunColor: 0xffe0b0, sunI: 2.00, rimColor: 0x6a8fa3, rimI: 0.70, sunPos: [-9, 16, 8],  sky: ['#78a8c0', '#e8d8b0'], sunDisc: { color: 0xfff4d0, x: -30, y: 34, z: -55, size: 14 } },
  sawah:     { hemiSky: 0xb8c8a0, hemiGround: 0x3a3a20, hemiI: 1.20, sunColor: 0xfff0c0, sunI: 2.00, rimColor: 0x6a8fa3, rimI: 0.70, sunPos: [8, 14, 10],  sky: ['#6a98b8', '#e8e0b8'], sunDisc: { color: 0xffffe0, x: 36, y: 30, z: -56, size: 13 } },
  pejarakan: { hemiSky: 0xd8c0a0, hemiGround: 0x3a2a1a, hemiI: 1.15, sunColor: 0xffd8a0, sunI: 2.05, rimColor: 0x7a6a8a, rimI: 0.65, sunPos: [12, 15, 4],  sky: ['#88a8c0', '#e8d0a8'], sunDisc: { color: 0xfff8e0, x: 44, y: 30, z: -54, size: 13 } },
  istana:    { hemiSky: 0xc08868, hemiGround: 0x2a1410, hemiI: 1.05, sunColor: 0xff9a60, sunI: 1.90, rimColor: 0x8a4a3a, rimI: 0.70, sunPos: [-6, 12, -4], sky: ['#1e1424', '#a04a30'], sunDisc: { color: 0xe8c8a0, x: 30, y: 32, z: -58, size: 10 } },
  sadeng:    { hemiSky: 0xc0ccc0, hemiGround: 0x3a3a30, hemiI: 1.15, sunColor: 0xf0f0e0, sunI: 1.70, rimColor: 0x6a8fa3, rimI: 0.80, sunPos: [-10, 14, 8], sky: ['#7a98a8', '#dcdccc'], sunDisc: null },
  bubat:     { hemiSky: 0xe0d4b8, hemiGround: 0x4a3a28, hemiI: 1.25, sunColor: 0xfff0d0, sunI: 2.20, rimColor: 0x6a8fa3, rimI: 0.65, sunPos: [4, 18, 6],  sky: ['#68a0c8', '#f0e8d0'], sunDisc: { color: 0xffffff, x: 10, y: 44, z: -50, size: 12 } },
  paregreg:  { hemiSky: 0xa0a8b8, hemiGround: 0x2a2a30, hemiI: 1.10, sunColor: 0xd0d8e0, sunI: 1.45, rimColor: 0x506a8a, rimI: 0.85, sunPos: [-8, 14, 6],  sky: ['#3e4a5e', '#8a94a0'], sunDisc: null },
  sirna:     { hemiSky: 0xc89060, hemiGround: 0x20100c, hemiI: 1.00, sunColor: 0xff8a50, sunI: 1.60, rimColor: 0x6a3a2a, rimI: 0.80, sunPos: [8, 7, -6],   sky: ['#3a1a14', '#d08a40'], sunDisc: { color: 0xffb070, x: 36, y: 9, z: -58, size: 20 } },
  hujan:     { hemiSky: 0x8090a8, hemiGround: 0x20242c, hemiI: 1.00, sunColor: 0xa8b8d0, sunI: 0.90, rimColor: 0x506080, rimI: 0.90, sunPos: [-6, 14, 8],  sky: ['#2a3444', '#6a7a8a'], sunDisc: null },
};

/** tekstur air 16×16: dasar terang (diwarnai material) + garis gelombang; digeser tiap frame */
function waterTile() {
  const c = document.createElement('canvas');
  c.width = c.height = 16;
  const g = c.getContext('2d');
  g.fillStyle = '#b4c4cc'; g.fillRect(0, 0, 16, 16);
  g.fillStyle = '#ffffff';
  for (let y = 1; y < 16; y += 4) g.fillRect((y * 3) % 16, y, 6, 1);
  g.fillStyle = '#8ea4b0';
  for (let y = 3; y < 16; y += 4) g.fillRect((y * 5 + 4) % 16, y, 4, 1);
  return c;
}

const WEATHER = {
  istana: 'ember', sirna: 'ember', bubat: 'ash', paregreg: 'ash',
  hutan: 'leaf', sadeng: 'leaf', sawah: 'leaf',
  pantai: 'dust', pejarakan: 'dust', gerbang: 'dust', alun: 'dust',
};
const WEATHER_COLOR = { ember: 0xff8a30, ash: 0xc8b8a0, leaf: 0x8aa84a, dust: 0xd8c8a0 };

/**
 * Bangun arena. Setiap arena punya: group (dibuang saat ganti arena),
 * fungsi clamp(pos) untuk batas, tighten() untuk menyempit, extinguish() untuk memadamkan obor.
 */
export function buildArena(scene, camera = null, kind = 'hutan') {
  const g = new THREE.Group();
  scene.add(g);

  // ---------------- cahaya (masuk ke group agar ikut terbuang) ----------------
  // warna & arah cahaya mengikuti jam/cuaca arena (LIGHT), bukan satu siang cerah untuk semua
  const LP = LIGHT[kind] || LIGHT.hutan;
  const hemi = new THREE.HemisphereLight(LP.hemiSky, LP.hemiGround, LP.hemiI);
  g.add(hemi);

  const sun = new THREE.DirectionalLight(LP.sunColor, LP.sunI);
  sun.position.set(LP.sunPos[0], LP.sunPos[1], LP.sunPos[2]);
  sun.castShadow = true;
  sun.shadow.mapSize.set(512, 512);
  sun.shadow.camera.left = -22;
  sun.shadow.camera.right = 22;
  sun.shadow.camera.top = 22;
  sun.shadow.camera.bottom = -22;
  sun.shadow.camera.far = 60;
  sun.shadow.bias = -0.002;
  g.add(sun);

  const rim = new THREE.DirectionalLight(LP.rimColor, LP.rimI);
  rim.position.set(8, 6, -10);
  g.add(rim);

  const state = {
    kind,
    radius: kind === 'hutan' ? 15.5 : 13.0,   // hutan: lingkaran · lainnya: kotak
    bounds: kind === 'gerbang'
      ? { xMin: -5.3, xMax: 5.3, zMin: -9.2, zMax: 11.4 }
      : kind === 'sawah'
        ? { xMin: -7.2, xMax: 7.2, zMin: -9.6, zMax: 10.8 }
        : kind === 'pejarakan'
          ? { xMin: -8.6, xMax: 8.6, zMin: -9.6, zMax: 10.4 }
          : kind === 'istana'
            ? { xMin: -8.2, xMax: 8.2, zMin: -7.4, zMax: 10.2 }
            : kind === 'sadeng'
              ? { xMin: -8.8, xMax: 8.8, zMin: -9.4, zMax: 10.4 }
              : kind === 'bubat'
                ? { xMin: -9.6, xMax: 9.6, zMin: -9.8, zMax: 10.6 }
                : kind === 'paregreg'
                  ? { xMin: -9.8, xMax: 9.8, zMin: -10.0, zMax: 10.8 }
                  : kind === 'sirna'
                    ? { xMin: -9.6, xMax: 9.6, zMin: -9.8, zMax: 10.6 }
                    : kind === 'hujan'
                      ? { xMin: -8.8, xMax: 8.8, zMin: -9.4, zMax: 10.2 }
          : { xMin: -8.4, xMax: 8.4, zMin: -10.4, zMax: 10.6 },
    torches: [],
    billboards: [],
    ring: null,
    outCount: 0,
    fogNear: 24,
    fogFar: 62,
  };

  const rnd = mulberry(kind === 'hutan' ? 1337 : 4242);
  const allBB = [];
  const flameTex = [pixTex(flameSprite(0)), pixTex(flameSprite(1)), pixTex(flameSprite(2))];

  // ================= TANAH =================
  const groundTex = kind === 'sawah'
    ? pixTex(paddyTile(5), 11)
    : pixTex(groundTile(kind === 'hutan' ? 7 : 21), 26);
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(90, 90, 1, 1),
    new THREE.MeshLambertMaterial({ map: groundTex })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  g.add(ground);

  if (kind === 'hutan') buildHutan({ g, rnd, allBB, flameTex, state, camera });
  else if (kind === 'pantai') buildPantai({ g, rnd, allBB, flameTex, state, camera });
  else if (kind === 'alun') buildAlun({ g, rnd, allBB, flameTex, state, camera });
  else if (kind === 'sawah') buildSawah({ g, rnd, allBB, flameTex, state, camera });
  else if (kind === 'pejarakan') buildPejarakan({ g, rnd, allBB, flameTex, state, camera });
  else if (kind === 'istana') buildIstana({ g, rnd, allBB, flameTex, state, camera });
  else if (kind === 'sadeng') buildSadeng({ g, rnd, allBB, flameTex, state, camera });
  else if (kind === 'bubat') buildBubat({ g, rnd, allBB, flameTex, state, camera });
  else if (kind === 'paregreg') buildParegreg({ g, rnd, allBB, flameTex, state, camera });
  else if (kind === 'sirna') buildSirna({ g, rnd, allBB, flameTex, state, camera });
  else if (kind === 'hujan') buildHujan({ g, rnd, allBB, flameTex, state, camera });
  else buildGerbang({ g, rnd, allBB, flameTex, style2: 0xb04a30, state, camera });

  if (kind === 'hujan') ground.material.color.setHex(0x4e4a3a);

  // intensitas dasar untuk padam/nyala obor & kilat (sebelumnya angka tetap 1.15/1.95/0.75)
  state.baseHemi = LP.hemiI; state.baseSun = LP.sunI; state.baseRim = LP.rimI;

  // ================= LANGIT: kubah gradien + piringan matahari/bulan =================
  // Latar sebelumnya warna polos. Kubah ini memberi cakrawala; fog=false supaya tidak tertelan kabut.
  {
    const R = 78;
    const geo = new THREE.SphereGeometry(R, 24, 12);
    const cTop = new THREE.Color(LP.sky[0]), cHor = new THREE.Color(LP.sky[1]);
    const cBot = cHor.clone().multiplyScalar(0.5);
    const pos = geo.attributes.position;
    const col = new Float32Array(pos.count * 3);
    const tmp = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i) / R;
      if (y >= 0) tmp.copy(cHor).lerp(cTop, Math.pow(Math.min(1, y * 1.7), 0.75));
      else tmp.copy(cHor).lerp(cBot, Math.min(1, -y * 3));
      col[i * 3] = tmp.r; col[i * 3 + 1] = tmp.g; col[i * 3 + 2] = tmp.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const sky = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({
      vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false, toneMapped: false,
    }));
    sky.renderOrder = -10;
    g.add(sky);
    state.sky = sky;
    if (LP.sunDisc) {
      const disc = new THREE.Sprite(new THREE.SpriteMaterial({
        map: glowTexture('rgba(255,255,255,1)', 'rgba(255,255,255,0)'), color: LP.sunDisc.color,
        transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false,
      }));
      disc.position.set(LP.sunDisc.x, LP.sunDisc.y, LP.sunDisc.z);
      disc.scale.set(LP.sunDisc.size, LP.sunDisc.size, 1);
      g.add(disc);
    }
  }


  // ================= AIR beranimasi: tekstur gelombang digeser, permukaan naik-turun pelan =================
  if (state.water) {
    if (!state.water.material.map) {
      state.water.material.map = pixTex(waterTile(), 26);
      state.water.material.needsUpdate = true;
    }
    state.waterY = state.water.position.y;
  }

  // ================= CUACA per arena =================
  // bara naik (istana/sirna), abu jatuh pelan (bubat/paregreg), daun (hutan/sadeng/sawah), debu (panas & kering)
  const wk = WEATHER[kind];
  if (wk) {
    const N = wk === 'leaf' ? 70 : 160;
    const bg = new THREE.BufferGeometry();
    const pa = new Float32Array(N * 3);
    const seeds = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      pa[i * 3] = (rnd() - 0.5) * 34;
      pa[i * 3 + 1] = rnd() * 9;
      pa[i * 3 + 2] = (rnd() - 0.5) * 30 - 2;
      seeds[i] = rnd() * 100;
    }
    bg.setAttribute('position', new THREE.BufferAttribute(pa, 3));
    const mat = new THREE.PointsMaterial({
      map: glowTexture('rgba(255,255,255,0.95)', 'rgba(255,255,255,0)'),
      color: WEATHER_COLOR[wk], size: wk === 'leaf' ? 0.26 : 0.13, transparent: true,
      opacity: wk === 'ember' ? 0.95 : 0.55, depthWrite: false,
      blending: wk === 'ember' ? THREE.AdditiveBlending : THREE.NormalBlending, sizeAttenuation: true, toneMapped: false,
    });
    const pts = new THREE.Points(bg, mat);
    pts.frustumCulled = false;
    g.add(pts);
    state.weather = { kind: wk, mesh: pts, seeds, base: pa.slice(0), n: N };
  }

  // ================= ASAP: kolom gelap di belakang arena yang terbakar =================
  if (kind === 'sirna' || kind === 'istana') {
    const st = glowTexture('rgba(40,30,26,0.6)', 'rgba(40,30,26,0)');
    const cols = [];
    for (let i = 0; i < 7; i++) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: st, transparent: true, opacity: 0.5, depthWrite: false, toneMapped: false }));
      sp.position.set(-18 + rnd() * 36, 6 + rnd() * 4, -20 - rnd() * 10);
      sp.scale.set(6 + rnd() * 4, 10 + rnd() * 6, 1);
      g.add(sp);
      cols.push({ sp, seed: rnd() * 8, x: sp.position.x });
    }
    state.smoke = cols;
  }

  // ================= PAS CINEMATIC: halo obor & debu =================
  // 1) halo: setiap obor mendapat satu bidang additive, jadi cahayanya terlihat
  //    sebagai cahaya, bukan hanya nyala kecil di ujung tiang.
  if (state.torches.length) {
    const gt = glowTexture();
    state.torches.forEach((tr) => {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({
        map: gt, color: 0xffb066, transparent: true, opacity: 0.55,
        blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
      }));
      sp.scale.set(3.6, 3.6, 1);
      sp.position.copy(tr.pos);
      g.add(sp);
      tr.glow = sp;
    });
  }

  // 2) debu / abu / spora: partikel kecil yang melayang pelan, warna per arena
  const MOTE = {
    hutan: 0x9fb47a, gerbang: 0xd0a27a, pantai: 0xc0b4c8, alun: 0xd8c59a,
    sawah: 0xcfe0a8, pejarakan: 0xd8b08a, istana: 0xffb27a, sadeng: 0xd6e0cc,
    bubat: 0xe8dcc0, paregreg: 0xbcc6d2, sirna: 0xe0c69a, hujan: 0xa8bcc9,
  };
  {
    const N = 150;
    const bg = new THREE.BufferGeometry();
    const pa = new Float32Array(N * 3);
    const seeds = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      pa[i * 3] = (rnd() - 0.5) * 30;
      pa[i * 3 + 1] = 0.3 + rnd() * 7.5;
      pa[i * 3 + 2] = (rnd() - 0.5) * 26 - 2;
      seeds[i] = rnd() * Math.PI * 2;
    }
    bg.setAttribute('position', new THREE.BufferAttribute(pa, 3));
    const mt = new THREE.PointsMaterial({
      map: glowTexture('rgba(255,255,255,0.9)', 'rgba(255,255,255,0)'),
      color: MOTE[kind] || 0xd8c8a8, size: 0.16, transparent: true, opacity: 0.5,
      depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true, toneMapped: false,
    });
    const motes = new THREE.Points(bg, mt);
    motes.frustumCulled = false;
    g.add(motes);
    state.motes = { mesh: motes, seeds, base: pa.slice(0) };
  }

  // sistem kilat (arena hujan) memakai lampu global arena
  if (state.kilat) { state.kilat.hemi = hemi; state.kilat.rim = rim; }


  // ================= LAPIS PARALLAX: siluet jauh =================
  // Satu lapis besar & gelap di belakang arena yang bergeser berlawanan arah
  // dengan kamera. Efeknya: dunia terasa punya kedalaman, bukan latar datar.
  if (scene.fog && scene.fog.far > 34) {
    const pg = new THREE.Group();
    const far = 34;
    const cols = {
      hutan: 0x1e2a22, gerbang: 0x2a1c19, pantai: 0x2b2431, alun: 0x2a2019,
      sawah: 0x39442f, pejarakan: 0x2a2118, istana: 0x241a1c, sadeng: 0x5c6760,
      bubat: 0x8b8272, paregreg: 0x6b727c, sirna: 0x7d6c50, hujan: 0x2b333c,
    };
    const col = cols[kind] || 0x2a241c;
    // 1) band siluet: blok-blok tinggi dengan puncak tidak rata
    for (let i = 0; i < 14; i++) {
      const w = 3.2 + rnd() * 4.4;
      const h = 5 + rnd() * 9;
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 1.6),
        new THREE.MeshBasicMaterial({ color: col }));
      m.position.set(-26 + i * 4 + rnd() * 2, h / 2 - 0.4, -far - rnd() * 5);
      pg.add(m);
    }
    // 2) siluet pohon besar di kiri-kanan (khusus arena berhutan)
    if (['hutan', 'sadeng', 'sirna', 'hujan', 'sawah'].includes(kind)) {
      for (let i = 0; i < 6; i++) {
        const h = 9 + rnd() * 5;
        const t = billboard(pixTex(treeSprite(i % 3)), h * 0.7, h);
        t.material = t.material.clone();
        t.material.color.setHex(col);
        t.position.set(-24 + i * 9.5, h / 2 - 0.6, -far - 4 - rnd() * 4);
        pg.add(t);
      }
    }
    g.add(pg);
    state.parallax = pg;
  }

  // ================= KABUT =================
  if (kind === 'hutan') {
    scene.fog = new THREE.Fog(0x2a3327, 24, 62);
    scene.background = new THREE.Color(0x1d241e);
  } else if (kind === 'pantai') {
    scene.fog = new THREE.Fog(0x3a3038, 26, 70);
    scene.background = new THREE.Color(0x2b2430);
  } else if (kind === 'sawah') {
    scene.fog = new THREE.Fog(0x54614f, 20, 62);
    scene.background = new THREE.Color(0x3d4a3c);
  } else if (kind === 'pejarakan') {
    // fajar kelabu di atas benteng darurat: tanah, asap, dan bambu
    scene.fog = new THREE.Fog(0x2b2419, 15, 44);
    scene.background = new THREE.Color(0x181410);
  } else if (kind === 'istana') {
    // malam di istana: asap bercampur cahaya obor
    scene.fog = new THREE.Fog(0x241a1c, 14, 40);
    scene.background = new THREE.Color(0x140f13);
  } else if (kind === 'sadeng') {
    // pagi berkabut di lereng: hijau pucat, batu, dan bambu
    scene.fog = new THREE.Fog(0x8a9484, 18, 52);
    scene.background = new THREE.Color(0x6a746a);
  } else if (kind === 'bubat') {
    // siang pucat di lapangan utara: debu, kain putih, dan langit berkabut
    scene.fog = new THREE.Fog(0xb3a892, 26, 74);
    scene.background = new THREE.Color(0x9c9280);
  } else if (kind === 'paregreg') {
    // subuh berkabut di sawah perbatasan: dua panji, satu jembatan
    scene.fog = new THREE.Fog(0x8b9098, 13, 42);
    scene.background = new THREE.Color(0x767c86);
  } else if (kind === 'sirna') {
    // senja berdebu di kota yang sudah kosong separuh
    scene.fog = new THREE.Fog(0xa08a68, 18, 56);
    scene.background = new THREE.Color(0x8f7a5c);
  } else {
    scene.fog = new THREE.Fog(0x241a18, 16, 46);
    scene.background = new THREE.Color(0x1a1114);
  }
  state.fogNear = scene.fog.near;
  state.fogFar = scene.fog.far;

  // ================= API =================
  return {
    kind: state.kind,
    group: g,
    state,
    sun,
    get radius() { return state.radius; },

    /** batas gerak. Mengembalikan true bila posisi diperbaiki */
    clamp(p) {
      if (state.kind === 'hutan') {
        const d = Math.hypot(p.x, p.z);
        if (d > state.radius) {
          const k = state.radius / d;
          p.x *= k; p.z *= k;
          return true;
        }
        return false;
      }
      const b = state.bounds;
      let hit = false;
      if (p.x < b.xMin) { p.x = b.xMin; hit = true; }
      if (p.x > b.xMax) { p.x = b.xMax; hit = true; }
      if (p.z < b.zMin) { p.z = b.zMin; hit = true; }
      if (p.z > b.zMax) { p.z = b.zMax; hit = true; }
      return hit;
    },

    /** arena menyempit (dipanggil tiap gelombang selesai) */
    tighten(amount = 2.2) {
      if (state.kind === 'hutan') {
        state.radius = Math.max(8.0, state.radius - amount);
        if (state.ring) {
          state.ring.geometry.dispose();
          state.ring.geometry = new THREE.RingGeometry(state.radius - 0.4, state.radius, 56);
        }
      } else {
        const b = state.bounds;
        b.xMin = Math.min(-3.2, b.xMin + amount * 0.5);
        b.xMax = Math.max(3.2, b.xMax - amount * 0.5);
        b.zMax = Math.max(4.0, b.zMax - amount * 0.35);
      }
      // kabut ikut menebal
      state.fogNear = Math.max(6, state.fogNear - 3.5);
      state.fogFar = Math.max(18, state.fogFar - 5);
      if (scene.fog) { scene.fog.near = state.fogNear; scene.fog.far = state.fogFar; }
      return state.radius;
    },

    /** padamkan n obor (dari yang paling jauh dari pusat) */
    extinguish(n = 1) {
      const cands = state.torches.filter((t) => !t.out);
      cands.sort((a, b) => b.pos.lengthSq() - a.pos.lengthSq());
      for (let i = 0; i < Math.min(n, cands.length); i++) {
        const tr = cands[i];
        tr.out = true;
        if (tr.light) tr.light.intensity = 0;
        if (tr.flame) tr.flame.visible = false;
        if (tr.glow) tr.glow.visible = false;
        state.outCount++;
      }
      // cahaya global meredup seiring obor padam
      const frac = state.outCount / Math.max(1, state.torches.length);
      hemi.intensity = state.baseHemi - frac * 0.42;
      sun.intensity = state.baseSun - frac * 0.55;
      return state.outCount;
    },

    relightAll() {
      state.torches.forEach((tr) => {
        tr.out = false;
        if (tr.light) tr.light.intensity = tr.base;
        if (tr.flame) tr.flame.visible = true;
        if (tr.glow) tr.glow.visible = true;
      });
      state.outCount = 0;
      hemi.intensity = state.baseHemi;
      sun.intensity = state.baseSun;
    },

    update(t, dt = 0.016) {
      // api obor
      state.torches.forEach((tr, i) => {
        if (tr.out) return;
        const f = 1 + Math.sin(t * 9 + tr.seed) * 0.18 + Math.sin(t * 23 + tr.seed) * 0.08;
        if (tr.light) tr.light.intensity = tr.base * f;
        if (camera && tr.flame) {
          const dc = camera.position.distanceTo(tr.flame.position);
          tr.flame.material.opacity = Math.max(0, Math.min(1, (dc - 2.2) / 2.6));
          tr.flame.visible = tr.flame.material.opacity > 0.02;
        }
        if (tr.flame) {
          tr.flame.material.map = flameTex[Math.floor(t * 9 + i) % 3];
          tr.flame.scale.set(0.92 + f * 0.12, 0.92 + f * 0.16, 1);
          tr.flame.rotation.y = camera ? Math.atan2(camera.position.x - tr.flame.position.x, camera.position.z - tr.flame.position.z) : 0;
        }
      });

      // ------- parallax: lapis jauh bergeser berlawanan arah kamera -------
      if (state.parallax && camera) {
        state.parallax.position.x = -camera.position.x * 0.12;
        state.parallax.position.y = -camera.position.y * 0.03;
      }

      // ------- halo obor berdenyut -------
      state.torches.forEach((tr) => {
        if (!tr.glow) return;
        if (tr.out) { tr.glow.visible = false; return; }
        const f = 1 + Math.sin(t * 7.5 + tr.seed) * 0.10 + Math.sin(t * 19 + tr.seed) * 0.05;
        tr.glow.scale.set(3.6 * f, 3.6 * f, 1);
        tr.glow.material.opacity = 0.5 * f;
      });

      // ------- debu melayang -------
      if (state.motes) {
        const pos = state.motes.mesh.geometry.attributes.position;
        const a = pos.array;
        const b = state.motes.base;
        for (let i = 0; i < state.motes.seeds.length; i++) {
          const sd = state.motes.seeds[i];
          const o = i * 3;
          a[o] = b[o] + Math.sin(t * 0.35 + sd) * 0.7;
          a[o + 1] = b[o + 1] + ((t * 0.16 + sd) % 3.2);
          a[o + 2] = b[o + 2] + Math.cos(t * 0.28 + sd * 1.7) * 0.6;
        }
        pos.needsUpdate = true;
      }

      // ------- air: gelombang bergeser, permukaan bergoyang pelan -------
      if (state.water) {
        const m = state.water.material;
        if (m.map) { m.map.offset.x = (t * 0.012) % 1; m.map.offset.y = (t * 0.02) % 1; }
        state.water.position.y = state.waterY + Math.sin(t * 1.1) * 0.03;
      }

      // ------- cuaca: bara naik, daun & abu jatuh, debu merayap -------
      if (state.weather) {
        const w = state.weather;
        const pos = w.mesh.geometry.attributes.position;
        const a = pos.array, b = w.base;
        for (let i = 0; i < w.n; i++) {
          const sd = w.seeds[i], o = i * 3;
          if (w.kind === 'ember') {
            a[o] = b[o] + Math.sin(t * 1.3 + sd) * 0.5;
            a[o + 1] = (t * 1.1 + sd * 3) % 9;
            a[o + 2] = b[o + 2] + Math.cos(t * 1.1 + sd) * 0.5;
          } else if (w.kind === 'leaf') {
            a[o] = b[o] + Math.sin(t * 1.1 + sd) * 1.1;
            a[o + 1] = 8 - ((t * 0.6 + sd * 4) % 8);
            a[o + 2] = b[o + 2] + Math.cos(t * 0.7 + sd) * 0.5;
          } else {
            const vx = (b[o] + t * (w.kind === 'ash' ? 0.5 : 0.9) + sd);
            a[o] = ((vx % 34) + 34) % 34 - 17;
            a[o + 1] = 8 - ((t * (w.kind === 'ash' ? 0.22 : 0.12) + sd * 7) % 8);
            a[o + 2] = b[o + 2] + Math.sin(t * 0.4 + sd) * 0.6;
          }
        }
        pos.needsUpdate = true;
      }

      // ------- asap: naik, membesar, memudar, lalu muncul lagi di bawah -------
      if (state.smoke) {
        for (const c of state.smoke) {
          const k = (t * 0.35 + c.seed) % 8;
          c.sp.position.y = 5 + k;
          c.sp.position.x = c.x + Math.sin(t * 0.25 + c.seed) * 1.2 + k * 0.4;
          c.sp.material.opacity = 0.5 * (1 - k / 8);
          const sc = 7 + k * 0.9;
          c.sp.scale.set(sc, sc * 1.6, 1);
        }
      }

      // ------- hujan: butir air jatuh, lalu dibungkus ke atas -------
      if (state.rain) {
        const pos = state.rain.mesh.geometry.attributes.position;
        const arr = pos.array;
        const fall = state.rain.speed * dt;
        for (let i = 0; i < arr.length; i += 6) {
          arr[i] += fall * 0.28;        // sedikit miring karena angin
          arr[i + 1] -= fall;
          arr[i + 3] += fall * 0.28;
          arr[i + 4] -= fall;
          if (arr[i + 1] < 0) {
            const nx = (Math.random() - 0.5) * 30;
            const nz = (Math.random() - 0.5) * 30 - 2;
            const len = 0.42 + Math.random() * 0.5;
            arr[i] = nx; arr[i + 1] = 11 + Math.random() * 3; arr[i + 2] = nz;
            arr[i + 3] = nx + 0.1; arr[i + 4] = arr[i + 1] + len; arr[i + 5] = nz + 0.06;
          }
        }
        pos.needsUpdate = true;
      }

      // ------- kilat: sesekali, bukan berkala -------
      if (state.kilat) {
        const k = state.kilat;
        k.timer -= dt;
        if (k.timer <= 0) {
          k.timer = 7 + Math.random() * 9;
          k.pulse = 1;
          state.thunder = (state.thunder || 0) + 1;
        }
        if (k.pulse > 0) {
          k.pulse = Math.max(0, k.pulse - dt * 3.4);
          const p = k.pulse * k.pulse;
          k.light.intensity = p * 3.2;
          k.rim.intensity = state.baseRim + p * 2.2;
          k.hemi.intensity = state.baseHemi + p * 0.6;
          if (k.pulse === 0) { k.light.intensity = 0; k.rim.intensity = state.baseRim; k.hemi.intensity = state.baseHemi; }
        }
      }

      // semua billboard menghadap kamera
      if (camera) {
        for (const b of allBB) {
          b.rotation.y = Math.atan2(camera.position.x - b.position.x, camera.position.z - b.position.z);
        }
      }
    },

    dispose() {
      scene.remove(g);
      g.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) {
          if (o.material.map) o.material.map.dispose();
          o.material.dispose();
        }
      });
    },
  };
}

// =====================================================================
// ARENA 1 — HUTAN TARIK (rawa, 1292)
// =====================================================================
function buildHutan({ g, rnd, allBB, flameTex, state, camera }) {
  const bata = 0x8e3f2c;

  // lingkaran penanda arena
  const ring = new THREE.Mesh(new THREE.RingGeometry(state.radius - 0.4, state.radius, 56), flat(bata));
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.012;
  g.add(ring);
  state.ring = ring;

  // genangan & lumpur
  for (let i = 0; i < 26; i++) {
    const r = 0.7 + rnd() * 2.4;
    const m = new THREE.Mesh(new THREE.CircleGeometry(r, 7), flat(i % 3 === 0 ? 0x36474f : 0x39301f));
    const a = rnd() * Math.PI * 2;
    const d = rnd() * (state.radius + 6);
    m.position.set(Math.cos(a) * d, 0.006 + rnd() * 0.004, Math.sin(a) * d);
    m.rotation.x = -Math.PI / 2;
    m.rotation.z = rnd() * Math.PI;
    m.receiveShadow = true;
    g.add(m);
  }

  // ilalang
  const grassTex = [pixTex(grassSprite(0)), pixTex(grassSprite(1)), pixTex(grassSprite(2))];
  for (let i = 0; i < 70; i++) {
    const a = rnd() * Math.PI * 2;
    const d = 4 + rnd() * (state.radius + 9);
    const h = 0.55 + rnd() * 0.55;
    const bl = billboard(grassTex[i % 3], h * 0.75, h, 1);
    bl.position.set(Math.cos(a) * d, h / 2, Math.sin(a) * d);
    g.add(bl);
    allBB.push(bl);
  }

  // pohon
  const treeTex = [pixTex(treeSprite(0)), pixTex(treeSprite(1)), pixTex(treeSprite(2))];
  const shadowTex = pixTex(shadowSprite());
  for (let i = 0; i < 34; i++) {
    const a = (i / 34) * Math.PI * 2 + rnd() * 0.2;
    const d = state.radius + 5.5 + rnd() * 12;
    const h = 5.6 + rnd() * 3.6;
    const w = h * 0.75;
    const t = billboard(treeTex[i % 3], w, h);
    t.position.set(Math.cos(a) * d, h / 2 - 0.1, Math.sin(a) * d);
    t.renderOrder = 1;
    g.add(t);
    allBB.push(t);

    const sh = new THREE.Mesh(
      new THREE.PlaneGeometry(w * 0.55, w * 0.3),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, toneMapped: false })
    );
    sh.rotation.x = -Math.PI / 2;
    sh.position.set(t.position.x, 0.015, t.position.z);
    g.add(sh);
  }

  // obor
  const torchPos = [[-7.5, -8.5], [7.5, -8.5], [-11.5, 1.5], [11.5, 1.5], [0, -12]];
  addTorches({ g, flameTex, state, torchPos, y: 2.45 });
}

// =====================================================================
// ARENA 2 — GERBANG KEDIRI (pengepungan, 1293)
// =====================================================================
function buildGerbang({ g, rnd, allBB, flameTex, state, camera }) {
  const BATA = 0x8a4433;
  const BATA2 = 0x713328;
  const KAYU = 0x4a3220;
  const KAYU2 = 0x33220f;
  const LANTAI = 0x6b4a34;

  // ------- lantai jalan masuk: bata & tanah terbakar -------
  const jalan = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 30), new THREE.MeshLambertMaterial({
    map: pixTex(groundTile(21), 6), color: 0xc08a6a,
  }));
  jalan.rotation.x = -Math.PI / 2;
  jalan.position.set(0, 0.008, 0);
  g.add(jalan);

  for (let i = 0; i < 18; i++) {
    const s = 0.5 + rnd() * 1.6;
    const m = new THREE.Mesh(new THREE.CircleGeometry(s, 5), flat(0x2a1c14));
    m.rotation.x = -Math.PI / 2;
    m.position.set((rnd() - 0.5) * 12, 0.01, (rnd() - 0.5) * 22);
    g.add(m);
  }

  // ------- tembok utama (utara) dengan gapura -------
  const brickBase = pixTex(brickTile(3));
  const buildWall = (cx, cz, w, h, d, col, rot = 0) => {
    const t = brickBase.clone();
    t.needsUpdate = true;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    const long = Math.max(w, d);
    t.repeat.set(Math.max(1, long / 2.2), Math.max(1, h / 2.2));
    t.magFilter = THREE.NearestFilter;
    t.minFilter = THREE.NearestFilter;
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshLambertMaterial({ map: t, color: col }));
    m.position.set(cx, h / 2, cz);
    m.rotation.y = rot;
    m.castShadow = true;
    m.receiveShadow = true;
    g.add(m);
    return m;
  };

  // sisi kiri & kanan tembok (lubang gerbang di tengah, lebar 3.4)
  buildWall(-5.4, -9.8, 7.6, 3.4, 1.1, BATA);
  buildWall(5.4, -9.8, 7.6, 3.4, 1.1, BATA);
  // baris bata atas (aksen warna)
  buildWall(-5.4, -9.8, 7.6, 0.28, 1.24, BATA2).position.y = 3.5;
  buildWall(5.4, -9.8, 7.6, 0.28, 1.24, BATA2).position.y = 3.5;

  // menara di kiri-kanan gerbang
  [[-2.9, -9.8], [2.9, -9.8]].forEach(([x, z]) => {
    buildWall(x, z, 1.5, 4.6, 1.9, BATA2);
    buildWall(x, z, 1.9, 0.4, 2.3, BATA).position.y = 4.7;
  });

  // gapura: dua pilar bertingkat (candi bentar) di mulut gerbang
  [[-1.9], [1.9]].forEach(([x]) => {
    buildWall(x, -9.6, 0.75, 3.2, 1.3, 0x9c5138);
    buildWall(x, -9.6, 1.0, 0.5, 1.5, BATA2).position.y = 3.35;
  });

  // daun pintu kayu (terbuka ke dalam)
  const doorL = new THREE.Mesh(new THREE.BoxGeometry(1.7, 3.0, 0.18), flat(KAYU));
  doorL.position.set(-1.5, 1.5, -10.2);
  doorL.rotation.y = -1.15;
  g.add(doorL);
  const doorR = doorL.clone();
  doorR.position.x = 1.5;
  doorR.rotation.y = 1.15;
  g.add(doorR);
  // garis paku pintu
  for (let i = 0; i < 3; i++) {
    const nail = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.09, 0.22), flat(KAYU2));
    nail.position.set(-1.5, 0.7 + i * 0.9, -10.18);
    nail.rotation.y = -1.15;
    g.add(nail);
    const n2 = nail.clone();
    n2.position.x = 1.5;
    n2.rotation.y = 1.15;
    g.add(n2);
  }

  // ------- tembok sisi (koridor sempit) -------
  buildWall(-6.1, 0.5, 1.0, 2.5, 21, BATA2);
  buildWall(6.1, 0.5, 1.0, 2.5, 21, BATA2);
  // puncak tembok sisi
  buildWall(-6.1, 0.5, 1.25, 0.3, 21.2, BATA).position.y = 2.6;
  buildWall(6.1, 0.5, 1.25, 0.3, 21.2, BATA).position.y = 2.6;

  // ------- tiang bendera & panji Kediri -------
  const tiang = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 4.2, 5), flat(KAYU2));
  tiang.position.set(-4.6, 2.1, -7.6);
  g.add(tiang);
  const panji = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.9), new THREE.MeshLambertMaterial({
    color: 0x8f2a22, side: THREE.DoubleSide,
  }));
  panji.position.set(-3.85, 3.5, -7.6);
  g.add(panji);
  state.panji = panji;

  // ------- bara api di tanah (suasana pengepungan) -------
  const emberMat = new THREE.MeshBasicMaterial({ color: 0x8e3413 });
  for (let i = 0; i < 5; i++) {
    const e = new THREE.Mesh(new THREE.BoxGeometry(0.14 + rnd() * 0.16, 0.07, 0.16), emberMat);
    e.position.set((rnd() - 0.5) * 9, 0.06, 2 + rnd() * 7);
    g.add(e);
    if (i < 2) {
      const l = new THREE.PointLight(0xff5a12, 0.6, 5, 2);
      l.position.copy(e.position).setY(0.4);
      g.add(l);
    }
  }

  // ------- cahaya ambient lembut -------
  const amb = new THREE.AmbientLight(0x4a5a6a, 0.35);
  g.add(amb);

  // ------- obor di tembok -------
  const torchPos = [
    [-4.2, -9.1], [4.2, -9.1], [-5.6, -4.0], [5.6, -4.0],
    [-5.6, 3.0], [5.6, 3.0], [-5.6, 9.0], [5.6, 9.0],
  ];
  addTorches({ g, flameTex, state, torchPos, y: 2.7, post: false });
}


// =====================================================================
// ARENA 3 — JALAN PULANG (pesisir, kemah pasukan Yuan, 1293)
// =====================================================================
function buildPantai({ g, rnd, allBB, flameTex, state, camera }) {
  const PASIR = 0xd8c49a;

  // ------- pasir (tekstur lebih terang) -------
  const sandTex = pixTex(sandTile(11), 30);
  const sand = new THREE.Mesh(new THREE.PlaneGeometry(110, 110, 1, 1), new THREE.MeshLambertMaterial({ map: sandTex }));
  sand.rotation.x = -Math.PI / 2;
  sand.position.y = 0.02;
  sand.receiveShadow = true;
  g.add(sand);

  // ------- laut (utara) -------
  const water = new THREE.Mesh(
    new THREE.PlaneGeometry(140, 60),
    new THREE.MeshLambertMaterial({ color: 0x2c4a58 })
  );
  water.rotation.x = -Math.PI / 2;
  water.position.set(0, -0.06, -40);
  g.add(water);
  state.water = water;

  // garis pantai (buih)
  for (let i = 0; i < 22; i++) {
    const f = new THREE.Mesh(new THREE.PlaneGeometry(5 + rnd() * 7, 0.5 + rnd() * 0.4),
      new THREE.MeshBasicMaterial({ color: 0xa9bfc4, transparent: true, opacity: 0.35 }));
    f.rotation.x = -Math.PI / 2;
    f.position.set(-30 + rnd() * 60, 0.03, -12.5 - rnd() * 3);
    g.add(f);
  }

  // ------- kapal jung berlabuh (siluet) -------
  const ship = new THREE.Group();
  const hull = new THREE.Mesh(new THREE.BoxGeometry(9, 3.2, 3), flat(0x3a2a1e));
  hull.position.y = 1.4;
  ship.add(hull);
  const hull2 = new THREE.Mesh(new THREE.BoxGeometry(7, 1.6, 2.6), flat(0x4a3626));
  hull2.position.set(0, 3.4, 0);
  ship.add(hull2);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 12, 6), flat(0x2e2118));
  mast.position.set(0, 9, 0);
  ship.add(mast);
  const sail = new THREE.Mesh(new THREE.PlaneGeometry(6.5, 7.5), new THREE.MeshLambertMaterial({ color: 0x9c8a72, side: THREE.DoubleSide }));
  sail.position.set(0, 9.5, 0.2);
  ship.add(sail);
  ship.position.set(-3, -0.4, -27);
  ship.rotation.y = 0.18;
  g.add(ship);

  const ship2 = ship.clone();
  ship2.position.set(14, -0.4, -33);
  ship2.rotation.y = -0.1;
  ship2.scale.setScalar(0.85);
  g.add(ship2);

  // ------- pagar bambu (palisade) -------
  const bamboo = flat(0x8a7440);
  for (let x = -13; x <= 13; x += 0.75) {
    if (Math.abs(x) < 2.4) continue;              // celah jalan
    const h = 2.1 + rnd() * 0.5;
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.13, h, 4), bamboo);
    p.position.set(x, h / 2, -11.2 + rnd() * 0.3);
    p.rotation.z = (rnd() - 0.5) * 0.12;
    g.add(p);
  }
  // ikatan horizontal
  for (const y of [0.7, 1.5]) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(26, 0.12, 0.12), flat(0x6b5730));
    b.position.set(0, y, -11.05);
    g.add(b);
  }

  // ------- kemah Yuan -------
  const tentPos = [[-5.4, -4.5], [5.6, -5.2], [-6.6, 3.2], [6.4, 3.6]];
  tentPos.forEach(([x, z], i) => {
    const t = new THREE.Group();
    const canvas = flat(i % 2 ? 0xb8a888 : 0xa89878);
    const body = new THREE.Mesh(new THREE.ConeGeometry(2.1, 2.4, 4), canvas);
    body.position.y = 1.2;
    body.rotation.y = Math.PI / 4;
    body.castShadow = true;
    t.add(body);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.9, 4), flat(0x4a3626));
    pole.position.y = 1.45;
    t.add(pole);
    // panji Yuan
    const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.6), new THREE.MeshLambertMaterial({ color: 0x6a7050, side: THREE.DoubleSide }));
    flag.position.set(0.55, 2.5, 0);
    t.add(flag);
    t.position.set(x, 0, z);
    g.add(t);
  });

  // ------- peti & barang jarahan -------
  for (let i = 0; i < 9; i++) {
    const s2 = 0.5 + rnd() * 0.5;
    const crate = new THREE.Mesh(new THREE.BoxGeometry(s2, s2 * 0.8, s2), flat(i % 3 ? 0x8a6a42 : 0x6e5232));
    crate.position.set((rnd() - 0.5) * 13, s2 * 0.4, -8 + rnd() * 12);
    crate.rotation.y = rnd() * 3;
    crate.castShadow = true;
    g.add(crate);
  }

  // ------- pohon kelapa -------
  const palmTex = [pixTex(palmSprite(0)), pixTex(palmSprite(1)), pixTex(palmSprite(2))];
  for (let i = 0; i < 11; i++) {
    const a = rnd() * Math.PI * 2;
    const d = 16 + rnd() * 9;
    const h = 5.6 + rnd() * 2.2;
    const w = h * 0.44;
    const t = billboard(palmTex[i % 3], w, h);
    t.position.set(Math.cos(a) * d, h / 2 - 0.15, Math.sin(a) * d * 0.55 - 2);
    t.renderOrder = 1;
    g.add(t);
    allBB.push(t);
  }

  // rumput pantai
  const grassTex = [pixTex(grassSprite(0)), pixTex(grassSprite(2))];
  for (let i = 0; i < 34; i++) {
    const h = 0.5 + rnd() * 0.4;
    const bl = billboard(grassTex[i % 2], h * 0.7, h, 0.95);
    bl.position.set((rnd() - 0.5) * 20, h / 2, (rnd() - 0.5) * 20);
    g.add(bl);
    allBB.push(bl);
  }

  // ------- api unggun (pengganti obor) -------
  const fires = [[-7.5, -8.5], [7.5, -8.5], [-8.5, 6.5], [8.5, 6.5], [0, 9.5]];
  fires.forEach(([x, z], i) => {
    const log1 = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 1.2, 4), flat(0x4a3626));
    log1.rotation.z = Math.PI / 2.6;
    log1.position.set(x, 0.18, z);
    g.add(log1);
    const log2 = log1.clone();
    log2.rotation.z = -Math.PI / 2.6;
    log2.position.set(x, 0.18, z + 0.1);
    g.add(log2);
    const flame = billboard(flameTex[0], 0.62, 0.8);
    flame.position.set(x, 0.72, z);
    flame.renderOrder = 3;
    g.add(flame);
    const light = new THREE.PointLight(0xff8a2b, 1.9, 11, 2);
    light.position.set(x, 1.1, z);
    g.add(light);
    state.torches.push({ flame, light, base: 1.9, seed: i * 1.7, pos: new THREE.Vector3(x, 0.72, z), out: false });
  });

  const amb = new THREE.AmbientLight(0x5a5a72, 0.4);
  g.add(amb);
  state.water = water;
}

// =====================================================================
// ARENA 4 — SAWAH JOMBANG / SUNGAI TAMBAK BERAS (1295)
//Pertempuran Tambak Beras: petak sawah, bambu, air dangkal, kabut pagi
// =====================================================================
function buildSawah({ g, rnd, allBB, flameTex, state, camera }) {
  const AIR = 0x4d6a63;      // air dangkal
  const AIR2 = 0x5b7a70;
  const KAYU = 0x6b4f2e;
  const KAYU2 = 0x4a3620;

  // ------- petak air (genangan sawah) -------
  const pools = [[-4.6, -4.2, 5.2, 3.4], [4.8, -3.0, 4.6, 3.0], [-0.6, 5.6, 4.4, 2.8]];
  pools.forEach(([x, z, w, d], i) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, d),
      new THREE.MeshLambertMaterial({ color: i % 2 ? AIR : AIR2, transparent: true, opacity: 0.86 })
    );
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, 0.035, z);
    g.add(m);
    // tepi lumpur
    const edge = new THREE.Mesh(
      new THREE.RingGeometry(Math.max(w, d) * 0.42, Math.max(w, d) * 0.52, 20),
      flat(0x3d4429)
    );
    edge.rotation.x = -Math.PI / 2;
    edge.position.set(x, 0.03, z);
    edge.scale.set(w / Math.max(w, d), d / Math.max(w, d), 1);
    g.add(edge);
  });

  // ------- tali air / saluran irigasi -------
  for (let i = 0; i < 4; i++) {
    const z = -8 + i * 5.2 + rnd();
    const m = new THREE.Mesh(new THREE.BoxGeometry(15, 0.16, 0.5), flat(0x50432a));
    m.position.set((rnd() - 0.5) * 2, 0.08, z);
    m.rotation.y = (rnd() - 0.5) * 0.25;
    g.add(m);
  }

  // ------- bambukan (tembok bambu) -------
  const bambooTex = [pixTex(bambooSprite(0)), pixTex(bambooSprite(1)), pixTex(bambooSprite(2))];
  for (let i = 0; i < 26; i++) {
    const a = rnd() * Math.PI * 2;
    const d = 9 + rnd() * 7;
    const h = 3.6 + rnd() * 2.4;
    const w = h * 0.42;
    const b = billboard(bambooTex[i % 3], w, h);
    b.position.set(Math.cos(a) * d * 0.95, h / 2 - 0.1, Math.sin(a) * d * 0.72 - 1);
    b.renderOrder = 1;
    g.add(b);
    allBB.push(b);
  }

  // ------- papan kayu (jembatan kecil) -------
  const bridge = new THREE.Group();
  for (let i = 0; i < 9; i++) {
    const plank = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.16, 0.62), flat(i % 2 ? KAYU : KAYU2));
    plank.position.set(0, 0.22, -3.2 + i * 0.8);
    plank.rotation.z = (rnd() - 0.5) * 0.03;
    plank.castShadow = true;
    bridge.add(plank);
  }
  // tiang & sandar
  [[-1.5, -3.4], [1.5, -3.4], [-1.5, 3.4], [1.5, 3.4]].forEach(([x, z]) => {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 1.5, 5), flat(KAYU2));
    p.position.set(x, 0.75, z);
    bridge.add(p);
  });
  bridge.position.set(-0.4, 0, 4.4);
  g.add(bridge);

  // ------- perancah kayu tempat pemanah berdiri -------
  const scaf = new THREE.Group();
  [[-2.4, -1.4], [2.4, -1.4], [-2.4, 1.4], [2.4, 1.4]].forEach(([x, z]) => {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.15, 3.2, 5), flat(KAYU2));
    p.position.set(x, 1.6, z);
    scaf.add(p);
  });
  const deck = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.2, 3.4), flat(KAYU));
  deck.position.y = 3.2;
  deck.castShadow = true;
  scaf.add(deck);
  // tangga
  for (let i = 0; i < 5; i++) {
    const st = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.12, 0.5), flat(KAYU2));
    st.position.set(-2.9, 0.5 + i * 0.62, -1.4 + i * 0.5);
    scaf.add(st);
  }
  scaf.position.set(4.9, 0, -7.4);
  scaf.rotation.y = -0.32;
  g.add(scaf);
  state.scaffold = scaf;

  // ------- petak sawah kering: tumpukan padi & karung -------
  for (let i = 0; i < 10; i++) {
    const s2 = 0.42 + rnd() * 0.3;
    const sack = new THREE.Mesh(new THREE.SphereGeometry(s2, 6, 5), flat(0xa8935f));
    sack.position.set((rnd() - 0.5) * 13, s2 * 0.78, -7 + rnd() * 15);
    sack.scale.y = 0.78;
    sack.castShadow = true;
    g.add(sack);
  }

  // ------- bambu runcing (pagar casp) -------
  const bambooMat = flat(0x8a9a4e);
  for (let i = 0; i < 34; i++) {
    const x = -12 + rnd() * 24;
    const z = -9.6 + rnd() * 2.0;
    if (Math.abs(x) < 2.2) continue;
    const h = 1.7 + rnd() * 0.8;
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, h, 4), bambooMat);
    p.position.set(x, h / 2, z);
    p.rotation.z = (rnd() - 0.5) * 0.22;
    g.add(p);
    // ujung runcing
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.36, 4), flat(0xb5c47a));
    tip.position.set(x, h + 0.16, z);
    tip.rotation.z = p.rotation.z;
    g.add(tip);
  }

  // ------- panji pemberontak (hijau) -------
  const tiang = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 4.6, 5), flat(KAYU2));
  tiang.position.set(-5.4, 2.3, -8.6);
  g.add(tiang);
  const panji = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.0), new THREE.MeshLambertMaterial({
    color: 0x4a6b3a, side: THREE.DoubleSide,
  }));
  panji.position.set(-4.6, 3.8, -8.6);
  g.add(panji);
  state.panji = panji;

  // ------- obor di bambu (larut) -------
  const torchPos = [[-5.6, -5.0], [5.6, -5.0], [-6.0, 2.0], [6.0, 2.0], [-4.0, 7.4], [4.0, 7.4]];
  addTorches({ g, flameTex, state, torchPos, y: 2.4, post: true });

  const amb = new THREE.AmbientLight(0x6a7a68, 0.42);
  g.add(amb);
}


// =====================================================================
// ARENA 4 — ALUN-ALUN TROWULAN (kota yang sedang dibangun, 1295)
// =====================================================================
function buildAlun({ g, rnd, allBB, flameTex, state, camera }) {
  const BATA = 0xa4523a;
  const BATA2 = 0x8a4433;
  const BAMBU = 0xb59a5e;
  const KAYU = 0x4a3220;

  // ------- lantai alun-alun: tanah + hamparan bata -------
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 30),
    new THREE.MeshLambertMaterial({ map: pixTex(brickTile(5), 10), color: 0x9a8570 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0.02, 0);
  floor.receiveShadow = true;
  g.add(floor);

  // tepi tanah
  for (let i = 0; i < 16; i++) {
    const m = new THREE.Mesh(new THREE.CircleGeometry(0.8 + rnd() * 2, 6), flat(0x3a2c22));
    m.rotation.x = -Math.PI / 2;
    m.position.set((rnd() - 0.5) * 26, 0.012, (rnd() - 0.5) * 30);
    g.add(m);
  }

  // ------- tembok bata setengah jadi (utara) -------
  const brickBase = pixTex(brickTile(3));
  const wallMesh = (w, h, d, x, y, z, rot = 0) => {
    const t = brickBase.clone(); t.needsUpdate = true;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(Math.max(1, Math.max(w, d) / 2.2), Math.max(1, h / 2.2));
    t.magFilter = THREE.NearestFilter;      // (MinimalFilter tidak ada di three r169 — warning build)
    t.minFilter = THREE.NearestFilter;
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshLambertMaterial({ map: t, color: 0xffffff }));
    m.position.set(x, y, z);
    m.rotation.y = rot;
    m.castShadow = true; m.receiveShadow = true;
    g.add(m);
    return m;
  };

  // dinding belum selesai: tinggi bertingkat seperti tangga
  let bx = -10;
  for (let i = 0; i < 7; i++) {
    const h = 2.4 - i * 0.18 + rnd() * 0.3;
    wallMesh(2.2, h, 0.9, bx, h / 2, -10.4);
    // tumpukan bata di atas (belum terpasang)
    for (let k = 0; k < 3; k++) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.16, 0.3), flat(BATA2));
      b.position.set(bx - 0.6 + rnd() * 1.2, h + 0.09 + k * 0.17, -10.4);
      g.add(b);
    }
    bx += 3.1;
  }
  // dinding sisi timur & barat (rendah)
  wallMesh(0.8, 1.6, 20, -10.6, 0.8, 0);
  wallMesh(0.8, 1.6, 20, 10.6, 0.8, 0);

  // ------- perancah bambu (tempat pemanah) -------
  const scaffold = (x, z, h = 3.2) => {
    const grp = new THREE.Group();
    const cl = flat(BAMBU);
    [[-0.7, -0.7], [0.7, -0.7], [-0.7, 0.7], [0.7, 0.7]].forEach(([dx, dz]) => {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, h, 4), cl);
      p.position.set(dx, h / 2, dz);
      grp.add(p);
    });
    for (let y = 0.9; y < h; y += 0.9) {
      const bar1 = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.07, 0.07), flat(0x9a8449));
      bar1.position.set(0, y, -0.7); grp.add(bar1);
      const bar2 = bar1.clone(); bar2.position.z = 0.7; grp.add(bar2);
      const bar3 = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 1.7), flat(0x9a8449));
      bar3.position.set(-0.7, y, 0); grp.add(bar3);
      const bar4 = bar3.clone(); bar4.position.x = 0.7; grp.add(bar4);
    }
    const plat = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.12, 1.9), flat(0x7a6234));
    plat.position.y = h;
    plat.castShadow = true;
    grp.add(plat);
    grp.position.set(x, 0, z);
    g.add(grp);
    return grp;
  };
  scaffold(-4.2, -7.2, 3.2);
  scaffold(4.2, -7.2, 3.2);
  scaffold(7.6, 2.0, 2.6);

  // ------- gerobak & tiang kayu -------
  for (let i = 0; i < 3; i++) {
    const cart = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.6, 1.0), flat(KAYU));
    body.position.y = 0.7;
    cart.add(body);
    [-0.5, 0.5].forEach((dx) => {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.12, 8), flat(0x3a2a1c));
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(dx, 0.38, 0.55);
      cart.add(wheel);
    });
    // muatan bata
    for (let k = 0; k < 4; k++) {
      const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.14, 0.24), flat(BATA));
      b2.position.set(-0.5 + (k % 2) * 0.6, 1.05 + Math.floor(k / 2) * 0.15, (k % 2) * 0.2 - 0.1);
      cart.add(b2);
    }
    cart.position.set(-6.5 + i * 6.2, 0, 4.5 + rnd() * 3);
    cart.rotation.y = rnd() * 0.8;
    g.add(cart);
  }
  // tiang-tiang pancang
  for (let i = 0; i < 12; i++) {
    const h = 2 + rnd() * 2.4;
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, h, 5), flat(KAYU));
    p.position.set((rnd() - 0.5) * 20, h / 2, (rnd() - 0.5) * 22);
    p.rotation.z = (rnd() - 0.5) * 0.15;
    g.add(p);
  }

  // ------- kanal kecil di sisi timur -------
  const canal = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 22), new THREE.MeshLambertMaterial({ color: 0x2c4650 }));
  canal.rotation.x = -Math.PI / 2;
  canal.position.set(9.6, 0.015, 0);
  g.add(canal);
  const kerb = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.45, 22), flat(BATA2));
  kerb.position.set(8.1, 0.22, 0);
  g.add(kerb);

  // ------- pohon & rumput (di luar alun-alun) -------
  const treeTex = [pixTex(treeSprite(0)), pixTex(treeSprite(1)), pixTex(treeSprite(2))];
  let planted = 0;
  for (let guard = 0; guard < 240 && planted < 10; guard++) {
    const a = rnd() * Math.PI * 2;
    const d = 16 + rnd() * 5.5;
    const x = Math.cos(a) * d;
    const z = Math.sin(a) * d;
    // jangan tanam pohon tepat di belakang kamera (kamera duduk di z + 10.4)
    if (z > 9 && Math.abs(x) < 13) continue;
    const h = 5.6 + rnd() * 2.4;
    const t = billboard(treeTex[planted % 3], h * 0.72, h);
    t.position.set(x, h / 2 - 0.1, z);
    t.renderOrder = 1;
    g.add(t);
    allBB.push(t);
    planted++;
  }
  const grassTex = [pixTex(grassSprite(0)), pixTex(grassSprite(1))];
  for (let i = 0; i < 26; i++) {
    const h = 0.45 + rnd() * 0.4;
    const bl = billboard(grassTex[i % 2], h * 0.7, h, 0.9);
    bl.position.set((rnd() - 0.5) * 24, h / 2, (rnd() - 0.5) * 24);
    g.add(bl);
    allBB.push(bl);
  }

  // ------- obor -------
  const torchPos = [[-8, -8], [8, -8], [-9.4, 2], [9.4, -2], [-3.5, 9.6], [3.5, 9.6]];
  addTorches({ g, flameTex, state, torchPos, y: 2.6 });

  const amb = new THREE.AmbientLight(0x5a4a44, 0.32);
  g.add(amb);
}

// =====================================================================



// =====================================================================
//  SADENG — 1331. Lereng berbatu di ujung timur:
//  teras batu kering, pagar bambu, pondok bambu, tumpukan batu, dan
//  panji desa yang sudah lama tidak diganti.
// =====================================================================
function buildSadeng({ g, rnd, allBB, flameTex, state, camera }) {
  const BATU = 0x7a7568;
  const BATU2 = 0x5c5749;
  const BAMBU = 0xa89a63;
  const KAYU = 0x4e3a22;
  const RUMPUT = 0x5d6b3f;

  // ------- tanah lereng: petak tanah & batu -------
  for (let i = 0; i < 26; i++) {
    const m = new THREE.Mesh(new THREE.CircleGeometry(0.7 + rnd() * 1.9, 7), flat(i % 3 ? 0x585334 : 0x4a4529));
    m.rotation.x = -Math.PI / 2;
    m.position.set((rnd() - 0.5) * 26, 0.012, (rnd() - 0.5) * 28);
    g.add(m);
  }

  // ------- teras batu kering (dinding batu tanpa perekat) -------
  const dryWall = (w, h, d, x, z, rot = 0) => {
    const grp = new THREE.Group();
    const rows = Math.max(2, Math.round(h / 0.26));
    for (let r = 0; r < rows; r++) {
      const count = Math.max(2, Math.round(w / 0.46));
      for (let c = 0; c < count; c++) {
        const bw = 0.3 + rnd() * 0.26;
        const bh = 0.2 + rnd() * 0.1;
        const b = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, d), flat(rnd() > 0.5 ? BATU : BATU2));
        b.position.set(-w / 2 + 0.24 + c * (w / count), 0.12 + r * 0.26, (rnd() - 0.5) * 0.08);
        b.rotation.y = (rnd() - 0.5) * 0.16;
        b.castShadow = true;
        grp.add(b);
      }
    }
    grp.position.set(x, 0, z);
    grp.rotation.y = rot;
    g.add(grp);
  };
  dryWall(20, 1.5, 0.9, 0, -10.2);
  dryWall(0.9, 1.2, 16, -10.4, 0);
  dryWall(0.9, 1.2, 16, 10.4, 0);
  // tangga batu ke arah dalam
  for (let i = 0; i < 4; i++) {
    const st = new THREE.Mesh(new THREE.BoxGeometry(2.6 - i * 0.2, 0.16, 0.8), flat(i % 2 ? BATU : BATU2));
    st.position.set(0, 0.08 + i * 0.15, -8.6 + i * 0.7);
    st.receiveShadow = true;
    g.add(st);
  }

  // ------- pondok bambu (dua buah) -------
  const hut = (x, z, rot = 0) => {
    const grp = new THREE.Group();
    const w = 3.0, d = 2.6, h = 1.9;
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), flat(0x8a7a4a));
    body.position.y = h / 2;
    body.castShadow = true;
    grp.add(body);
    // anyaman bambu: garis vertikal
    for (let i = 0; i < 7; i++) {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.07, h * 0.94, d + 0.02), flat(0x6f6038));
      rib.position.set(-w / 2 + 0.3 + i * 0.42, h / 2, 0);
      grp.add(rib);
    }
    // atap rumbia
    const roof = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 2.5, 1.1, 4), flat(0x5a4a2a));
    roof.position.y = h + 0.35;
    roof.rotation.y = Math.PI / 4;
    roof.castShadow = true;
    grp.add(roof);
    grp.position.set(x, 0, z);
    grp.rotation.y = rot;
    g.add(grp);
  };
  hut(-6.8, -5.6, 0.25);
  hut(6.9, -4.4, -0.3);

  // ------- tumpukan batu & bambu runcing -------
  for (let i = 0; i < 12; i++) {
    const r = 0.18 + rnd() * 0.3;
    const st = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), flat(rnd() > 0.5 ? BATU : BATU2));
    st.position.set((rnd() - 0.5) * 17, r * 0.8, (rnd() - 0.5) * 18);
    st.rotation.set(rnd(), rnd(), rnd());
    st.castShadow = true;
    g.add(st);
  }
  for (let i = 0; i < 14; i++) {
    const a = rnd() * Math.PI * 2;
    const d = 9.4 + rnd() * 1.6;
    const h = 1.6 + rnd() * 0.7;
    const sp = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.42, 4), flat(0xd8c48a));
    sp.position.set(Math.cos(a) * d, h, Math.sin(a) * d);
    g.add(sp);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, h, 4), flat(BAMBU));
    pole.position.set(Math.cos(a) * d, h / 2, Math.sin(a) * d);
    g.add(pole);
  }

  // ------- panji desa -------
  const banner = (x, z, col) => {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 4.0, 5), flat(KAYU));
    pole.position.set(x, 2.0, z);
    g.add(pole);
    const cloth = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 2.2), new THREE.MeshLambertMaterial({ color: col, side: THREE.DoubleSide }));
    cloth.position.set(x + 0.4, 2.7, z);
    g.add(cloth);
  };
  banner(-5.2, -2.4, 0x8a7a3a);
  banner(5.2, -2.4, 0x8a3a2a);

  // ------- pohon & ilalang -------
  const treeTex = [pixTex(treeSprite(0)), pixTex(treeSprite(1)), pixTex(treeSprite(2))];
  let planted = 0;
  for (let guard = 0; guard < 240 && planted < 10; guard++) {
    const a = rnd() * Math.PI * 2;
    const d = 14 + rnd() * 6;
    const x = Math.cos(a) * d;
    const z = Math.sin(a) * d;
    if (z > 9 && Math.abs(x) < 13) continue;
    const h = 5.0 + rnd() * 2.4;
    const t = billboard(treeTex[planted % 3], h * 0.72, h);
    t.position.set(x, h / 2 - 0.1, z);
    t.renderOrder = 1;
    g.add(t);
    allBB.push(t);
    planted++;
  }
  const grassTex = [pixTex(grassSprite(0)), pixTex(grassSprite(1))];
  for (let i = 0; i < 30; i++) {
    const h = 0.5 + rnd() * 0.5;
    const bl = billboard(grassTex[i % 2], h * 0.7, h, 0.92);
    bl.position.set((rnd() - 0.5) * 22, h / 2, (rnd() - 0.5) * 24);
    g.add(bl);
    allBB.push(bl);
  }
  // rumpun bambu
  for (let k = 0; k < 3; k++) {
    const cx = -8.2 + k * 8.2;
    const cz = -8.9 + (k % 2) * 0.8;
    for (let i = 0; i < 5; i++) {
      const hh = 3.4 + rnd() * 1.6;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, hh, 4), flat(0x9aa05a));
      pole.position.set(cx + (rnd() - 0.5) * 1.1, hh / 2, cz + (rnd() - 0.5) * 1.1);
      pole.rotation.z = (rnd() - 0.5) * 0.14;
      g.add(pole);
      const leaf = billboard(grassTex[0], 0.9, 1.0, 0.9);
      leaf.position.set(pole.position.x, hh - 0.3, pole.position.z);
      g.add(leaf);
    }
  }

  // ------- obor -------
  const torchPos = [[-8.4, -8.6], [8.4, -8.6], [-9.2, 1.6], [9.2, 1.4], [-5.0, 9.2], [5.0, 9.2]];
  addTorches({ g, flameTex, state, torchPos, y: 2.4 });

  const amb = new THREE.AmbientLight(0x6a6a58, 0.42);
  g.add(amb);
}

// =====================================================================
//  SIRNA ILANG KERTANING BHUMI — 1478, SENJA
//  Trowulan yang sudah kosong separuh: alun-alun berbata yang pecah,
//  kanal kering, pasar tanpa pedagang, dan gerbang yang tidak lagi dijaga.
// =====================================================================
function buildSirna({ g, rnd, allBB, flameTex, state, camera }) {
  const BATA = 0x8a5a42;
  const BATA2 = 0x6a4230;
  const KAYU = 0x4e3a22;
  const KAIN = 0x9a8a6a;
  const BATU = 0x8d8272;
  const DEBU = 0x7d6f52;

  // ------- alun-alun berbata yang mulai pecah -------
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(28, 30),
    new THREE.MeshLambertMaterial({ map: pixTex(brickTile(17), 9), color: 0x8a7565 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0.02, 0);
  floor.receiveShadow = true;
  g.add(floor);

  // ------- tanah & rumput menembus bata -------
  for (let i = 0; i < 22; i++) {
    const m = new THREE.Mesh(new THREE.CircleGeometry(0.5 + rnd() * 1.5, 7), flat(i % 3 ? DEBU : 0x6a5f42));
    m.rotation.x = -Math.PI / 2;
    m.position.set((rnd() - 0.5) * 26, 0.028, (rnd() - 0.5) * 28);
    m.rotation.z = rnd() * 3;
    g.add(m);
  }
  const grassTex = [pixTex(grassSprite(0)), pixTex(grassSprite(1))];
  for (let i = 0; i < 26; i++) {
    const h = 0.4 + rnd() * 0.5;
    const bl = billboard(grassTex[i % 2], h * 0.7, h, 0.9);
    bl.position.set((rnd() - 0.5) * 24, h / 2, (rnd() - 0.5) * 26);
    g.add(bl);
    allBB.push(bl);
  }

  // ------- kanal kering di sisi barat -------
  const kanalDasar = new THREE.Mesh(
    new THREE.PlaneGeometry(5.0, 22),
    new THREE.MeshLambertMaterial({ map: pixTex(groundTile(43), 8), color: 0x9a8a6a })
  );
  kanalDasar.rotation.x = -Math.PI / 2;
  kanalDasar.position.set(-9.4, 0.012, 0);
  g.add(kanalDasar);
  for (const x of [-6.9, -11.9]) {
    const tebing = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.5, 22), flat(BATA2));
    tebing.position.set(x, 0.25, 0);
    tebing.receiveShadow = true;
    g.add(tebing);
  }
  // lempeng lumpur pecah di dasar kanal
  for (let i = 0; i < 14; i++) {
    const p = new THREE.Mesh(new THREE.CircleGeometry(0.5 + rnd() * 0.9, 5), flat(rnd() > 0.5 ? 0x8a7d5e : 0x766a4c));
    p.rotation.x = -Math.PI / 2;
    p.position.set(-9.4 + (rnd() - 0.5) * 4.0, 0.022, (rnd() - 0.5) * 20);
    g.add(p);
  }

  // ------- gerbang candi bentar yang patah -------
  const tiangGerbang = (x, z, tinggi) => {
    const t = new THREE.Mesh(new THREE.BoxGeometry(0.95, tinggi, 0.95), flat(BATU));
    t.position.set(x, tinggi / 2, z);
    t.castShadow = true;
    g.add(t);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.28, 1.2), flat(0x9d9483));
    cap.position.set(x, tinggi + 0.15, z);
    g.add(cap);
  };
  tiangGerbang(-8.8, 9.4, 4.0);
  tiangGerbang(8.8, 9.4, 2.2);   // patah
  // serpihan puncak yang jatuh
  const puncakJatuh = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.5, 1.1), flat(0x9d9483));
  puncakJatuh.position.set(7.6, 0.25, 8.4);
  puncakJatuh.rotation.set(0.2, 0.7, 0.15);
  g.add(puncakJatuh);

  // ------- pasar tanpa pedagang -------
  const losKosong = (x, z, rot = 0) => {
    const grp = new THREE.Group();
    for (const [dx, dz] of [[-1.4, -1.0], [1.4, -1.0], [-1.4, 1.0], [1.4, 1.0]]) {
      const t = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 2.0, 4), flat(KAYU));
      t.position.set(dx, 1.0, dz);
      grp.add(t);
    }
    // atap miring yang tinggal separuh
    const atap = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 2.6), new THREE.MeshLambertMaterial({ color: 0x6a5636, side: THREE.DoubleSide }));
    atap.rotation.set(-Math.PI / 2.3, 0, 0.12);
    atap.position.set(0, 2.05, 0.1);
    grp.add(atap);
    // kain robek yang tergantung
    const kain = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.0), new THREE.MeshLambertMaterial({ color: KAIN, side: THREE.DoubleSide }));
    kain.position.set(0.8, 1.35, 0.9);
    kain.rotation.z = 0.25;
    grp.add(kain);
    // meja kosong
    const meja = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.12, 1.0), flat(0x5c4526));
    meja.position.set(0, 0.7, 0.2);
    grp.add(meja);
    grp.position.set(x, 0, z);
    grp.rotation.y = rot;
    g.add(grp);
  };
  losKosong(-6.4, -1.6, 0.12);
  losKosong(6.6, -2.2, -0.15);
  losKosong(5.4, 4.2, Math.PI);

  // ------- tiang & batu reruntuhan -------
  for (let i = 0; i < 7; i++) {
    const x = (rnd() - 0.5) * 18;
    const z = -8.4 + rnd() * 3.0;
    const jatuh = rnd() > 0.5;
    const t = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 1.8, 6), flat(BATU));
    if (jatuh) {
      t.rotation.z = Math.PI / 2;
      t.position.set(x, 0.28, z);
    } else {
      t.position.set(x, 0.9, z);
      t.rotation.z = (rnd() - 0.5) * 0.25;
    }
    t.castShadow = true;
    g.add(t);
  }
  for (let i = 0; i < 14; i++) {
    const r = 0.16 + rnd() * 0.3;
    const st = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), flat(rnd() > 0.5 ? BATU : 0x6f6759));
    st.position.set((rnd() - 0.5) * 20, r * 0.7, (rnd() - 0.5) * 22);
    st.rotation.set(rnd(), rnd(), rnd());
    g.add(st);
  }

  // ------- tiang panji tua yang tinggal kain -------
  const panjiTua = (x, z, tinggi) => {
    const tiang = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, tinggi, 5), flat(KAYU));
    tiang.position.set(x, tinggi / 2, z);
    g.add(tiang);
    const kain = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1.6), new THREE.MeshLambertMaterial({ color: 0x8a3a2a, side: THREE.DoubleSide, transparent: true, opacity: 0.85 }));
    kain.position.set(x + 0.42, tinggi - 1.0, z);
    kain.rotation.y = 0.3;
    g.add(kain);
  };
  panjiTua(-4.6, -8.8, 4.4);
  panjiTua(6.8, -8.4, 3.6);

  // ------- asap di kejauhan -------
  for (let i = 0; i < 3; i++) {
    const asap = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4 + i * 1.2, 7.0 + i * 1.6),
      new THREE.MeshBasicMaterial({ color: 0x4a4038, transparent: true, opacity: 0.32, depthWrite: false })
    );
    asap.position.set(-12 + i * 12, asap.geometry.parameters.height / 2 + 1.2, -17 - i * 2);
    g.add(asap);
  }

  // ------- pohon kering -------
  const treeTex = [pixTex(treeSprite(0)), pixTex(treeSprite(1)), pixTex(treeSprite(2))];
  let planted = 0;
  for (let guard = 0; guard < 240 && planted < 9; guard++) {
    const a = rnd() * Math.PI * 2;
    const d = 15 + rnd() * 7;
    const x = Math.cos(a) * d;
    const z = Math.sin(a) * d;
    if (z > 8 && Math.abs(x) < 14) continue;
    const h = 4.6 + rnd() * 2.4;
    const t = billboard(treeTex[planted % 3], h * 0.72, h);
    t.position.set(x, h / 2 - 0.1, z);
    t.renderOrder = 1;
    g.add(t);
    allBB.push(t);
    planted++;
  }

  // ------- cahaya senja berdebu -------
  const amb = new THREE.AmbientLight(0x9a8468, 0.62);
  g.add(amb);
  const senja = new THREE.DirectionalLight(0xffc98a, 0.4);
  senja.position.set(-8, 9, 8);
  g.add(senja);
}


// =====================================================================
//  HUJAN — malam hujan di jalan menuju Trowulan (arena NG+)
//  Lumpur, genangan, pagar bambu, kereta rusak, dan hujan yang tidak berhenti.
//  Kilat dipakai sebagai sumber cahaya: arena ini nyaris tidak punya obor.
// =====================================================================
function buildHujan({ g, rnd, allBB, flameTex, state, camera }) {
  const LUMPUR = 0x3f3a2f;
  const LUMPUR2 = 0x4c4636;
  const AIR = 0x4a5b66;
  const BAMBU = 0x8d8358;
  const KAYU = 0x3f2c1a;
  const TANAH = 0x53492f;

  // ------- tanah basah: lebih gelap dari arena lain -------
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(30, 32),
    new THREE.MeshLambertMaterial({ map: pixTex(groundTile(31), 12), color: 0x585440 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0.02, 0);
  floor.receiveShadow = true;
  g.add(floor);

  // ------- genangan: kecil, gelap, hanya memantulkan langit -------
  for (let i = 0; i < 10; i++) {
    const r = 0.45 + rnd() * 0.95;
    const p = new THREE.Mesh(
      new THREE.CircleGeometry(r, 9),
      new THREE.MeshBasicMaterial({ color: rnd() > 0.5 ? 0x35434d : AIR, transparent: true, opacity: 0.5 })
    );
    p.rotation.x = -Math.PI / 2;
    p.position.set((rnd() - 0.5) * 22, 0.028, (rnd() - 0.5) * 24);
    p.rotation.z = rnd() * 3;
    g.add(p);
  }

  // ------- bekas roda & batu yang menonjol -------
  for (let i = 0; i < 14; i++) {
    const m = new THREE.Mesh(new THREE.CircleGeometry(0.3 + rnd() * 0.7, 6), flat(rnd() > 0.5 ? LUMPUR : LUMPUR2));
    m.rotation.x = -Math.PI / 2;
    m.position.set((rnd() - 0.5) * 26, 0.026, (rnd() - 0.5) * 28);
    g.add(m);
  }

  // ------- pagar bambu rusak di kedua sisi jalan -------
  const pagar = (x, z, rot, panjang) => {
    const grp = new THREE.Group();
    const n = Math.round(panjang / 0.9);
    for (let i = 0; i < n; i++) {
      const h = 1.1 + rnd() * 0.5;
      const t = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.07, h, 4), flat(BAMBU));
      t.position.set(i * 0.9 - panjang / 2, h / 2, (rnd() - 0.5) * 0.12);
      t.rotation.z = (rnd() - 0.5) * 0.14;      // miring: sudah lama berdiri
      grp.add(t);
    }
    const rel = new THREE.Mesh(new THREE.BoxGeometry(panjang, 0.09, 0.09), flat(0x776a45));
    rel.position.set(0, 0.9, 0);
    grp.add(rel);
    grp.position.set(x, 0, z);
    grp.rotation.y = rot;
    g.add(grp);
  };
  pagar(-6.2, -1.0, 0, 9.0);
  pagar(6.2, -1.0, 0, 9.0);
  pagar(-5.4, -8.4, Math.PI / 2, 8.0);

  // ------- kereta rusak: satu roda hilang -------
  const kereta = new THREE.Group();
  const bak = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.5, 1.2), flat(KAYU));
  bak.position.y = 0.75;
  kereta.add(bak);
  for (const [x, z] of [[-1.0, -0.55], [-1.0, 0.55], [1.0, -0.55]]) {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.12, 8), flat(0x4a3c26));
    w.rotation.x = Math.PI / 2;
    w.position.set(x, 0.42, z);
    kereta.add(w);
  }
  const poros = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.2, 4), flat(0x3a2c1a));
  poros.rotation.z = Math.PI / 2;
  poros.position.set(0, 0.42, 0.55);
  kereta.add(poros);
  kereta.position.set(-3.4, 0, -5.6);
  kereta.rotation.y = 0.42;
  kereta.rotation.z = -0.06;                   // miring ke sisi tanpa roda
  g.add(kereta);

  // ------- dua obor saja: hujan memadamkannya lebih cepat -------
  const obor = (x, z) => {
    const tiang = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 2.2, 4), flat(0x33251a));
    tiang.position.set(x, 1.1, z);
    g.add(tiang);
    const light = new THREE.PointLight(0xffb060, 1.0, 11, 2);
    light.position.set(x, 2.5, z);
    g.add(light);
    state.torches.push({ pos: new THREE.Vector3(x, 2.5, z), base: 1.0, light, flame: null, out: false, seed: Math.random() * 6 });
  };
  obor(-7.4, -3.0);
  obor(7.4, -3.0);

  // ------- pohon tanpa daun di kejauhan -------
  const treeTex = [pixTex(treeSprite(2)), pixTex(treeSprite(1))];
  let planted = 0;
  for (let guard = 0; guard < 200 && planted < 7; guard++) {
    const a = rnd() * Math.PI * 2;
    const d = 15 + rnd() * 6;
    const x = Math.cos(a) * d;
    const z = Math.sin(a) * d;
    if (z > 8 && Math.abs(x) < 13) continue;
    const h = 4.4 + rnd() * 2.2;
    const t = billboard(treeTex[planted % 2], h * 0.7, h);
    t.material = t.material.clone();
    t.material.color.setHex(0x6d7a72);          // basah & gelap, bukan hijau siang
    t.position.set(x, h / 2 - 0.1, z);
    t.renderOrder = 1;
    g.add(t);
    allBB.push(t);
    planted++;
  }

  // ================= HUJAN =================
  const N = 900;
  const geo = new THREE.BufferGeometry();
  const arr = new Float32Array(N * 6);
  for (let i = 0; i < N; i++) {
    const x = (Math.random() - 0.5) * 30;
    const y = Math.random() * 13;
    const z = (Math.random() - 0.5) * 30 - 2;
    const len = 0.42 + Math.random() * 0.5;
    const o = i * 6;
    arr[o] = x; arr[o + 1] = y; arr[o + 2] = z;
    arr[o + 3] = x + 0.1; arr[o + 4] = y + len; arr[o + 5] = z + 0.06;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
  const rainMat = new THREE.LineBasicMaterial({ color: 0xbcd2e0, transparent: true, opacity: 0.42 });
  const rain = new THREE.LineSegments(geo, rainMat);
  rain.frustumCulled = false;
  g.add(rain);
  state.rain = { mesh: rain, mat: rainMat, speed: 17 };

  // ================= KILAT =================
  const kilatLight = new THREE.DirectionalLight(0xdfe9ff, 0);
  kilatLight.position.set(6, 14, -8);
  g.add(kilatLight);
  state.kilat = { light: kilatLight, rim: null, hemi: null, timer: 4 + Math.random() * 4, pulse: 0 };

  // ------- cahaya malam hujan: biru, rendah, tanpa matahari -------
  const amb = new THREE.AmbientLight(0x7f93a6, 0.92);
  g.add(amb);
  const bulan = new THREE.DirectionalLight(0xa8c0d4, 0.75);
  bulan.position.set(-7, 11, 7);
  g.add(bulan);
}

// =====================================================================
//  PAREGREG — 1404–1406, SUBUH
//  Perbatasan dua istana: sungai dangkal, jembatan bambu, pematang sawah,
//  dan dua kemah dengan panji yang warnanya hampir sama dalam kabut.
// =====================================================================
function buildParegreg({ g, rnd, allBB, flameTex, state, camera }) {
  const AIR = 0x51646c;
  const LUMPUR = 0x50472f;
  const BAMBU = 0xb0a067;
  const KAYU = 0x513a22;
  const MERAH = 0xab4030;
  const KREM = 0xd8cbb0;

  // ------- lapangan rumput (dipotong dua oleh sungai) -------
  const lawnMat = new THREE.MeshLambertMaterial({ map: pixTex(lawnTile(11), 22), color: 0x9aa07a });
  const lawnUtara = new THREE.Mesh(new THREE.PlaneGeometry(44, 21.0), lawnMat);
  lawnUtara.rotation.x = -Math.PI / 2;
  lawnUtara.position.set(0, 0.006, -11.6);
  lawnUtara.receiveShadow = true;
  g.add(lawnUtara);
  const lawnSelatan = new THREE.Mesh(new THREE.PlaneGeometry(44, 18.2), lawnMat);
  lawnSelatan.rotation.x = -Math.PI / 2;
  lawnSelatan.position.set(0, 0.006, 13.0);
  lawnSelatan.receiveShadow = true;
  g.add(lawnSelatan);

  // ------- pematang sawah (garis tanah rendah) -------
  const dike = (x, z, w, d, rot = 0) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.22, d), flat(0x6a6040));
    m.position.set(x, 0.11, z);
    m.rotation.y = rot;
    m.receiveShadow = true;
    g.add(m);
  };
  for (let i = -2; i <= 2; i++) {
    dike(i * 3.4, 9.4, 3.2, 0.3);
    dike(i * 3.4, 6.0, 3.2, 0.3);
    dike(i * 3.4, -4.2, 3.2, 0.3);
    dike(i * 3.4, -7.6, 3.2, 0.3);
    dike(i * 3.4 - 1.7, 7.7, 0.3, 3.4);
    dike(i * 3.4 - 1.7, -5.9, 0.3, 3.4);
  }

  // ------- sungai dangkal (melintang) -------
  const sungai = new THREE.Mesh(
    new THREE.PlaneGeometry(34, 4.9),
    new THREE.MeshLambertMaterial({ color: AIR })
  );
  sungai.rotation.x = -Math.PI / 2;
  sungai.position.set(0, 0.02, 1.4);
  g.add(sungai);
  // kilau air
  for (let i = 0; i < 22; i++) {
    const gl = new THREE.Mesh(new THREE.PlaneGeometry(0.5 + rnd() * 1.4, 0.06), flat(0x7d949a));
    gl.rotation.x = -Math.PI / 2;
    gl.position.set((rnd() - 0.5) * 30, 0.028, 1.4 + (rnd() - 0.5) * 3.8);
    g.add(gl);
  }
  // tepi sungai berlumpur
  for (const z of [-1.1, 3.9]) {
    const tepi = new THREE.Mesh(new THREE.BoxGeometry(34, 0.2, 0.8), flat(LUMPUR));
    tepi.position.set(0, 0.06, z);
    g.add(tepi);
  }

  // ------- jembatan bambu -------
  const jembatan = (z0, panjang, lebar, x = 0) => {
    const grp = new THREE.Group();
    // gelagar
    for (const dx of [-lebar / 2, lebar / 2]) {
      const gal = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, panjang, 5), flat(KAYU));
      gal.rotation.x = Math.PI / 2;
      gal.position.set(dx, 0.28, 0);
      grp.add(gal);
    }
    // papan bambu
    const n = Math.round(panjang / 0.42);
    for (let i = 0; i < n; i++) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(lebar + 0.3, 0.09, 0.34), flat(i % 2 ? BAMBU : 0x9c8c58));
      p.position.set(0, 0.36, -panjang / 2 + 0.21 + i * (panjang / n));
      p.receiveShadow = true;
      grp.add(p);
    }
    // pagar tali
    for (const dx of [-lebar / 2 - 0.12, lebar / 2 + 0.12]) {
      const tali = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, panjang), flat(0x8a7a52));
      tali.position.set(dx, 1.05, 0);
      grp.add(tali);
      for (let i = 0; i <= 4; i++) {
        const t = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.72, 4), flat(BAMBU));
        t.position.set(dx, 0.72, -panjang / 2 + i * (panjang / 4));
        grp.add(t);
      }
    }
    grp.position.set(x, 0, z0);
    g.add(grp);
  };
  jembatan(1.3, 7.4, 2.6, 0);
  // jembatan rusak di sisi timur (tidak bisa dilewati, hanya penanda)
  jembatan(1.3, 3.2, 1.9, 7.6);

  // ------- tiang panji: dua istana -------
  const benderaBesar = (x, z, warna, warna2, tinggi = 5.0) => {
    const tiang = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, tinggi, 5), flat(KAYU));
    tiang.position.set(x, tinggi / 2, z);
    tiang.castShadow = true;
    g.add(tiang);
    const kain = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.9), new THREE.MeshLambertMaterial({ color: warna, side: THREE.DoubleSide }));
    kain.position.set(x + 0.78, tinggi - 1.15, z);
    g.add(kain);
    const strip = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.28), new THREE.MeshLambertMaterial({ color: warna2, side: THREE.DoubleSide }));
    strip.position.set(x + 0.78, tinggi - 1.15, z + 0.01);
    g.add(strip);
    const ujung = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.34, 4), flat(0xd9c68a));
    ujung.position.set(x, tinggi + 0.14, z);
    g.add(ujung);
  };
  // istana barat (kiri): merah + krem
  benderaBesar(-7.4, -2.2, MERAH, KREM);
  benderaBesar(-8.6, 5.6, MERAH, KREM, 4.2);
  // istana timur (kanan): hitam-merah + merah
  benderaBesar(7.4, -2.2, 0x2f2b30, MERAH);
  benderaBesar(8.6, 5.6, 0x2f2b30, MERAH, 4.2);

  // ------- kemah darurat dua pihak -------
  const kemahKecil = (x, z, warna, rot = 0) => {
    const grp = new THREE.Group();
    for (const [dx, dz] of [[-1.0, -0.8], [1.0, -0.8], [-1.0, 0.8], [1.0, 0.8]]) {
      const t = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.9, 4), flat(BAMBU));
      t.position.set(dx, 0.95, dz);
      grp.add(t);
    }
    const atap = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 1.5, 1.2, 4), new THREE.MeshLambertMaterial({ color: warna }));
    atap.position.set(0, 2.1, 0);
    atap.rotation.y = Math.PI / 4;
    grp.add(atap);
    const dinding = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 1.4), new THREE.MeshLambertMaterial({ color: 0x6a5a3c, side: THREE.DoubleSide }));
    dinding.position.set(0, 0.8, -0.82);
    grp.add(dinding);
    grp.position.set(x, 0, z);
    grp.rotation.y = rot;
    g.add(grp);
  };
  kemahKecil(-6.6, -6.4, 0x8a6a4a, 0.18);
  kemahKecil(6.6, -6.4, 0x5c5a52, -0.18);

  // ------- bambu runcing & tombak tertancap (medan perbatasan) -------
  for (let i = 0; i < 16; i++) {
    const a = rnd() * Math.PI * 2;
    const d = 9.6 + rnd() * 2.0;
    const x = Math.cos(a) * d;
    const z = Math.sin(a) * d * 0.9;
    const h = 1.5 + rnd() * 0.8;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, h, 4), flat(BAMBU));
    pole.position.set(x, h / 2, z);
    pole.rotation.z = (rnd() - 0.5) * 0.2;
    g.add(pole);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.34, 4), flat(0xd8c48a));
    tip.position.set(pole.position.x + pole.rotation.z * h * 0.5, h, z);
    g.add(tip);
  }

  // ------- batu & tunggul -------
  for (let i = 0; i < 10; i++) {
    const r = 0.15 + rnd() * 0.24;
    const st = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), flat(rnd() > 0.5 ? 0x7d7768 : 0x5e594b));
    st.position.set((rnd() - 0.5) * 18, r * 0.7, (rnd() - 0.5) * 20);
    g.add(st);
  }

  // ------- pohon & rumput -------
  const treeTex = [pixTex(treeSprite(0)), pixTex(treeSprite(1)), pixTex(treeSprite(2))];
  let planted = 0;
  for (let guard = 0; guard < 240 && planted < 11; guard++) {
    const a = rnd() * Math.PI * 2;
    const d = 15 + rnd() * 7;
    const x = Math.cos(a) * d;
    const z = Math.sin(a) * d;
    if (z > 8 && Math.abs(x) < 14) continue;
    const h = 5.0 + rnd() * 2.6;
    const t = billboard(treeTex[planted % 3], h * 0.72, h);
    t.position.set(x, h / 2 - 0.1, z);
    t.renderOrder = 1;
    g.add(t);
    allBB.push(t);
    planted++;
  }
  const grassTex = [pixTex(grassSprite(0)), pixTex(grassSprite(1))];
  for (let i = 0; i < 30; i++) {
    const h = 0.45 + rnd() * 0.45;
    const bl = billboard(grassTex[i % 2], h * 0.7, h, 0.92);
    bl.position.set((rnd() - 0.5) * 24, h / 2, (rnd() - 0.5) * 26);
    g.add(bl);
    allBB.push(bl);
  }

  // ------- cahaya subuh -------
  const amb = new THREE.AmbientLight(0x7d8490, 0.62);
  g.add(amb);
  const fajar = new THREE.DirectionalLight(0xffd9a8, 0.32);
  fajar.position.set(6, 10, 10);
  g.add(fajar);
}

// =====================================================================
//  BUBAT — 1357, SIANG
//  Lapangan utara Majapahit: kemah rombongan Sunda, balai bambu tempat
//  perundingan, panji putih-merah, pagar bambu, dan sawah di kejauhan.
// =====================================================================
function buildBubat({ g, rnd, allBB, flameTex, state, camera }) {
  const BAMBU = 0xb7a469;
  const KAYU = 0x5b4126;
  const KAIN = 0xe6ddc6;
  const KAIN2 = 0xcfc4a8;
  const MERAH = 0x8f2f24;
  const RUMPUT = 0x6d7a48;
  const BATU = 0x8d8474;

  // ------- lapangan rumput -------
  const lawn = new THREE.Mesh(
    new THREE.PlaneGeometry(42, 42),
    new THREE.MeshLambertMaterial({ map: pixTex(lawnTile(7), 22) })
  );
  lawn.rotation.x = -Math.PI / 2;
  lawn.position.set(0, 0.006, 0);
  lawn.receiveShadow = true;
  g.add(lawn);

  // ------- tanah yang sudah diinjak banyak orang -------
  for (let i = 0; i < 16; i++) {
    const m = new THREE.Mesh(new THREE.CircleGeometry(0.55 + rnd() * 1.1, 7), flat(i % 3 ? 0x6e6547 : 0x5d553b));
    m.rotation.x = -Math.PI / 2;
    m.position.set((rnd() - 0.5) * 22, 0.012, (rnd() - 0.5) * 24);
    g.add(m);
  }
  // jalan tanah menuju balai
  const path = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 10), flat(0x7a6b4c));
  path.rotation.x = -Math.PI / 2;
  path.position.set(0, 0.014, 1.0);
  g.add(path);

  // ------- gerbang candi bentar kecil (dari sisi Majapahit) -------
  const gate = (x, z) => {
    const blok = new THREE.Mesh(new THREE.BoxGeometry(0.85, 2.2, 0.85), flat(BATU));
    blok.position.set(x, 1.1, z);
    blok.castShadow = true;
    g.add(blok);
    const puncak = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.26, 1.1), flat(0x9d9483));
    puncak.position.set(x, 2.3, z);
    g.add(puncak);
    for (let i = 0; i < 3; i++) {
      const sisa = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.32, 1.15), flat(BATU));
      sisa.position.set(x, 0.18 + i * 0.36, z);
      g.add(sisa);
    }
  };
  gate(-10.8, 8.4);
  gate(10.8, 8.4);

  // ------- balai bambu (tempat perundingan) di utara -------
  const balaiX = 0, balaiZ = -7.4;
  const lantai = new THREE.Mesh(new THREE.BoxGeometry(8.4, 0.42, 5.0), flat(0x7d6442));
  lantai.position.set(balaiX, 0.21, balaiZ);
  lantai.receiveShadow = true;
  g.add(lantai);
  for (const dx of [-3.6, -1.2, 1.2, 3.6]) {
    for (const dz of [-2.0, 2.0]) {
      const tiang = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 2.6, 5), flat(BAMBU));
      tiang.position.set(balaiX + dx, 1.3, balaiZ + dz);
      tiang.castShadow = true;
      g.add(tiang);
    }
  }
  for (const y of [2.5, 2.72]) {
    const balok = new THREE.Mesh(new THREE.BoxGeometry(8.3, 0.1, 4.9), flat(KAYU));
    balok.position.set(balaiX, y, balaiZ);
    g.add(balok);
  }
  // atap rumbia bertingkat
  const atap1 = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 4.9, 1.2, 4), flat(0x5a4a2a));
  atap1.position.set(balaiX, 3.3, balaiZ);
  atap1.rotation.y = Math.PI / 4;
  atap1.castShadow = true;
  g.add(atap1);
  const atap2 = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 3.0, 0.9, 4), flat(0x4a3c22));
  atap2.position.set(balaiX, 4.15, balaiZ);
  atap2.rotation.y = Math.PI / 4;
  g.add(atap2);
  // tikar & bokor di atas balai
  const tikar = new THREE.Mesh(new THREE.PlaneGeometry(5.0, 2.6), flat(0xa89667));
  tikar.rotation.x = -Math.PI / 2;
  tikar.position.set(balaiX, 0.44, balaiZ);
  g.add(tikar);

  // ------- kemah rombongan (kain putih di tiang bambu) -------
  const kemah = (x, z, rot = 0) => {
    const grp = new THREE.Group();
    for (const [dx, dz] of [[-1.3, -1.0], [1.3, -1.0], [-1.3, 1.0], [1.3, 1.0]]) {
      const t = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 2.2, 4), flat(BAMBU));
      t.position.set(dx, 1.1, dz);
      grp.add(t);
    }
    // atap kain putih: limas 4 sisi
    const kanvas = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 1.95, 1.5, 4), new THREE.MeshLambertMaterial({ color: KAIN }));
    kanvas.position.set(0, 2.5, 0);
    kanvas.rotation.y = Math.PI / 4;
    kanvas.castShadow = true;
    grp.add(kanvas);
    // kain penutup belakang & sisi
    const dinding = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 1.9), new THREE.MeshLambertMaterial({ color: KAIN2, side: THREE.DoubleSide }));
    dinding.position.set(0, 1.05, -1.05);
    grp.add(dinding);
    const sisi = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.9), new THREE.MeshLambertMaterial({ color: KAIN, side: THREE.DoubleSide }));
    sisi.position.set(-1.28, 1.05, 0.1);
    sisi.rotation.y = Math.PI / 2;
    grp.add(sisi);
    // peti & periuk
    const peti = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.6, 0.6), flat(0x6b4a2a));
    peti.position.set(1.0, 0.3, 0.8);
    grp.add(peti);
    const periuk = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.32, 0.5, 6), flat(0x7d4326));
    periuk.position.set(-1.0, 0.25, 0.9);
    grp.add(periuk);
    grp.position.set(x, 0, z);
    grp.rotation.y = rot;
    g.add(grp);
  };
  kemah(-6.6, -3.2, 0.22);
  kemah(6.7, -2.6, -0.18);
  kemah(-5.8, -7.8, 0.5);

  // ------- panji putih-merah (umbul-umbul) -------
  const panji = (x, z, warna, tinggi = 4.2) => {
    const tiang = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, tinggi, 5), flat(KAYU));
    tiang.position.set(x, tinggi / 2, z);
    tiang.castShadow = true;
    g.add(tiang);
    for (let i = 0; i < 2; i++) {
      const kain = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.5 - i * 0.35), new THREE.MeshLambertMaterial({ color: warna, side: THREE.DoubleSide }));
      kain.position.set(x + 0.5, tinggi - 0.9 - i * 1.6, z);
      g.add(kain);
    }
    const ujung = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.3, 4), flat(0xd9c68a));
    ujung.position.set(x, tinggi + 0.12, z);
    g.add(ujung);
  };
  panji(-8.6, -6.4, KAIN);
  panji(8.6, -5.8, MERAH);
  panji(-4.6, -9.0, MERAH);
  panji(4.6, -9.0, KAIN);
  panji(-9.4, 2.6, KAIN, 3.6);
  panji(9.4, 2.2, MERAH, 3.6);

  // ------- pagar bambu di sisi -------
  const pagar = (x, z, panjang, rot = 0) => {
    const grp = new THREE.Group();
    for (let i = 0; i < 5; i++) {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.2, 4), flat(BAMBU));
      p.position.set(-panjang / 2 + i * (panjang / 4), 0.6, 0);
      grp.add(p);
    }
    for (const y of [0.5, 0.95]) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(panjang, 0.07, 0.07), flat(0x9c8b58));
      b.position.set(0, y, 0);
      grp.add(b);
    }
    grp.position.set(x, 0, z);
    grp.rotation.y = rot;
    g.add(grp);
  };
  pagar(-9.8, -1.0, 9.0, Math.PI / 2);
  pagar(9.8, -1.0, 9.0, Math.PI / 2);
  pagar(-8.4, 8.4, 6.0, 0.1);
  pagar(8.4, 8.4, 6.0, -0.1);

  // ------- tunggul & batu penanda -------
  for (let i = 0; i < 10; i++) {
    const r = 0.16 + rnd() * 0.26;
    const st = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), flat(rnd() > 0.5 ? BATU : 0x6f6759));
    st.position.set((rnd() - 0.5) * 18, r * 0.7, (rnd() - 0.5) * 20);
    st.rotation.set(rnd(), rnd(), rnd());
    st.castShadow = true;
    g.add(st);
  }

  // ------- sawah di kejauhan (di luar pagar) -------
  const paddy = new THREE.Mesh(new THREE.PlaneGeometry(60, 26), new THREE.MeshLambertMaterial({ map: pixTex(groundTile(33), 20), color: 0x8e9a68 }));
  paddy.rotation.x = -Math.PI / 2;
  paddy.position.set(0, -0.02, 26);
  g.add(paddy);

  // ------- pohon & rumput -------
  const treeTex = [pixTex(treeSprite(0)), pixTex(treeSprite(1)), pixTex(treeSprite(2))];
  let planted = 0;
  for (let guard = 0; guard < 240 && planted < 12; guard++) {
    const a = rnd() * Math.PI * 2;
    const d = 15 + rnd() * 7;
    const x = Math.cos(a) * d;
    const z = Math.sin(a) * d;
    if (z > 8 && Math.abs(x) < 14) continue;
    const h = 5.2 + rnd() * 2.6;
    const t = billboard(treeTex[planted % 3], h * 0.72, h);
    t.position.set(x, h / 2 - 0.1, z);
    t.renderOrder = 1;
    g.add(t);
    allBB.push(t);
    planted++;
  }
  const grassTex = [pixTex(grassSprite(0)), pixTex(grassSprite(1))];
  for (let i = 0; i < 34; i++) {
    const h = 0.45 + rnd() * 0.5;
    const bl = billboard(grassTex[i % 2], h * 0.7, h, 0.92);
    bl.position.set((rnd() - 0.5) * 24, h / 2, (rnd() - 0.5) * 26);
    g.add(bl);
    allBB.push(bl);
  }
  // rumpun ilalang tinggi di tepi
  for (let i = 0; i < 8; i++) {
    const h = 1.1 + rnd() * 0.6;
    const bl = billboard(grassTex[i % 2], h * 0.7, h, 0.95);
    bl.position.set((rnd() - 0.5) * 22, h / 2, -11.0 - rnd() * 2.5);
    g.add(bl);
    allBB.push(bl);
  }

  // ------- cahaya siang pucat -------
  const amb = new THREE.AmbientLight(0x9c9a86, 0.6);
  g.add(amb);
  const skylight = new THREE.DirectionalLight(0xffe6c0, 0.45);
  skylight.position.set(-6, 14, 6);
  g.add(skylight);
}

// =====================================================================
//  ISTANA TROWULAN — 1319, MALAM
//  Halaman pendopo: lantai bata, tiang kayu, atap sirap, gapura candi
//  bentar, arca dwarapala, dan bara yang belum padam.
// =====================================================================
function buildIstana({ g, rnd, allBB, flameTex, state, camera }) {
  const BATA = 0x8e4634;
  const BATA2 = 0x6f3527;
  const KAYU = 0x54381f;
  const KAYU2 = 0x33220f;
  const ATAP = 0x2f2118;

  // ------- halaman berbata -------
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(26, 30),
    new THREE.MeshLambertMaterial({ map: pixTex(brickTile(9), 9), color: 0x9a8c80 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0.02, 0);
  floor.receiveShadow = true;
  g.add(floor);

  // bercak tanah & jelaga
  for (let i = 0; i < 18; i++) {
    const m = new THREE.Mesh(new THREE.CircleGeometry(0.6 + rnd() * 1.8, 6), flat(i % 3 ? 0x2a2018 : 0x1d1612));
    m.rotation.x = -Math.PI / 2;
    m.position.set((rnd() - 0.5) * 24, 0.014, (rnd() - 0.5) * 28);
    g.add(m);
  }

  // ------- pendopo (bale terbuka) di utara -------
  const base = new THREE.Mesh(new THREE.BoxGeometry(13, 0.5, 7.6), flat(BATA2));
  base.position.set(0, 0.25, -6.4);
  base.castShadow = true; base.receiveShadow = true;
  g.add(base);
  // undakan depan
  for (let i = 0; i < 3; i++) {
    const st = new THREE.Mesh(new THREE.BoxGeometry(5.2 - i * 0.2, 0.17, 0.7), flat(i % 2 ? BATA : BATA2));
    st.position.set(0, 0.09 + i * 0.17, -2.2 + i * 0.62);
    g.add(st);
  }
  // tiang saka guru (4) + tiang tepi
  const pillar = (x, z) => {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.22, 4.1, 6), flat(KAYU));
    p.position.set(x, 2.55, z);
    p.castShadow = true;
    g.add(p);
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.22, 6), flat(0x6a5136));
    foot.position.set(x, 0.6, z);
    g.add(foot);
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.23, 0.12, 6), flat(0xb08a3a));
    ring.position.set(x, 4.2, z);
    g.add(ring);
    return p;
  };
  [[-4.6, -8.6], [4.6, -8.6], [-4.6, -4.4], [4.6, -4.4]].forEach(([x, z]) => pillar(x, z));
  [[-1.6, -4.4], [1.6, -4.4]].forEach(([x, z]) => pillar(x, z));

  // atap sirap bertingkat (joglo: dua lapis limas)
  const roofMesh = (rTop, rBot, h, y) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, h, 4), flat(ATAP));
    m.position.set(0, y, -6.4);
    m.rotation.y = Math.PI / 4;
    m.castShadow = true;
    g.add(m);
    return m;
  };
  // lapis bawah (lebar) + tepi emas
  roofMesh(5.9, 9.1, 1.05, 4.95);
  const eave1 = new THREE.Mesh(new THREE.CylinderGeometry(9.25, 9.25, 0.1, 4), flat(0xb08a3a));
  eave1.position.set(0, 4.44, -6.4);
  eave1.rotation.y = Math.PI / 4;
  g.add(eave1);
  // lapis atas + tepi emas
  roofMesh(2.3, 5.9, 1.0, 5.95);
  const eave2 = new THREE.Mesh(new THREE.CylinderGeometry(6.0, 6.0, 0.09, 4), flat(0xb08a3a));
  eave2.position.set(0, 5.46, -6.4);
  eave2.rotation.y = Math.PI / 4;
  g.add(eave2);
  // puncak atap (murda)
  const peak = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.2, 4), flat(0x8a6a2a));
  peak.position.set(0, 6.95, -6.4);
  peak.rotation.y = Math.PI / 4;
  g.add(peak);

  // pembatas belakang pendopo (dinding kayu berukir)
  const back = new THREE.Mesh(new THREE.BoxGeometry(11.2, 2.0, 0.22), flat(KAYU2));
  back.position.set(0, 1.5, -9.4);
  g.add(back);
  for (let i = 0; i < 7; i++) {
    const panel = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.5, 0.06), flat(0x6a4a26));
    panel.position.set(-4.8 + i * 1.6, 1.5, -9.26);
    g.add(panel);
  }
  // singgasana sederhana
  const seat = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.5, 1.2), flat(0x7a5a30));
  seat.position.set(0, 0.75, -8.4);
  g.add(seat);
  const seatBack = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.4, 0.18), flat(0x8a6a35));
  seatBack.position.set(0, 1.5, -8.95);
  g.add(seatBack);

  // ------- gapura candi bentar (pintu masuk selatan) -------
  const gateSide = (x) => {
    const grp = new THREE.Group();
    for (let i = 0; i < 5; i++) {
      const w = 1.5 - i * 0.22;
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, 0.62, 1.0), flat(i % 2 ? BATA : BATA2));
      b.position.set(0, 0.31 + i * 0.62, 0);
      b.castShadow = true;
      grp.add(b);
    }
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.7, 4), flat(0x8a6a2a));
    cap.position.y = 3.4;
    grp.add(cap);
    grp.position.set(x, 0, 10.6);
    g.add(grp);
  };
  gateSide(-3.4);
  gateSide(3.4);

  // ------- arca dwarapala di kiri-kanan tangga -------
  const statue = (x) => {
    const grp = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.7, 0.9), flat(0x5a5248));
    body.position.y = 1.1;
    grp.add(body);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.62, 0.7), flat(0x6a6258));
    head.position.y = 2.25;
    grp.add(head);
    const crown = new THREE.Mesh(new THREE.ConeGeometry(0.44, 0.5, 4), flat(0x7a7268));
    crown.position.y = 2.7;
    grp.add(crown);
    const shoulder = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.34, 0.86), flat(0x5f574d));
    shoulder.position.y = 1.78;
    grp.add(shoulder);
    const armL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.7, 0.24), flat(0x57504a));
    armL.position.set(-0.62, 1.36, 0.05);
    grp.add(armL);
    const armR = armL.clone();
    armR.position.x = 0.62;
    grp.add(armR);
    const club = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 1.6, 5), flat(0x4a423a));
    club.position.set(0.7, 1.3, 0.1);
    club.rotation.z = 0.2;
    grp.add(club);
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.4, 1.3), flat(0x3a332c));
    plinth.position.y = 0.2;
    grp.add(plinth);
    grp.position.set(x, 0, -1.6);
    g.add(grp);
  };
  statue(-4.2);
  statue(4.2);

  // ------- tembok keliling -------
  const wallTex = pixTex(brickTile(4));
  const wallSeg = (w, d, x, z) => {
    const t = wallTex.clone();
    t.needsUpdate = true;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(Math.max(1, Math.max(w, d) / 2.0), 1.2);
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, 2.3, d), new THREE.MeshLambertMaterial({ map: t }));
    m.position.set(x, 1.15, z);
    m.castShadow = true; m.receiveShadow = true;
    g.add(m);
  };
  wallSeg(20, 0.7, 0, -11.2);
  wallSeg(0.7, 22, -10.2, -1);
  wallSeg(0.7, 22, 10.2, -1);

  // ------- umbul-umbul (bendera panjang) -------
  const flag = (x, z, col) => {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 4.2, 4), flat(KAYU));
    pole.position.set(x, 2.1, z);
    g.add(pole);
    for (let i = 0; i < 3; i++) {
      const c = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.9), new THREE.MeshLambertMaterial({ color: col, side: THREE.DoubleSide }));
      c.position.set(x + 0.3, 3.5 - i * 0.95, z);
      g.add(c);
    }
  };
  flag(-8.6, -2.0, 0x9a2a1c);
  flag(8.6, -2.0, 0xe6b93c);
  flag(-8.6, 6.4, 0x9a2a1c);
  flag(8.6, 6.4, 0xe6b93c);

  // ------- bara & kerusakan (sisa serangan) -------
  const ember = (x, z, r = 0.8) => {
    const pit = new THREE.Mesh(new THREE.CircleGeometry(r, 8), flat(0x1a1310));
    pit.rotation.x = -Math.PI / 2;
    pit.position.set(x, 0.02, z);
    g.add(pit);
    const fl = billboard(flameTex[1], 0.6, 0.8);
    fl.position.set(x, 0.4, z);
    fl.renderOrder = 3;
    g.add(fl);
    const li = new THREE.PointLight(0xff7a24, 1.2, 7, 2);
    li.position.set(x, 0.7, z);
    g.add(li);
    state.torches.push({ flame: fl, light: li, base: 1.2, seed: x + z, pos: new THREE.Vector3(x, 0.7, z), out: false });
  };
  ember(-5.6, 3.2, 0.7);
  ember(5.2, 1.4, 0.6);

  // ------- obor di tiang halaman -------
  const torchPos = [[-7.4, -3.0], [7.4, -3.0], [-6.6, 8.6], [6.6, 8.6], [-2.6, 5.0], [2.6, 5.0]];
  addTorches({ g, flameTex, state, torchPos, y: 2.4 });

  // ------- asem tua di luar tembok (pengisi latar) -------
  const treeTex = [pixTex(treeSprite(0)), pixTex(treeSprite(1)), pixTex(treeSprite(2))];
  let planted = 0;
  for (let guard = 0; guard < 200 && planted < 7; guard++) {
    const a = rnd() * Math.PI * 2;
    const d = 15 + rnd() * 5;
    const x = Math.cos(a) * d;
    const z = Math.sin(a) * d;
    if (z > 9 && Math.abs(x) < 13) continue;
    const h = 5.4 + rnd() * 2.2;
    const t = billboard(treeTex[planted % 3], h * 0.72, h);
    t.position.set(x, h / 2 - 0.1, z);
    t.renderOrder = 1;
    g.add(t);
    allBB.push(t);
    planted++;
  }

  const amb = new THREE.AmbientLight(0x4a3a3c, 0.34);
  g.add(amb);
}

// =====================================================================
//  BENTENG PEJARAKAN (LAMAJANG) — 1316
//  Benteng darurat Nambi: pagar bambu runcing, parit, menara pengawas,
//  tenda pasukan, dan gapura yang sudah rusak sebelum perang dimulai.
// =====================================================================
function buildPejarakan({ g, rnd, allBB, flameTex, state, camera }) {
  const TANAH = 0x6a5236;
  const BAMBU = 0xb0995f;
  const BAMBU2 = 0x8c7748;
  const KAYU = 0x4b3520;
  const KAIN = 0x8a6a3c;

  // ------- tanah berlumpur + abu -------
  for (let i = 0; i < 26; i++) {
    const m = new THREE.Mesh(new THREE.CircleGeometry(0.7 + rnd() * 2.4, 7), flat(i % 3 ? 0x4e3a26 : 0x3f2f20));
    m.rotation.x = -Math.PI / 2;
    m.position.set((rnd() - 0.5) * 26, 0.012, (rnd() - 0.5) * 28);
    g.add(m);
  }
  // genangan air parit yang meluap ke dalam
  [[-6.4, 3.4, 4.0, 1.8], [5.8, -1.2, 3.4, 1.6]].forEach(([x, z, w, d]) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, d),
      new THREE.MeshLambertMaterial({ color: 0x2a3a34, transparent: true, opacity: 0.85 })
    );
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, 0.03, z);
    g.add(m);
  });

  // ------- pagar bambu runcing (utara & samping) -------
  const spike = (x, z, h, rot = 0) => {
    const grp = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, h, 5), flat(rnd() > 0.5 ? BAMBU : BAMBU2));
    pole.position.y = h / 2;
    grp.add(pole);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.5, 5), flat(0xd8c48a));
    tip.position.y = h + 0.2;
    grp.add(tip);
    grp.position.set(x, 0, z);
    grp.rotation.y = rot;
    grp.rotation.z = (rnd() - 0.5) * 0.1;
    g.add(grp);
    return grp;
  };
  let px = -10.4;
  while (px < 10.5) {
    if (Math.abs(px) > 1.6) spike(px + (rnd() - 0.5) * 0.3, -10.1 + (rnd() - 0.5) * 0.25, 2.1 + rnd() * 0.7);
    px += 0.62;
  }
  for (let z = -9.4; z < 9.6; z += 0.66) {
    spike(-10.3 + (rnd() - 0.5) * 0.2, z, 1.8 + rnd() * 0.6);
    spike(10.3 + (rnd() - 0.5) * 0.2, z, 1.8 + rnd() * 0.6);
  }
  // ikat rotan melintang pada pagar
  for (let i = 0; i < 6; i++) {
    const band = new THREE.Mesh(new THREE.BoxGeometry(19, 0.08, 0.08), flat(0x6a4a26));
    band.position.set(0, 0.7 + i * 0.32, -10.05);
    g.add(band);
  }

  // ------- gapura rusak (tengah utara) -------
  [[-1.5, 1], [1.5, 1]].forEach(([x]) => {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.34, 3.0, 0.34), flat(KAYU));
    post.position.set(x, 1.5, -10.0);
    post.castShadow = true;
    g.add(post);
  });
  const beam = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.3, 0.34), flat(0x3a2818));
  beam.position.set(-0.3, 2.85, -10.0);
  beam.rotation.z = 0.16;                     // ambruk ke satu sisi
  g.add(beam);
  const beam2 = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.22, 0.3), flat(0x33220f));
  beam2.position.set(1.9, 0.9, -9.6);
  beam2.rotation.z = -0.5;
  beam2.rotation.y = 0.3;
  g.add(beam2);

  // ------- menara pengawas (tempat pemanah) -------
  const tower = (x, z, h = 3.15) => {
    const grp = new THREE.Group();
    [[-0.6, -0.6], [0.6, -0.6], [-0.6, 0.6], [0.6, 0.6]].forEach(([dx, dz]) => {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.13, h, 5), flat(KAYU));
      p.position.set(dx, h / 2, dz);
      p.rotation.z = dx * 0.06;
      p.rotation.x = -dz * 0.06;
      grp.add(p);
    });
    // penguat silang agar tiang tidak terlihat melayang
    [[0, 0.6], [0, -0.6]].forEach(([bx, bz]) => {
      const br = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.09, 0.09), flat(0x6a4f2c));
      br.position.set(bx, h * 0.55, bz);
      br.rotation.z = 0.5;
      grp.add(br);
      const br2 = br.clone();
      br2.rotation.z = -0.5;
      grp.add(br2);
    });
    for (let y = 0.5; y < h; y += 0.75) {
      const ring = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.06, 0.06), flat(0x8a7a52));
      ring.position.set(0, y, 0.6);
      grp.add(ring);
      const ring2 = ring.clone();
      ring2.position.z = -0.6;
      grp.add(ring2);
    }
    const deck = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.14, 1.9), flat(0x7a6234));
    deck.position.y = h;
    deck.castShadow = true;
    grp.add(deck);
    // pagar dek
    const rail = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.32, 0.08), flat(BAMBU2));
    rail.position.set(0, h + 0.24, 0.9);
    grp.add(rail);
    // tangga
    for (let i = 0; i < 5; i++) {
      const st = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.08, 0.14), flat(0x6a4f2c));
      st.position.set(-0.95, 0.4 + i * 0.55, 0.2);
      grp.add(st);
    }
    grp.position.set(x, 0, z);
    g.add(grp);
  };
  tower(-4.4, -7.9);
  tower(4.4, -7.9);

  // ------- tenda pasukan -------
  const tent = (x, z, rot = 0) => {
    const grp = new THREE.Group();
    const body = new THREE.Mesh(new THREE.ConeGeometry(1.15, 1.5, 4), flat(KAIN));
    body.position.y = 0.75;
    body.rotation.y = Math.PI / 4;
    body.castShadow = true;
    grp.add(body);
    const stripe = new THREE.Mesh(new THREE.ConeGeometry(1.17, 0.26, 4), flat(0x6b4a26));
    stripe.position.y = 1.3;
    stripe.rotation.y = Math.PI / 4;
    grp.add(stripe);
    // pintu tenda: segitiga gelap menghadap ke dalam benteng
    const door = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.95), flat(0x140f0a));
    door.position.set(0, 0.48, 0.62);
    door.rotation.x = -0.18;
    grp.add(door);
    // tiang & ikat
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.55, 4), flat(KAYU));
    pole.position.y = 1.62;
    grp.add(pole);
    const ropeL = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.5, 3), flat(0x8a7a52));
    ropeL.position.set(-0.75, 0.7, 0.9);
    ropeL.rotation.z = 0.9;
    grp.add(ropeL);
    grp.position.set(x, 0, z);
    grp.rotation.y = rot;
    g.add(grp);
  };
  tent(-6.9, 7.1, 0.3);
  tent(6.9, 7.4, -0.4);
  tent(-7.6, -2.2, 1.1);

  // ------- karung, drum, dan tumpukan tombak -------
  for (let i = 0; i < 9; i++) {
    const sack = new THREE.Mesh(new THREE.SphereGeometry(0.28 + rnd() * 0.1, 5, 4), flat(0xa08a52));
    sack.scale.y = 0.75;
    sack.position.set((rnd() - 0.5) * 15, 0.24, 4.4 + rnd() * 4.2);
    sack.castShadow = true;
    g.add(sack);
  }
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.9, 8), flat(0x5c3a20));
  drum.position.set(4.4, 0.45, 5.6);
  drum.castShadow = true;
  g.add(drum);
  const drumTop = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.06, 8), flat(0xd8c9a4));
  drumTop.position.set(4.4, 0.93, 5.6);
  g.add(drumTop);

  // rak tombak (dua palang rendah) + tombak bersandar
  const rack = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.1, 0.1), flat(0x5a3f24));
  rack.position.set(-3.0, 0.85, 6.05);
  g.add(rack);
  const rack2 = rack.clone();
  rack2.position.y = 0.35;
  g.add(rack2);
  for (let i = 0; i < 6; i++) {
    const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 2.3, 4), flat(0x7a5228));
    sp.position.set(-3.2 + i * 0.16, 1.1, 6.4 - i * 0.1);
    sp.rotation.z = 0.24 + i * 0.02;
    sp.rotation.x = -0.1;
    g.add(sp);
  }

  // ------- pohon di luar benteng -------
  const treeTex = [pixTex(treeSprite(0)), pixTex(treeSprite(1)), pixTex(treeSprite(2))];
  let planted = 0;
  for (let guard = 0; guard < 240 && planted < 9; guard++) {
    const a = rnd() * Math.PI * 2;
    const d = 16 + rnd() * 6;
    const x = Math.cos(a) * d;
    const z = Math.sin(a) * d;
    if (z > 9 && Math.abs(x) < 13) continue;
    const h = 5.2 + rnd() * 2.6;
    const t = billboard(treeTex[planted % 3], h * 0.72, h);
    t.position.set(x, h / 2 - 0.1, z);
    t.renderOrder = 1;
    g.add(t);
    allBB.push(t);
    planted++;
  }
  const grassTex = [pixTex(grassSprite(0)), pixTex(grassSprite(1))];
  for (let i = 0; i < 22; i++) {
    const h = 0.4 + rnd() * 0.35;
    const bl = billboard(grassTex[i % 2], h * 0.7, h, 0.9);
    bl.position.set((rnd() - 0.5) * 24, h / 2, (rnd() - 0.5) * 26);
    g.add(bl);
    allBB.push(bl);
  }

  // ------- obor -------
  const torchPos = [[-8.2, -8.4], [8.2, -8.4], [-9.4, 0.6], [9.4, 0.4], [-4.6, 9.4], [4.6, 9.4]];
  addTorches({ g, flameTex, state, torchPos, y: 2.5 });

  // ------- bara unggun di tengah -------
  const firePit = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.1, 0.16, 8), flat(0x2a2119));
  firePit.position.set(2.4, 0.08, 0.6);
  g.add(firePit);
  const campFlame = billboard(flameTex[1], 0.7, 0.95);
  campFlame.position.set(2.4, 0.55, 0.6);
  campFlame.renderOrder = 3;
  g.add(campFlame);
  const campLight = new THREE.PointLight(0xff7a24, 1.8, 8, 2);
  campLight.position.set(2.4, 0.9, 0.6);
  g.add(campLight);
  state.torches.push({ flame: campFlame, light: campLight, base: 1.8, seed: 9.3, pos: new THREE.Vector3(2.4, 0.9, 0.6), out: false });

  const amb = new THREE.AmbientLight(0x54483a, 0.3);
  g.add(amb);
}

function addTorches({ g, flameTex, state, torchPos, y, post = true }) {
  torchPos.forEach(([x, z], i) => {
    if (post) {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 2.2, 5), flat(0x2e2419));
      p.position.set(x, 1.1, z);
      g.add(p);
    }
    const flame = billboard(flameTex[0], 0.46, 0.62);
    flame.position.set(x, y, z);
    flame.renderOrder = 3;
    g.add(flame);
    const light = new THREE.PointLight(0xff8a2b, 1.5, 9.5, 2);
    light.position.set(x, y, z);
    g.add(light);
    state.torches.push({ flame, light, base: 1.5, seed: i * 2.1, pos: new THREE.Vector3(x, y, z), out: false });
  });
}

// PRNG deterministik
export function mulberry(seed) {
  let a = seed;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// kompatibilitas lama
export const ARENA_RADIUS = 15.5;
export function clampToArena(p, radius = ARENA_RADIUS) {
  const d = Math.hypot(p.x, p.z);
  if (d > radius) { const k = radius / d; p.x *= k; p.z *= k; return true; }
  return false;
}
