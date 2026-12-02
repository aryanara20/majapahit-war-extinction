// src/characters.js — karakter 2.5D PIXEL
// Badan karakter = sprite piksel (billboard) di dalam dunia 3D low-poly.
// Efeknya seperti konsep: gambar piksel tajam, tapi bisa bergerak bebas di arena 3D.
import * as THREE from 'three';
import { bindThree, frameTexture, SPRITE_ASPECT, RIDER_W, RIDER_H, KITS } from './sprites.js';

bindThree(THREE);

export const PALETTE = KITS;

const SPRITE_H = 2.18;                       // tinggi karakter di dunia (unit)
const SPRITE_W = SPRITE_H * SPRITE_ASPECT;   // lebarnya mengikuti rasio kanvas

let CAMERA = null;
export function setCamera(cam) { CAMERA = cam; }

/** semua jenis musuh yang dianggap bos (diskalakan lebih besar, punya fase 2) — dipakai Enemy juga */
export const BOSS_TYPES = new Set([
  'boss', 'yuanboss', 'ranggalawe', 'nambi', 'kuti', 'ksadeng', 'tandang', 'komandan', 'terakhir',
]);

// bayangan bulat di bawah kaki (tanpa tekstur gambar)
let shadowTex = null;
function getShadowTex() {
  if (shadowTex) return shadowTex;
  const c = document.createElement('canvas');
  c.width = c.height = 32;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(16, 16, 2, 16, 16, 15);
  grd.addColorStop(0, 'rgba(0,0,0,0.55)');
  grd.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 32, 32);
  shadowTex = new THREE.CanvasTexture(c);
  return shadowTex;
}

// Geometri bidang dibagi antar karakter (ukurannya hanya beberapa varian).
// Material tetap per karakter karena warnanya dianimasikan (kilat kena pukul, fase 2 bos).
const geoCache = new Map();
function planeGeo(w, h) {
  const key = `${w.toFixed(3)}x${h.toFixed(3)}`;
  let g = geoCache.get(key);
  if (!g) { g = new THREE.PlaneGeometry(w, h); geoCache.set(key, g); }
  return g;
}

/** Buang sumber daya GPU milik satu karakter (material; geometri dibagi, tetap hidup). */
export function disposeFighter(f) {
  if (!f) return;
  if (f.material) f.material.dispose();
  if (f.shadow && f.shadow.material) f.shadow.material.dispose();
}

/**
 * Bangun karakter. API sama seperti versi kotak supaya kode lain tidak perlu diubah.
 * @param {'player'|'soldier'|'archer'|'boss'} type
 */
export function buildFighter(type) {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  const mat = new THREE.MeshBasicMaterial({
    map: frameTexture(type, 'idle'),
    transparent: false,
    alphaTest: 0.5,
    toneMapped: false,
  });

  // kuda memakai kanvas lebih lebar → rasio sendiri
  const isHorse = type === 'horse';
  const w = isHorse ? SPRITE_H * (RIDER_W / RIDER_H) : SPRITE_W;
  const h = isHorse ? SPRITE_H : SPRITE_H;
  const sprite = new THREE.Mesh(planeGeo(w, h), mat);
  sprite.position.y = h / 2 - 0.04;
  sprite.renderOrder = 2;
  body.add(sprite);

  const shadow = new THREE.Mesh(
    planeGeo(type === 'horse' ? 1.9 : 1.15, type === 'horse' ? 0.72 : 0.55),
    new THREE.MeshBasicMaterial({ map: getShadowTex(), transparent: true, depthWrite: false, toneMapped: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.02;
  root.add(shadow);

  const isBoss = BOSS_TYPES.has(type);     // sebelumnya hanya 3 bos pertama yang diperbesar
  if (isBoss) {
    root.scale.setScalar(1.22);
  } else if (type === 'horse') {
    root.scale.setScalar(1.06);
  }

  const f = {
    root, body, sprite, material: mat, shadow,
    torso: body, head: body, armL: body, armR: body, legL: body, legR: body, weapon: null,
    type, frame: 'idle', baseColor: new THREE.Color(0xffffff),
  };
  return f;
}

const _tmpColor = new THREE.Color();

/**
 * Animasi: pilih frame piksel sesuai state.
 * state: {t, walk, attack, attackType, block, dead, deadT, flashHit}
 */
export function poseFighter(f, state) {
  const t = state.t || 0;
  const walk = state.walk || 0;
  const atk = state.attack;

  // ---- pilih frame ----
  let frame = 'idle';
  if (state.dead) {
    frame = 'hit';
  } else if (atk !== null && atk !== undefined) {
    if (atk < 0.42) frame = 'windup';
    else if (atk < 0.74) frame = 'swing';
    else frame = 'follow';
  } else if (state.block) {
    frame = 'block';
  } else if (state.flashHit > 0.35) {
    frame = 'hit';
  } else if (walk > 0.28) {
    frame = Math.floor(t * 7) % 2 ? 'walkA' : 'walkB';
  } else {
    frame = Math.floor(t * 1.6) % 2 ? 'idle2' : 'idle';
  }
  if (frame !== f.frame) {
    f.frame = frame;
    f.material.map = frameTexture(f.type, frame);
    f.material.needsUpdate = true;
  }

  // ---- hadap kamera (Y-billboard) ----
  if (CAMERA) {
    const yaw = Math.atan2(CAMERA.position.x - f.root.position.x, CAMERA.position.z - f.root.position.z);
    f.body.rotation.y = yaw - f.root.rotation.y;

    // kalau terlalu dekat kamera, pudarkan supaya tidak menutupi seluruh layar
    const d = CAMERA.position.distanceTo(f.root.position);
    const o = Math.max(0, Math.min(1, (d - 2.9) / 3.1));
    f.material.transparent = o < 0.99;
    f.material.opacity = o;
    f.sprite.visible = o > 0.04;
  }

  // ---- tumbang ----
  if (state.dead) {
    const k = Math.min(1, (state.deadT || 0) * 2.6);
    f.body.rotation.z = k * 1.35;
    f.body.position.y = -k * 0.18;
    if (f.shadow) f.shadow.material.opacity = 1 - k * 0.6;
  } else {
    f.body.rotation.z *= 0.8;
    f.body.position.y = Math.abs(Math.sin(t * 7)) * 0.03 * walk; // langkah naik-turun
  }

  // ---- napas halus saat diam ----
  if (!state.dead && walk < 0.2 && (atk === null || atk === undefined) && !state.block) {
    f.body.position.y += Math.sin(t * 2.1) * 0.012;
  }

}
