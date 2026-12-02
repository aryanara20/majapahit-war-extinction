// src/game.js — alur arena: dialog → gelombang → duel, sebelas arena + selingan NG+
import * as THREE from 'three';
import { buildArena } from './world.js';
import { Player } from './player.js';
import { Enemy, separationFor, shareAllies } from './enemy.js';
import { Dialogue } from './dialogue.js';
import { Sfx } from './audio.js';
import { setCamera } from './characters.js';
import { Cutscene } from './cutscene.js';
import { Court } from './court.js';
import { WarMap } from './map.js';
import { NightWatch } from './guard.js';
import { Karta } from './karta.js';
import { Protokol } from './protokol.js';
import { Surat } from './surat.js';
import { Arsip } from './arsip.js';
import { Ringkasan } from './ringkasan.js';
import { Kronik } from './kronik.js';
import { Teater } from './teater.js';
import { NG_QUOTES, NG_HUJAN, NG_TITLE, ngPrologue } from './ngplus.js';
import { Build } from './build.js';
import { Ally } from './ally.js';
import { markChapter, markRun, markFinished, loadProgress } from './progress.js';
import { t, toggleLang, LANG } from './i18n.js';
import { RUN_ABORTED } from './runabort.js';

/** tekstur noda darah 16×16 (deterministik) untuk decal di tanah saat musuh tumbang */
function decalTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 16;
  const g = c.getContext('2d');
  let seed = 7;
  const r = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  for (let i = 0; i < 46; i++) {
    const x = 8 + (r() - 0.5) * 12, y = 8 + (r() - 0.5) * 12;
    const d = Math.hypot(x - 8, y - 8);
    if (d > 7.5 || (d > 4 && r() < 0.55)) continue;
    g.fillStyle = r() < 0.3 ? '#5a0c08' : '#7a1410';
    g.fillRect(Math.floor(x), Math.floor(y), 1, 1);
  }
  const t = new THREE.CanvasTexture(c);
  t.magFilter = t.minFilter = THREE.NearestFilter;
  t.generateMipmaps = false;
  return t;
}

// --- sumber daya bersama untuk partikel darah/kilatan (satu geometri, material per warna) ---
const _burstGeo = new THREE.BoxGeometry(0.07, 0.07, 0.07);
const _burstMats = new Map();
function burstMat(color) {
  let m = _burstMats.get(color);
  if (!m) { m = new THREE.MeshBasicMaterial({ color }); _burstMats.set(color, m); }
  return m;
}
// --- vektor sementara (tidak dialokasikan tiap frame) ---
const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _v3 = new THREE.Vector3();

// ---------------------------------------------------------------------------
// Data arena: semua posisi memakai koordinat dunia (x, y, z)
// ---------------------------------------------------------------------------
const WAVES = {
  hutan: [
    {
      tension: 1,
      spawn: [['soldier', 0], ['soldier', 2.2], ['soldier', -2.4]],
      enterDelay: 0.35,
    },
    {
      tension: 2,
      scene: 'wave2',
      spawn: [['soldier', 0.6], ['soldier', 1.9], ['soldier', -1.7], ['archer', 3.4]],
      enterDelay: 0.45,
    },
  ],
  gerbang: [
    {
      tension: 2,
      scene: 'kediriWave2',
      spawn: [
        ['soldier', { x: -2.6, z: -8.2 }],
        ['soldier', { x: 0, z: -7.6 }],
        ['soldier', { x: 2.6, z: -8.2 }],
        ['soldier', { x: 0.2, z: -9.0 }],
      ],
      enterDelay: 0.3,
    },
    {
      tension: 3,
      spawn: [
        ['archer', { x: -4.2, y: 3.4, z: -9.0, onWall: true, wallTime: 9 }],
        ['archer', { x: 4.2, y: 3.4, z: -9.0, onWall: true, wallTime: 9 }],
        ['soldier', { x: -1.6, z: -7.4 }],
        ['soldier', { x: 1.6, z: -7.4 }],
        ['soldier', { x: 0, z: -6.4 }],
      ],
      enterDelay: 0.3,
    },
  ],
  sawah: [
    {
      tension: 2,
      spawn: [
        ['rebel', { x: -2.8, z: -8.6 }],
        ['rebel', { x: 0.4, z: -9.4 }],
        ['rebel', { x: 3.0, z: -8.2 }],
        ['archer', { x: 4.6, y: 3.4, z: -7.2, onWall: true, wallTime: 99 }],
      ],
      enterDelay: 0.35,
    },
    {
      tension: 3,
      scene: 'sawahWave2',
      spawn: [
        ['horse', { x: -4.4, z: -6.6 }],
        ['horse', { x: 4.6, z: -7.4 }],
        ['rebel', { x: -1.4, z: -9.2 }],
        ['rebel', { x: 1.6, z: -9.6 }],
        ['archer', { x: 4.6, y: 3.4, z: -7.2, onWall: true, wallTime: 99 }],
      ],
      enterDelay: 0.3,
    },
  ],
  pantai: [
    {
      tension: 2,
      spawn: [
        ['yuan', { x: -2.2, z: -9.2 }],
        ['yuan', { x: 0, z: -8.6 }],
        ['yuan', { x: 2.2, z: -9.2 }],
      ],
      enterDelay: 0.35,
    },
    {
      tension: 3,
      scene: 'pantaiWave2',
      spawn: [
        ['yuan', { x: -4.6, z: -7.8 }],
        ['yuan', { x: 4.6, z: -7.8 }],
        ['yuan', { x: -1.4, z: -9.4 }],
        ['yuan', { x: 1.4, z: -9.4 }],
      ],
      enterDelay: 0.3,
    },
  ],
  alun: [
    {
      tension: 2,
      spawn: [
        ['lancer', { x: -3.2, z: -8.2 }],
        ['lancer', { x: 3.2, z: -8.2 }],
        ['soldier', { x: 0, z: -6.4 }],
      ],
      enterDelay: 0.35,
    },
    {
      tension: 3,
      scene: 'alunWave2',
      spawn: [
        ['archer', { x: -4.2, y: 3.25, z: -7.2, onWall: true, wallTime: 11 }],
        ['archer', { x: 4.2, y: 3.25, z: -7.2, onWall: true, wallTime: 11 }],
        ['soldier', { x: -1.8, z: -7.4 }],
        ['soldier', { x: 1.8, z: -7.4 }],
        ['lancer', { x: 0, z: -9.0 }],
      ],
      enterDelay: 0.3,
    },
  ],
  pejarakan: [
    {
      tension: 2,
      spawn: [
        ['lamajang', { x: -3.0, z: -7.8 }],
        ['lamajang', { x: 3.0, z: -7.8 }],
        ['lamajang', { x: 0, z: -6.2 }],
      ],
      enterDelay: 0.35,
    },
    {
      tension: 3,
      scene: 'lamajangWave2',
      spawn: [
        ['archer', { x: -4.4, y: 3.15, z: -7.9, onWall: true, wallTime: 99 }],
        ['archer', { x: 4.4, y: 3.15, z: -7.9, onWall: true, wallTime: 99 }],
        ['lamajang', { x: -1.8, z: -7.2 }],
        ['lamajang', { x: 1.8, z: -7.2 }],
        ['pengawal', { x: 0, z: -8.8 }],
      ],
      enterDelay: 0.3,
    },
  ],
  istana: [
    {
      tension: 2,
      spawn: [
        ['dharmaputra', { x: -3.2, z: -4.2 }],
        ['dharmaputra', { x: 3.2, z: -4.2 }],
        ['dharmaputra', { x: 0, z: -2.6 }],
        ['dharmaputra', { x: -1.4, z: 0.4 }],
      ],
      enterDelay: 0.35,
    },
    {
      tension: 3,
      scene: 'istanaWave2',
      spawn: [
        ['pembakar', { x: -5.6, z: -1.2 }],
        ['pembakar', { x: 5.6, z: -1.2 }],
        ['dharmaputra', { x: -2.0, z: -3.4 }],
        ['dharmaputra', { x: 2.0, z: -3.4 }],
        ['dharmaputra', { x: 0, z: 1.6 }],
      ],
      enterDelay: 0.3,
    },
  ],
  sadeng: [
    {
      tension: 2,
      spawn: [
        ['sadeng', { x: -3.4, z: -7.6 }],
        ['sadeng', { x: 3.4, z: -7.6 }],
        ['sadeng', { x: -1.2, z: -5.4 }],
        ['sadeng', { x: 1.2, z: -5.4 }],
        ['sadeng', { x: 0, z: -8.6 }],
      ],
      enterDelay: 0.3,
    },
    {
      tension: 3,
      scene: 'sadengWave2',
      spawn: [
        ['penjaring', { x: -5.4, z: -3.0 }],
        ['penjaring', { x: 5.4, z: -3.0 }],
        ['sadeng', { x: -2.0, z: -6.4 }],
        ['sadeng', { x: 2.0, z: -6.4 }],
        ['sadeng', { x: 0, z: -2.2 }],
      ],
      enterDelay: 0.3,
    },
  ],
  bubat: [
    {
      tension: 2,
      spawn: [
        ['sunda', { x: -3.6, z: -7.0 }],
        ['sunda', { x: 3.6, z: -7.0 }],
        ['sunda', { x: -1.4, z: -4.6 }],
        ['sunda', { x: 1.4, z: -4.6 }],
        ['sunda', { x: 0, z: -8.4 }],
      ],
      enterDelay: 0.3,
    },
    {
      tension: 3,
      scene: 'bubatWave2',
      spawn: [
        ['sundaPanah', { x: -5.6, z: -6.2 }],
        ['sundaPanah', { x: 5.6, z: -6.2 }],
        ['sunda', { x: -2.4, z: -6.8 }],
        ['sunda', { x: 2.4, z: -6.8 }],
        ['sunda', { x: 0, z: -3.0 }],
      ],
      enterDelay: 0.3,
    },
  ],
  paregreg: [
    {
      tension: 2,
      spawn: [
        ['prajaK', { x: -3.8, z: -6.6 }],
        ['prajaK', { x: 3.8, z: -6.6 }],
        ['prajaK', { x: -1.6, z: -4.2 }],
        ['prajaK', { x: 1.6, z: -4.2 }],
        ['prajaK', { x: 0, z: -8.2 }],
      ],
      enterDelay: 0.3,
    },
    {
      tension: 3,
      scene: 'paregregWave2',
      spawn: [
        ['panahKota', { x: -6.2, z: -6.0 }],
        ['panahKota', { x: 6.2, z: -6.0 }],
        ['prajaK', { x: -2.6, z: -5.6 }],
        ['prajaK', { x: 2.6, z: -5.6 }],
        ['prajaK', { x: 0, z: -3.2 }],
      ],
      enterDelay: 0.3,
    },
  ],
  hujan: [
    {
      tension: 2,
      spawn: [
        ['bayaran', { x: -4.4, z: -5.6 }],
        ['bayaran', { x: 4.4, z: -5.6 }],
        ['kota', { x: 0, z: -7.4 }],
      ],
      enterDelay: 0.35,
    },
  ],
  sirna: [
    {
      tension: 2,
      spawn: [
        ['bayaran', { x: -4.2, z: -5.8 }],
        ['bayaran', { x: 4.2, z: -5.8 }],
        ['bayaran', { x: -1.8, z: -3.4 }],
        ['bayaran', { x: 1.8, z: -3.4 }],
        ['bayaran', { x: 0, z: -7.6 }],
      ],
      enterDelay: 0.3,
    },
    {
      tension: 3,
      scene: 'sirnaWave2',
      spawn: [
        ['kota', { x: -3.4, z: -6.2 }],
        ['kota', { x: 3.4, z: -6.2 }],
        ['bayaran', { x: -1.2, z: -2.8 }],
        ['bayaran', { x: 1.2, z: -2.8 }],
        ['panahKota', { x: 6.0, z: -7.4 }],
      ],
      enterDelay: 0.3,
    },
  ],
};

const CH = {
  I: { num: { ID: 'BABAK I', EN: 'CHAPTER I' }, title: { ID: 'BABAT ALAS', EN: 'CLEARING THE WILD' }, date: { ID: 'HUTAN TARIK · 1292', EN: 'TARIK FOREST · 1292' } },
  I2: { num: { ID: 'BABAK I', EN: 'CHAPTER I' }, title: { ID: 'GERBANG KEDIRI', EN: 'THE KEDIRI GATE' }, date: { ID: 'KEDIRI · 1293', EN: 'KEDIRI · 1293' } },
  II: { num: { ID: 'BABAK II', EN: 'CHAPTER II' }, title: { ID: 'TAMU YANG TIDAK MAU PULANG', EN: 'THE GUESTS WHO WOULD NOT LEAVE' }, date: { ID: 'PANTAI TUBAN · 1293', EN: 'TUBAN COAST · 1293' } },
  III: { num: { ID: 'BABAK III', EN: 'CHAPTER III' }, title: { ID: 'KERIS UNTUK SAHABAT', EN: 'A KERIS FOR A FRIEND' }, date: { ID: 'ALUN-ALUN TROWULAN · 1295', EN: 'TROWULAN SQUARE · 1295' } },
  IV: { num: { ID: 'BABAK IV', EN: 'CHAPTER IV' }, title: { ID: 'PETA UNTUK LAMAJANG', EN: 'A MAP FOR LAMAJANG' }, date: { ID: 'BENTENG PEJARAKAN · 1316', EN: 'PEJARAKAN FORT · 1316' } },
  V: { num: { ID: 'BABAK V', EN: 'CHAPTER V' }, title: { ID: 'MALAM KETIKA RAJA MELARIKAN DIRI', EN: 'THE NIGHT THE KING RAN' }, date: { ID: 'ISTANA TROWULAN · 1319', EN: 'TROWULAN PALACE · 1319' } },
  VI: { num: { ID: 'BABAK VI', EN: 'CHAPTER VI' }, title: { ID: 'SUMPAH PALAPA', EN: 'THE PALAPA OATH' }, date: { ID: 'SADENG · 1331 — TROWULAN · 1336', EN: 'SADENG · 1331 — TROWULAN · 1336' } },
  VI2: { num: { ID: 'BABAK VI · BAGIAN 2', EN: 'CHAPTER VI · PART 2' }, title: { ID: 'MEMBANGUN TROWULAN', EN: 'BUILDING TROWULAN' }, date: { ID: 'TROWULAN · 1334 — 1350', EN: 'TROWULAN · 1334 – 1350' } },
  VII: { num: { ID: 'BABAK VII', EN: 'CHAPTER VII' }, title: { ID: 'BUBAT', EN: 'BUBAT' }, date: { ID: 'LAPANGAN BUBAT · 1357', EN: 'BUBAT FIELD · 1357' } },
  VIII: { num: { ID: 'BABAK VIII', EN: 'CHAPTER VIII' }, title: { ID: 'PAREGREG', EN: 'PAREGREG' }, date: { ID: 'SUNGAI PAREGREG · 1404 — 1406', EN: 'PAREGREG RIVER · 1404 — 1406' } },
  HJ: { num: { ID: 'SELINGAN', EN: 'INTERLUDE' }, title: { ID: 'HUJAN DI JALAN TROWULAN', EN: 'RAIN ON THE ROAD TO TROWULAN' }, date: { ID: 'JALAN UTARA · 1477', EN: 'NORTH ROAD · 1477' } },
  IX: { num: { ID: 'BABAK IX', EN: 'CHAPTER IX' }, title: { ID: 'SIRNA ILANG KERTANING BHUMI', EN: 'SIRNA ILANG KERTANING BHUMI' }, date: { ID: 'TROWULAN · 1478', EN: 'TROWULAN · 1478' } },
};

const BOSSES = {
  hutan: {
    name: 'RADEN ARDHARAJA',
    title: { ID: 'PUTRA JAYAKATWANG · KEDIRI', EN: 'SON OF JAYAKATWANG · KEDIRI' },
    scene: 'boss',
    pos: { x: 0, z: -7.5 },
    hp: 190,
    adds: [],
  },
  gerbang: {
    name: 'TUMENGGUNG SURANTIKA',
    title: { ID: 'KEPALA GERBANG KEDIRI', EN: 'GATE-LORD OF KEDIRI' },
    scene: 'kediriBoss',
    pos: { x: 0, z: -6.8 },
    hp: 235,
    adds: [['soldier', { x: -2.4, z: -8.6 }], ['soldier', { x: 2.4, z: -8.6 }]],
  },
  sawah: {
    type: 'ranggalawe',
    name: 'RANGGALAWE',
    title: { ID: 'BUPATI TUBAN · PUTRA ARYA WIRARAJA', EN: 'LORD OF TUBAN · SON OF ARYA WIRARAJA' },
    scene: 'sawahBoss',
    pos: { x: 0, z: -7.4 },
    hp: 240,
    adds: [['horse', { x: -3.6, z: -9.2 }], ['rebel', { x: 3.2, z: -9.0 }]],
  },
  pantai: {
    type: 'yuanboss',
    name: 'ZHANG BAIHU',
    title: { ID: 'PERWIRA PENJAGA KAPAL · YUAN', EN: 'SHIP-GUARD OFFICER · YUAN' },
    scene: 'pantaiBoss',
    pos: { x: 0, z: -7.6 },
    hp: 230,
    armored: true,
    adds: [['yuan', { x: -2.8, z: -9.4 }], ['yuan', { x: 2.8, z: -9.4 }]],
  },
  hujan: {
    type: 'terakhir',
    name: 'PENJAGA JALAN',
    title: { ID: 'TIDAK TERCATAT DI NASKAH', EN: 'RECORDED IN NO CHRONICLE' },
    scene: 'hujanBoss',
    pos: { x: 0, z: -6.2 },
    hp: 300,
    adds: [['kota', { x: -4.0, z: -8.4 }], ['bayaran', { x: 4.0, z: -8.4 }]],
    addsPool: [['bayaran', { x: -5.2, z: -7.6 }], ['kota', { x: 5.2, z: -7.6 }]],
  },
  sirna: {
    type: 'terakhir',
    name: 'KOMANDAN TERAKHIR',
    title: { ID: 'PANGLIMA TROWULAN', EN: 'COMMANDER OF TROWULAN' },
    scene: 'sirnaBoss',
    pos: { x: 0, z: -6.0 },
    hp: 360,
    adds: [['kota', { x: -4.2, z: -8.6 }], ['bayaran', { x: 4.2, z: -8.6 }]],
    addsPool: [['bayaran', { x: -5.4, z: -7.8 }], ['kota', { x: 5.4, z: -7.8 }]],
  },
  paregreg: {
    type: 'komandan',
    name: 'KI JURU',
    title: { ID: 'PANGLIMA LAPANGAN', EN: 'FIELD COMMANDER' },
    scene: 'paregregBoss',
    pos: { x: 0, z: -6.4 },
    hp: 340,
    adds: [['prajaT', { x: -4.4, z: -8.4 }], ['prajaT', { x: 4.4, z: -8.4 }]],
    addsPool: [['prajaT', { x: -5.6, z: -7.4 }], ['panahKota', { x: 5.6, z: -7.6 }]],
  },
  bubat: {
    type: 'tandang',
    name: 'JURU TANDANG',
    title: { ID: 'PANGLIMA ROMBONGAN SUNDA', EN: 'WAR-LEADER OF THE SUNDA PARTY' },
    scene: 'bubatBoss',
    pos: { x: 0, z: -6.2 },
    hp: 320,
    adds: [['sunda', { x: -4.2, z: -8.4 }], ['sunda', { x: 4.2, z: -8.4 }]],
    addsPool: [['sunda', { x: -5.4, z: -7.6 }], ['sundaPanah', { x: 5.4, z: -7.8 }]],
  },
  sadeng: {
    type: 'ksadeng',
    name: 'KI SADENG',
    title: { ID: 'BUPATI SADENG', EN: 'REGENT OF SADENG' },
    scene: 'sadengBoss',
    pos: { x: 0, z: -6.6 },
    hp: 300,
    adds: [['sadeng', { x: -3.4, z: -8.4 }], ['sadeng', { x: 3.4, z: -8.4 }]],
  },
  istana: {
    type: 'kuti',
    name: 'RA KUTI',
    title: { ID: 'PEMIMPIN DHARMAPUTRA', EN: 'LEADER OF THE DHARMAPUTRA' },
    scene: 'istanaBoss',
    pos: { x: 0, z: -1.2 },
    hp: 270,
    fireArena: true,
    adds: [['dharmaputra', { x: -3.6, z: -4.6 }], ['dharmaputra', { x: 3.6, z: -4.6 }]],
  },
  pejarakan: {
    type: 'nambi',
    name: 'NAMBI',
    title: { ID: 'RAKRYAN PATIH · PENGUASA LAMAJANG', EN: 'RAKRYAN PATIH · LORD OF LAMAJANG' },
    scene: 'lamajangBoss',
    pos: { x: 0, z: -7.0 },
    hp: 250,
    adds: [['pengawal', { x: -3.2, z: -9.0 }], ['pengawal', { x: 3.2, z: -9.0 }]],
  },
  alun: {
    type: 'ranggalawe',
    name: 'RANGGALAWE',
    title: { ID: 'BUPATI TUBAN · PAHLAWAN HUTAN TARIK', EN: 'REGENT OF TUBAN · HERO OF TARIK FOREST' },
    scene: 'alunBoss',
    pos: { x: 0, z: -7.2 },
    hp: 240,
    adds: [['lancer', { x: -3.4, z: -9.2 }], ['lancer', { x: 3.4, z: -9.2 }]],
  },
};

// Urutan babak ada di Game._runFlow(): tiap babak = cutscene → dialog → (adegan keraton) → gelombang → duel → penutup.
// Retry memakai this.act (arena terakhir yang dimainkan) sebagai titik masuk.

export class Game {
  constructor() {
    this.canvas = document.getElementById('game');
    this.sfx = new Sfx();

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(46, 16 / 9, 0.1, 120);

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas, antialias: false, alpha: false, powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(1);
    // grading sinematik: kurva filmik + exposure sedikit dinaikkan
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.BasicShadowMap;

    setCamera(this.camera);

    this.arenaKind = 'hutan';
    this.arena = buildArena(this.scene, this.camera, this.arenaKind);
    this.player = new Player(this.scene, this.sfx);
    this.enemies = [];
    this.particles = [];

    this.camYaw = 0.22;
    this.camPos = new THREE.Vector3(0, 5, 12);
    this.shake = 0;
    this.hitStop = 0;
    this.zoomPunch = 0;
    this.mode = 'title';       // title | play | end | teater
    this.wave = 0;
    this.boss = null;
    this.act = 'hutan';        // arena yang sedang dimainkan (untuk retry)
    this.paused = false;

    // --- pembatalan alur async: lihat src/runabort.js ---
    this._runGen = 0;
    this._pending = new Set();   // wait() yang masih menggantung → ditolak saat abortRun()
    this._clearReject = null;    // waitForClear() yang menggantung
    this._sayReject = null;      // say() yang menggantung
    this.timeScale = 1;          // >1 hanya untuk uji otomatis (mempercepat wait())

    this.hud = {
      root: document.getElementById('hud'),
      hp: document.getElementById('hpFill'),
      hpNum: document.getElementById('hpNum'),
      st: document.getElementById('stFill'),
      wave: document.getElementById('waveInfo'),
      bossWrap: document.getElementById('bossWrap'),
      bossName: document.getElementById('bossName'),
      bossFill: document.getElementById('bossFill'),
      subtitle: document.getElementById('subtitle'),
      hint: document.getElementById('hint'),
      labelHp: document.getElementById('labelHp'),
      labelSt: document.getElementById('labelSt'),
      btnPause: document.getElementById('btnPause'),
      allyWrap: document.getElementById('allyWrap'), allyPips: document.getElementById('allyPips'), allyLabel: document.getElementById('allyLabel'),
      siegeBar: document.getElementById('siegeBar'), siegeFill: document.getElementById('siegeFill'),
      stage: document.getElementById('stage'),
    };

    this.dialogue = new Dialogue({
      screen: document.getElementById('dlgScreen'),
      name: document.getElementById('dlgName'),
      text: document.getElementById('dlgText'),
    });

    this.ui = {
      title: document.getElementById('titleScreen'),
      end: document.getElementById('endScreen'),
      endTitle: document.getElementById('endTitle'),
      endText: document.getElementById('endText'),
      card: document.getElementById('card'),
      cardTitle: document.getElementById('cardTitle'),
      cardSub: document.getElementById('cardSub'),
      bossCard: document.getElementById('bossCard'),
      bossCardName: document.getElementById('bossCardName'),
      bossCardTitle: document.getElementById('bossCardTitle'),
      letterbox: document.getElementById('letterbox'),
      flash: document.getElementById('flash'),
      btnLang: document.getElementById('btnLang'),
      keysBox: document.getElementById('keysBox'),
      tBrand: document.getElementById('tBrand'),
      tChapter: document.getElementById('tChapter'),
      tNote: document.getElementById('tNote'),
      btnStart: document.getElementById('btnStart'),
      btnAgain: document.getElementById('btnAgain'),
      btnMenu: document.getElementById('btnMenu'),
      pause: document.getElementById('pauseScreen'),
      pauseTitle: document.getElementById('pauseTitle'),
      btnResume: document.getElementById('btnResume'),
      btnQuit: document.getElementById('btnQuit'),
      btnMute: document.getElementById('btnMute'),
      btnMuteP: document.getElementById('btnMuteP'),
    };

    this.cutscene = new Cutscene(this);
    this.court = new Court(this);
    this.warMap = new WarMap(this);
    this.nightWatch = new NightWatch(this);
    this.karta = new Karta(this);
    this.protokol = new Protokol(this);
    this.surat = new Surat(this);
    this.arsip = new Arsip(this);
    this.ringkasan = new Ringkasan(this);
    this.kronik = new Kronik(this);
    this.teater = new Teater(this);
    this.build = new Build(this);   // MEMBANGUN TROWULAN (1334–1350): mini-game kota
    // semua adegan non-tempur: satu daftar untuk ditutup sekaligus saat alur dibatalkan
    this._scenes = [this.court, this.warMap, this.nightWatch, this.karta, this.protokol, this.surat, this.arsip, this.ringkasan, this.build];
    this.WAVES = WAVES;            // ekspos untuk pengujian
    this.BOSSES = BOSSES;
    this.fires = [];
    this.allies = [];              // prajurit sekutu — hanya di PERANG BESAR (1478)
    this.decals = [];              // noda darah di tanah (kolam 18 bidang, dipakai bergiliran)
    this._decalIdx = 0;
    this.siege = null;             // status pengepungan (lihat siege())
    this.siegeAllies = 0;          // jumlah prajurit sekutu: dari MEMBANGUN TROWULAN (benteng)
    this.buildResult = null;       // hasil mini-game kota
    this.buildPicks = null;
    this.buildOpen = false;
    this._lowhp = false;
    this.cutsceneActive = false;
    this.cutCam = null;
    this.appoint = null;
    this.healBonus = 0;
    this.ngPlus = false;

    this.input = { moveX: 0, moveY: 0, blockHeld: false, attackPressed: false, heavyPressed: false, dodgePressed: false, cleavePressed: false };
    this.buf = { attack: false, heavy: false, dodge: false, cleave: false };

    this._bindInput();
    this._bindUI();
    this.refreshText();
    this.setMuted(this.sfx.muted);          // label tombol suara sesuai preferensi tersimpan

    this.resize();
    window.addEventListener('resize', () => this.resize());

    this.clock = new THREE.Clock();
    this.renderer.setAnimationLoop(() => this.frame());
  }

  // ---------------- teks / bahasa ----------------
  refreshText() {
    document.title = 'MAJAPAHIT: War & Extinction — Greybox';
    this.ui.tBrand.textContent = t('brand');
    this.ui.tChapter.textContent = t('chapter');
    this.ui.btnStart.textContent = t('start');
    this.ui.btnAgain.textContent = t('again');
    this.ui.btnMenu.textContent = t('menu');
    this.ui.btnLang.textContent = t('langBtn');
    this.hud.labelHp.textContent = t('hp');
    this.hud.labelSt.textContent = t('stamina');
    this.hud.hint.innerHTML = t('hint');
    this.ui.keysBox.innerHTML = t('keys').map(([k, v]) => `<b>${k}</b><span>${v}</span>`).join('');
    this.ui.tNote.textContent = '';
    const cutSkip = document.getElementById('cutSkip');
    if (cutSkip) cutSkip.textContent = t('cutSkip');
    if (this.ui.btnMute) this.ui.btnMute.textContent = t('soundBtn', !this.sfx.muted);
    this.refreshPauseText();
  }

  _bindUI() {
    this.ui.btnLang.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleLang();
      this.refreshText();
    });
    this.ui.btnStart.addEventListener('click', () => this.startRun('hutan', false));
    this.ui.btnNg = document.getElementById('btnNg');
    if (this.ui.btnNg) {
      this.ui.btnNg.style.display = loadProgress().finished > 0 ? '' : 'none';
      this.ui.btnNg.addEventListener('click', () => {
        this.startRun('hutan', true);
      });
    }
    // retry: mulai lagi dari arena terakhir; NG+ tetap NG+
    this.ui.btnAgain.addEventListener('click', () => this.startRun(this.act, this.ngPlus));
    this.ui.btnMenu.addEventListener('click', () => this.toTitle());
    if (this.ui.btnMute) this.ui.btnMute.addEventListener('click', () => this.setMuted(!this.sfx.muted));
    if (this.ui.btnMuteP) this.ui.btnMuteP.addEventListener('click', () => this.setMuted(!this.sfx.muted));
    if (this.ui.btnResume) this.ui.btnResume.addEventListener('click', () => this.setPaused(false));
    if (this.ui.btnQuit) this.ui.btnQuit.addEventListener('click', () => this.toTitle());
    if (this.hud.btnPause) this.hud.btnPause.addEventListener('click', (e) => { e.stopPropagation(); this.setPaused(true); });
    // dialog: klik ditangani Dialogue (satu listener di #dlgScreen) — jangan didobel di sini
  }

  _bindInput() {
    const codeMap = { KeyJ: 'attack', KeyK: 'heavy', Space: 'dodge', KeyQ: 'cleave' };
    window.addEventListener('keydown', (e) => {
      if (e.code === 'Space' || e.code === 'Tab') e.preventDefault();
      if (e.repeat) return;
      // jeda: ESC / P (hanya saat bertarung, bukan di tengah dialog/cutscene)
      if (e.code === 'Escape' || e.code === 'KeyP') { this.togglePause(); return; }
      if (this.dialogue.active && (e.code === 'Space' || e.code === 'Enter')) { this.dialogue.advance(); return; }
      // cutscene: SPASI / ENTER melewati baris yang aktif (selesaikan ketikan, potong jeda)
      if (this.cutsceneActive && (e.code === 'Space' || e.code === 'Enter')) { this.cutscene.skip(); return; }
      if (e.code === 'Tab') { if (this.mode === 'play' && !this.paused) this.player.forceRetarget = true; return; }
      const b = codeMap[e.code];
      if (b) this.buf[b] = true;
      if (e.code === 'KeyL') this.player.pressBlock();
      if (e.code === 'KeyM') this.setMuted(!this.sfx.muted);
    });
    this.canvas.addEventListener('mousedown', (e) => {
      if (this.dialogue.active) { this.dialogue.advance(); return; }
      if (this.cutsceneActive) { this.cutscene.skip(); return; }
      if (e.button === 0) this.buf.attack = true;
      if (e.button === 2) { this.mouseBlock = true; this.player.pressBlock(); }
    });
    window.addEventListener('mouseup', (e) => { if (e.button === 2) this.mouseBlock = false; });
    this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  // ---------------- suara & jeda ----------------
  /** bisu/nyala suara (dipakai tombol + tombol M); tersimpan di perangkat */
  setMuted(m) {
    this.sfx.setMuted(!!m);
    if (this.ui.btnMute) this.ui.btnMute.textContent = t('soundBtn', !this.sfx.muted);
    this.refreshPauseText();
  }

  /** apakah boleh menjeda: hanya saat benar-benar bertarung */
  canPause() {
    return this.mode === 'play' && this.player.alive
      && !this.dialogue.active && !this.cutsceneActive
      && !this.courtOpen && !this.mapOpen && !this.guardOpen && !this.kartaOpen
      && !this.protokolOpen && !this.suratOpen && !this.arsipOpen;
  }

  setPaused(on) {
    if (on) {
      if (!this.canPause()) return;
      this.paused = true;
      this.refreshPauseText();
      this.ui.pause.classList.add('on');
      this.sfx.stopMusic();
      this.keys = {};
    } else {
      if (!this.paused) return;
      this.paused = false;
      this.ui.pause.classList.remove('on');
      if (this.mode === 'play') this.sfx.startMusic();
    }
  }

  togglePause() { this.setPaused(!this.paused); }

  refreshPauseText() {
    if (!this.ui.pause) return;
    this.ui.pauseTitle.textContent = t('pause');
    if (this.ui.btnResume) this.ui.btnResume.textContent = t('resume');
    if (this.ui.btnQuit) this.ui.btnQuit.textContent = t('quit');
    if (this.ui.btnMuteP) this.ui.btnMuteP.textContent = t('soundBtn', this.sfx.muted);
    const note = document.getElementById('pauseNote');
    if (note) note.textContent = t('pauseNote');
  }

  /** kembali ke layar judul: batalkan alur yang berjalan, bersihkan arena & layar */
  toTitle() {
    this.abortRun();
    this.mode = 'title';
    this.setPaused(false);
    this.sfx.stopMusic();
    this.sfx.ambienceStop();
    this.enemies.forEach((e) => e.dispose());
    this.enemies = [];
    this.boss = null;
    this.clearFires();
    this.clearAllies();
    this.clearDecals();
    this.endSiege();
    this.onSiegeGroup = null;
    this.buildOpen = false;
    this._lowhp = false;
    this.hud.stage.classList.remove('lowhp');
    this.particles.forEach((p) => this.scene.remove(p.mesh));
    this.particles = [];
    this.hud.root.classList.remove('on');
    this.hud.bossWrap.classList.remove('on');
    this.ui.end.classList.remove('on');
    this.ui.card.classList.remove('on');
    this.ui.bossCard.classList.remove('on');
    this.ui.letterbox.classList.remove('on');
    this.player.reset();
    this.ui.title.classList.add('on');
    if (this.ui.btnNg) this.ui.btnNg.style.display = loadProgress().finished > 0 ? '' : 'none';
  }

  // ---------------- loop ----------------
  frame() {
    const raw = Math.min(0.05, this.clock.getDelta());

    // jeda: gambar terus (tanpa update) supaya layar menu di atasnya punya latar hidup-statis
    if (this.paused) {
      this.renderer.render(this.scene, this.camera);
      return;
    }

    if (this.hitStop > 0) {
      this.hitStop -= raw;
      this.arena.update(performance.now() / 1000, raw);
      this.renderer.render(this.scene, this.camera);
      return;
    }

    if (this.mode === 'play' || this.mode === 'end') {
      this.updatePlay(raw);          // 'end' masih diperbarui agar pose tumbang & musuh selesai animasinya
    } else {
      if (this.mode === 'title') this.camYaw += raw * 0.06;
      this.updateCamera(raw, 0.6);   // title | teater
    }

    this.arena.update(performance.now() / 1000, raw);
    this.updateParticles(raw);
    this.renderer.render(this.scene, this.camera);
  }

  updatePlay(dt) {
    this.input.attackPressed = this.buf.attack;
    this.input.heavyPressed = this.buf.heavy;
    this.input.dodgePressed = this.buf.dodge;
    this.input.cleavePressed = this.buf.cleave;
    this.buf.attack = this.buf.heavy = this.buf.dodge = this.buf.cleave = false;
    this.input.blockHeld = !!(this.keys && this.keys.KeyL) || this.mouseBlock || this.touchBlock;

    const k = this.keys || {};
    const tv = this.touchVec || { x: 0, y: 0 };
    const clamp1 = (v) => Math.max(-1, Math.min(1, v));
    this.input.moveX = clamp1(((k.KeyD ? 1 : 0) - (k.KeyA ? 1 : 0)) + tv.x);
    this.input.moveY = clamp1(((k.KeyW ? 1 : 0) - (k.KeyS ? 1 : 0)) + tv.y);

    if (!this.dialogue.active && !this.cutsceneActive && !this.courtOpen && !this.mapOpen
      && !this.guardOpen && !this.kartaOpen && !this.protokolOpen && !this.suratOpen && !this.arsipOpen && !this.buildOpen && this.player.alive) {
      this.player.update(dt, this.input, this.enemies, (e, dmg) => this.onHitEnemy(e, dmg));
    } else {
      this.player.update(dt, { ...this.input, attackPressed: false, heavyPressed: false, dodgePressed: false, cleavePressed: false, moveX: 0, moveY: 0 }, this.enemies, null);
    }

    shareAllies(this.enemies);

    for (const e of this.enemies) {
      // prajurit sekutu yang lebih dekat menjadi sasaran (bos selalu mendatangi pemain: itu duel)
      const tgt = this.targetFor(e);
      const onHit = tgt === this.player ? () => { this.shake = Math.min(1, this.shake + 0.12); } : () => {};
      e.update(dt, tgt, separationFor(e, this.enemies), onHit);
      const clamped = this.arena.clamp(e.pos);
      // kuda yang menabrak batas arena patah dan kelelahan → celah serang
      if (clamped) e.abortCharge();
      // tumbang: noda di tanah; bos: satu ketukan gong + slow-mo singkat
      if (e.dead && !e._decalled) {
        e._decalled = true;
        this.spawnDecal(e.pos);
        if (e.isBoss && tgt === this.player) { this.hitStop = Math.max(this.hitStop, 0.42); this.zoomPunch = 1; this.sfx.gong(); }
      }
    }
    this.updateAllies(dt);
    if (this.siege) this.updateSiege(dt);
    this.arena.clamp(this.player.pos);

    if (this.player.hitStop) { this.hitStop = this.player.hitStop; this.player.hitStop = 0; }

    this.updateCamera(dt, 1);
    this.updateFires(dt);

    // HUD
    const inScene = this.dialogue.active || this.cutsceneActive || this.courtOpen || this.mapOpen
      || this.guardOpen || this.kartaOpen || this.protokolOpen || this.suratOpen || this.arsipOpen || this.buildOpen;
    this.hud.root.style.opacity = (this.mode !== 'play' || inScene) ? '0' : '1';
    const hpPct = Math.max(0, this.player.hp / this.player.maxHp) * 100;
    this.hud.hp.style.width = hpPct + '%';
    this.hud.hpNum.textContent = Math.ceil(this.player.hp);
    this.hud.st.style.width = Math.max(0, this.player.stam / this.player.maxStam) * 100 + '%';
    // bar bos hanya selama bosnya hidup (sebelumnya tetap terlihat 0% sampai ganti arena)
    const bossOn = !!(this.boss && this.boss.alive);
    this.hud.bossWrap.classList.toggle('on', bossOn);
    if (bossOn) this.hud.bossFill.style.width = (this.boss.hp / this.boss.maxHp) * 100 + '%';
    // HUD perang besar: titik prajurit sekutu yang masih berdiri + bar hitung mundur evakuasi
    const alliesOn = !!this.siege && this.allies.length > 0;
    this.hud.allyWrap.classList.toggle('on', alliesOn);
    if (alliesOn) {
      const n = this.allies.filter((a) => a.alive).length;
      this.hud.allyPips.textContent = '●'.repeat(n) + '○'.repeat(Math.max(0, this.siege.allyTotal - n));
    }
    this.hud.siegeBar.classList.toggle('on', !!this.siege);
    if (this.siege) this.hud.siegeFill.style.width = Math.max(0, Math.min(100, (this.siege.t / this.siege.total) * 100)) + '%';
    // darah rendah: tepi merah berdenyut + layar sedikit pucat (CSS #stage.lowhp)
    const low = this.player.alive && this.player.hp / this.player.maxHp < 0.3;
    if (low !== this._lowhp) { this._lowhp = low; this.hud.stage.classList.toggle('lowhp', low); }

    this.hbTimer = (this.hbTimer || 0) + dt;
    if (this.player.hp > 0 && this.player.hp < 32 && this.hbTimer > 1.05) {
      this.hbTimer = 0;
      this.sfx.heartbeat();
    }

    if (!this.player.alive && this.mode === 'play') {
      this.mode = 'end';
      this.sfx.stopMusic();
      const gen = this._runGen;                 // layar tewas hanya untuk run ini, bukan run yang dimulai di dalam 0,9 dtk
      setTimeout(() => { if (gen === this._runGen) this.showEnd(false); }, 900);
    }
  }

  updateCamera(dt, strength = 1) {
    if (this.cutsceneActive && this.cutCam) { this.cutscene.update(dt); return; }

    // punch-in: FOV menyempit sebentar saat hantaman berat
    this.zoomPunch = Math.max(0, this.zoomPunch - dt * 3.4);
    const fovWant = 46 - this.zoomPunch * 2.8;
    if (Math.abs(this.camera.fov - fovWant) > 0.02) {
      this.camera.fov = fovWant;
      this.camera.updateProjectionMatrix();
    }
    const p = this.player.pos;
    const target = this.boss && this.boss.alive ? this.boss.pos : p;
    const mid = _v1.addVectors(p, target).multiplyScalar(0.5);
    const want = _v2.set(p.x + Math.sin(this.camYaw) * 10.4, 5.75, p.z + Math.cos(this.camYaw) * 10.4);
    this.camPos.lerp(want, Math.min(1, dt * 3.4 * strength));

    const look = _v3.lerpVectors(p, mid, 0.35);
    look.y = 1.42;

    this.shake = Math.max(0, this.shake - dt * 2.6);
    const sh = this.shake * 0.32;
    this.camera.position.copy(this.camPos);
    this.camera.position.x += (Math.random() - 0.5) * sh;
    this.camera.position.y += (Math.random() - 0.5) * sh;
    this.camera.lookAt(look);
  }

  // ---------------- partikel ----------------
  spawnBurst(pos, count = 7, color = 0x8e1210) {
    const mat = burstMat(color);
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(_burstGeo, mat);
      m.position.copy(pos).add(new THREE.Vector3((Math.random() - 0.5) * 0.5, 0.9 + Math.random() * 0.5, (Math.random() - 0.5) * 0.5));
      this.scene.add(m);
      this.particles.push({
        mesh: m,
        v: new THREE.Vector3((Math.random() - 0.5) * 3.2, 1.6 + Math.random() * 2.6, (Math.random() - 0.5) * 3.2),
        life: 0.9 + Math.random() * 0.4,
        t: 0,
      });
    }
  }

  updateParticles(dt) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.t += dt;
      p.v.y -= 11 * dt;
      p.mesh.position.addScaledVector(p.v, dt);
      if (p.mesh.position.y < 0.04) { p.mesh.position.y = 0.04; p.v.multiplyScalar(0); }
      if (p.t > p.life) {
        this.scene.remove(p.mesh);          // geometri & material dibagi — tidak dibuang per partikel
        this.particles.splice(i, 1);
      }
    }
  }

  onHitEnemy(enemy, dmg, kind = 'light') {
    // Ranggalawe menangkis keris: kilatan logam, bukan darah
    if (enemy.lastParried) {
      this.spawnBurst(enemy.pos, 7, 0xfff0b0);
      this.sfx.parry();
      this.shake = Math.min(1, this.shake + 0.12);
      this.showSubtitle(
        LANG.current === 'ID' ? 'Kerisnya menangkis! Serangan berat atau jurus.' : 'He parries it! Use heavy attacks or your art.',
        1600
      );
      return;
    }
    // perisai: serangan ringan dari depan tertahan
    if (enemy.lastShieldBlock) {
      this.spawnBurst(enemy.pos, 6, 0xd8c9a4);
      this.sfx.parry();
      this.shake = Math.min(1, this.shake + 0.12);
      if (!this._shieldHintAt || performance.now() - this._shieldHintAt > 5200) {
        this._shieldHintAt = performance.now();
        this.showSubtitle(
          LANG.current === 'ID'
            ? 'Perisainya menahan! Serang dari samping, atau hantam dengan serangan berat.'
            : 'His shield holds! Strike from the side, or hit it with a heavy blow.',
          2400
        );
      }
      return;
    }
    // zirah: serangan ringan memantul → percikan, bukan darah
    if (enemy.p.armored && kind === 'light') {
      this.spawnBurst(enemy.pos, 5, 0xffe6a8);
      this.sfx.parry();
      this.shake = Math.min(1, this.shake + 0.1);
      return;
    }
    this.spawnBurst(enemy.pos, dmg >= 24 ? 12 : 6);
    this.shake = Math.min(1, this.shake + (dmg >= 24 ? 0.45 : 0.16));
    if (dmg >= 24) this.zoomPunch = Math.min(1, this.zoomPunch + 0.9);   // "punch-in" saat hantaman berat
    this.flashScreen(dmg >= 24 ? 0.16 : 0.07, 'rgba(190,40,25,');
  }

  flashScreen(opacity, rgbaPrefix = 'rgba(255,255,255,') {
    const el = this.ui.flash;
    el.style.background = rgbaPrefix + '1)';
    el.style.transition = 'none';
    el.style.opacity = String(opacity);
    requestAnimationFrame(() => {
      el.style.transition = 'opacity .25s';
      el.style.opacity = '0';
    });
  }

  // ---------------- alur ----------------
  /**
   * Tunggu ms milidetik — sadar jeda & sadar pembatalan alur.
   * Saat abortRun() dipanggil, semua wait() yang menggantung ditolak (RUN_ABORTED)
   * supaya alur lama tidak menyala lagi setelah pemain retry / keluar ke menu.
   */
  wait(ms) {
    return new Promise((res, rej) => {
      let remaining = ms;
      let last = performance.now();
      let timer = 0;
      const entry = { rej, clear: () => clearTimeout(timer) };
      this._pending.add(entry);
      const tick = () => {
        const now = performance.now();
        if (!this.paused) remaining -= (now - last) * (this.timeScale || 1);
        last = now;
        if (remaining <= 0) { this._pending.delete(entry); res(); return; }
        timer = setTimeout(tick, Math.min(60, Math.max(16, remaining)));
      };
      timer = setTimeout(tick, Math.min(60, Math.max(16, ms)));
    });
  }
  say(sceneKey) {
    return new Promise((res, rej) => {
      this._sayReject = rej;
      this.dialogue.play(sceneKey, LANG.current, () => { this._sayReject = null; res(); });
    });
  }

  /** Batalkan alur async yang sedang berjalan (dipanggil sebelum run baru & saat keluar ke menu). */
  abortRun() {
    this._runGen++;
    for (const entry of this._pending) { entry.clear(); entry.rej(RUN_ABORTED); }
    this._pending.clear();
    if (this._clearReject) { const r = this._clearReject; this._clearReject = null; r(); }
    if (this._sayReject) { const r = this._sayReject; this._sayReject = null; this.dialogue.cancel(); r(RUN_ABORTED); }
    this.cutscene.cancel();
    for (const s of this._scenes) {
      if (s && s.resolve) {
        const r = s.resolve;
        s.resolve = null;
        if (typeof s.abort === 'function') s.abort();      // cleanup khusus adegan (mis. listener keyboard)
        s.root.classList.remove('on');
        r({ aborted: true });
      }
    }
  }

  /** buka adegan non-tempur; hasil {aborted:true} (dari abortRun) diterjemahkan menjadi RUN_ABORTED */
  async openScene(scene, ...args) {
    const out = await scene.open(...args);
    if (out && out.aborted) throw RUN_ABORTED;
    return out;
  }

  /** ganti arena: buang yang lama, bangun baru, kembalikan pemain ke titik awal */
  async enterArena(kind) {
    this.arena.dispose();
    this.arenaKind = kind;
    this.act = kind;
    this.arena = buildArena(this.scene, this.camera, kind);
    this.enemies.forEach((e) => e.dispose());
    this.enemies = [];
    this.boss = null;
    this.hud.bossWrap.classList.remove('on');
    this.clearFires();
    this.clearAllies();
    this.clearDecals();
    this.endSiege();
    // kota yang dibangun di 1334–1350: prajurit yang makan cukup bertarung lebih lama
    this.player.maxHp = 100 + ((this.buildResult && this.buildResult.hp) || 0);
    this.player.reset();
    this.player.pos.set(0, 0, kind === 'hutan' ? 5 : kind === 'sawah' ? 8.4 : kind === 'istana' ? 5.6 : 7.2);
    this.player.hp = this.player.maxHp;
    this.player.stam = this.player.maxStam;
    this.camYaw = kind === 'hutan' ? 0.22 : kind === 'sawah' ? 0.16 : 0.10;
    this.camPos.set(0, 5, this.player.pos.z + 9.4);
    this.sfx.ambience(kind);          // angin / air / drone sesuai arena
    this.applyGrade(kind);            // warna & vignette per arena
    await this.wait(120);
  }

  /** grading warna per arena: satu lapis cahaya + vignette, bukan aset */
  applyGrade(kind) {
    const el = document.getElementById('grade');
    if (!el) return;
    // tint = warna yang ditumpuk (soft-light), vig = kekuatan vignette
    const G = {
      hutan:     { tint: 'rgb(96,150,112)',  vig: 0.62, op: 0.30 },
      gerbang:   { tint: 'rgb(196,116,74)',  vig: 0.70, op: 0.30 },
      pantai:    { tint: 'rgb(138,118,186)', vig: 0.66, op: 0.32 },
      alun:      { tint: 'rgb(176,124,86)',  vig: 0.62, op: 0.28 },
      sawah:     { tint: 'rgb(156,196,136)', vig: 0.56, op: 0.26 },
      pejarakan: { tint: 'rgb(206,154,104)', vig: 0.72, op: 0.30 },
      istana:    { tint: 'rgb(198,104,76)',  vig: 0.76, op: 0.26 },
      sadeng:    { tint: 'rgb(186,204,188)', vig: 0.54, op: 0.22 },
      bubat:     { tint: 'rgb(226,210,180)', vig: 0.52, op: 0.28 },
      paregreg:  { tint: 'rgb(146,166,196)', vig: 0.68, op: 0.30 },
      sirna:     { tint: 'rgb(230,186,126)', vig: 0.60, op: 0.28 },
      hujan:     { tint: 'rgb(88,118,164)',  vig: 0.72, op: 0.22 },
    };
    const g = G[kind] || { tint: 'rgb(200,180,150)', vig: 0.6, op: 0.4 };
    el.style.setProperty('--tint', g.tint);
    el.style.setProperty('--tintOp', String(g.op));
    el.style.setProperty('--vig', String(g.vig));
    el.dataset.kind = kind;
  }

  /** arena menyempit + obor padam (dipanggil setelah gelombang selesai) */
  async tightenStage(nObors = 1, amount = 2.0) {
    this.arena.tighten(amount);
    for (let i = 0; i < nObors; i++) {
      this.arena.extinguish(1);
      this.sfx.fizzle();
      await this.wait(220);
    }
    const line = t('shrink')[Math.min(t('shrink').length - 1, this.arena.state.outCount - 1)] || t('shrink')[0];
    this.showSubtitle(line, 2200);
    this.shake = 0.35;
  }

  healPlayer(amount) {
    this.player.hp = Math.min(this.player.maxHp, this.player.hp + amount + this.healBonus);
    this.player.stam = this.player.maxStam;
  }

  ban(key, record = true) {
    const c = CH[key];
    const l = LANG.current;
    // catat kemajuan (untuk tanda di layar KRONIK) — tidak memengaruhi permainan.
    // Mode teater memanggil dengan record=false: menonton bukan memainkan.
    if (record) {
      const idx = { I: 1, I2: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6, VII: 7, VIII: 8, IX: 9 }[key] || 0;
      if (idx) markChapter(idx, key);
    }
    const q = this.ngPlus && NG_QUOTES[key] ? NG_QUOTES[key][l] : '';
    return { num: c.num[l], title: c.title[l], date: c.date[l], note: q };
  }

  n(id, en) { return LANG.current === 'ID' ? id : en; }

  /**
   * Mulai satu permainan penuh (dari awal, atau dari arena `fromAct` saat retry).
   * Alur lama (bila ada) dibatalkan lebih dulu; RUN_ABORTED ditangkap di sini.
   */
  async startRun(fromAct = 'hutan', ng = false) {
    this.abortRun();
    try {
      await this._runFlow(fromAct, ng);
    } catch (e) {
      if (e !== RUN_ABORTED) { console.error('[majapahit] alur berhenti:', e); throw e; }
    }
  }

  async _runFlow(fromAct = 'hutan', ng = false) {
    this.ngPlus = !!ng;
    markRun();
    this.sfx.init();
    this.sfx.resume();
    this.ui.title.classList.remove('on');
    this.ui.end.classList.remove('on');
    this.hud.root.classList.add('on');
    this.mode = 'play';

    this.particles.forEach((p) => this.scene.remove(p.mesh));
    this.particles = [];
    this.appoint = null;
    this.healBonus = 0;
    this.player.cleaveCdMult = 1;
    this.player.regenMult = 1;
    this.bossHpMult = 1;
    this.wave1Minus = 0;
    this.wave1Plus = 0;
    this.wave2Plus = 0;
    this.courtOpen = false;
    this.mapOpen = false;
    this.guardOpen = false;
    this.plan = null;
    this.wave2Minus = 0;
    this.wave1Plus = 0;
    this.wave2Plus = 0;
    this.bossAddsMinus = 0;
    this.kartaOpen = false;
    this.protokolOpen = false;
    this.suratOpen = false;
    this.arsipOpen = false;
    this.bossAddsPlus = 0;
    this.finalEnd = false;
    this.survivors = null;
    this.protokolPick = null;
    this.suratPick = null;
    this.arsipPick = null;
    this.kartaPicks = null;
    this.appoint = null;
    this.plan = null;
    this.guardPosts = null;
    this.clearFires();
    this.buildResult = null;
    this.buildPicks = null;
    this.buildOpen = false;
    this.siegeAllies = 0;
    this.siege = null;
    this.onSiegeGroup = null;

    // ============ BABAK I · BAGIAN 1 ============
    if (fromAct === 'hutan') {
      await this.enterArena('hutan');
      await this.cutscene.play([
        // ---------- PROLOG 1527 ----------
        { fade: 1, fadeDur: 0.9 },
        { narration: this.n('1527. Di sebuah kota yang dulu bernama Trowulan, seorang penyalin menyalin ulang naskah tua dengan tinta yang tinggal sedikit.', '1527. In a town that was once called Trowulan, a copyist copies an old chronicle over with what little ink remains.'), hold: 3.0 },
        { narration: this.n('Kerajaannya sudah tidak ada. Yang tersisa hanya nama-nama, angka, dan cerita yang diwariskan dari tangan ke tangan.', 'The kingdom is gone. What is left is only names, numbers, and stories passed from hand to hand.'), hold: 3.0 },
        { narration: this.n('Yang akan kau mainkan adalah yang ia salin: tiga ratus tahun, dari sebuah rawa di Tarik sampai sebuah pasar yang kosong.', 'What you are about to play is what he copied: three hundred years, from a marsh in Tarik to an empty market.'), hold: 3.2 },
        ...(this.ngPlus ? [{ narration: ngPrologue(loadProgress().runs, LANG.current), hold: 3.4 }] : []),
      ]);
      const l0 = LANG.current;
      await this.card(
        this.ngPlus ? `PROLOG · ${NG_TITLE[l0].sub}` : 'PROLOG',
        this.ngPlus ? this.n('1527 · SALINAN KEDUA', '1527 · THE SECOND COPY') : '1527 · YANG TERSISA ADALAH CATATAN'
      );
      await this.wait(1400);
      this.ui.card.classList.remove('on');
      await this.cutscene.play([
        { fade: 1, fadeDur: 0.25 },
        { cam: { x: -6, y: 7.5, z: 13, lx: 0, ly: 1.6, lz: 0, dur: 0.2 } },
        { fade: 0, fadeDur: 0.9 },
        { narration: this.n('Tahun 1292. Raja terakhir Singhasari dibunuh di istananya sendiri. Sisa pengikutnya bersembunyi di rawa-rawa Tarik.', '1292. The last king of Singhasari is murdered in his own palace. The survivors hide in the marshes of Tarik.'), hold: 2.2 },
        { cam: { x: 5, y: 4.2, z: 8, lx: 0, ly: 1.3, lz: 0, dur: 2.4 } },
        { narration: this.n('Di antara mereka: seorang pemuda yang belum pernah membunuh siapa pun.', 'Among them: a young man who has never killed anyone.'), hold: 1.6 },
        { fade: 1, fadeDur: 0.5 },
        { banner: { ...this.ban('I'), dur: 3200 } },
        { fade: 1, fadeDur: 0.4 },
        { snap: true },
        { fade: 0, fadeDur: 0.6 },
      ]);
      await this.say('intro');
      await this.playHutan();

      // ============ BABAK I · BAGIAN 2 ============
      await this.enterArena('gerbang');
      await this.cutscene.play([
        { fade: 1, fadeDur: 0.5 },
        { narration: this.n('Satu tahun kemudian. Raden Wijaya kembali — bukan dengan pasukan Jawa, tapi dengan kuda dari negeri jauh.', 'One year later. Raden Wijaya returns — not with a Javanese army, but with horses from a distant land.'), hold: 2.0 },
        { cam: { x: 0, y: 8, z: 15, lx: 0, ly: 2, lz: -8, dur: 0.2 } },
        { fade: 0, fadeDur: 0.9 },
        { cam: { x: 0, y: 6.5, z: 12, lx: 0, ly: 1.8, lz: -8, dur: 2.6 } },
        { fade: 1, fadeDur: 0.5 },
        { banner: { ...this.ban('I2'), dur: 3000 } },
        { fade: 1, fadeDur: 0.4 },
        { snap: true },
        { fade: 0, fadeDur: 0.6 },
      ]);
      await this.say('hutanOutro');
      await this.say('kediriIntro');
      await this.playGerbang();
      this.sfx.stopMusic();
      await this.say('kediriVictory');
    }

    // ============ BABAK II ============
    if (fromAct !== 'pantai' && fromAct !== 'alun') {
      await this.enterArena('pantai');
      await this.cutscene.play([
        { fade: 1, fadeDur: 0.5 },
        { cam: { x: -8, y: 6, z: 6, lx: 0, ly: 1.6, lz: -8, dur: 0.2 } },
        { fade: 0, fadeDur: 0.9 },
        { narration: this.n('Kediri jatuh. Pasukan asing itu tidak pulang. Mereka menghitung jarahan di pantai dan mulai menagih.', 'Kediri has fallen. The foreign troops do not leave. They count loot on the beach and begin to collect.'), hold: 2.2 },
        { fade: 1, fadeDur: 0.5 },
        { banner: { ...this.ban('II'), dur: 3000 } },
        { fade: 1, fadeDur: 0.4 },
        { snap: true },
        { fade: 0, fadeDur: 0.6 },
      ]);
      await this.say('pantaiIntro');
      await this.playPantai();
      this.sfx.stopMusic();
      await this.say('pantaiVictory');
      this.card(
        this.n('MAJAPAHIT BERDIRI', 'MAJAPAHIT IS BORN'),
        this.n('10 NOVEMBER 1293 · PENOBATAN RADEN WIJAYA', '10 NOVEMBER 1293 · THE CROWNING OF RADEN WIJAYA')
      );
      this.sfx.gong();
      await this.wait(3200);
    }

    // ============ BABAK III ============
    await this.enterArena('alun');
    this.player.hp = this.player.maxHp;
    await this.cutscene.play([
      { fade: 1, fadeDur: 0.6 },
      { cam: { x: -10, y: 9, z: 16, lx: 0, ly: 2, lz: -4, dur: 0.2 } },
      { fade: 0, fadeDur: 0.9 },
      { narration: this.n('Dua tahun kemudian. Rawa itu sekarang kota: bata merah, kanal, dan perancah yang belum selesai.', 'Two years later. The swamp is now a city: red brick, canals, and scaffolding not yet taken down.'), hold: 2.2 },
      { cam: { x: 8, y: 3.6, z: 6, lx: 0, ly: 1.6, lz: -6, dur: 2.6 } },
      { narration: this.n('Dan di kota yang baru setengah jadi, sudah ada orang yang merasa tidak dibayar.', 'And in a city barely half built, there is already a man who feels unpaid.'), hold: 1.8 },
      { fade: 1, fadeDur: 0.5 },
      { banner: { ...this.ban('III'), dur: 3400 } },
      { fade: 1, fadeDur: 0.4 },
      { snap: true },
      { fade: 0, fadeDur: 0.6 },
    ]);

    await this.say('alunIntro');
    await this.courtScene();
    await this.playAlun();

    // ============ ANTARBABAK: III → IV ============
    this.sfx.stopMusic();
    this.sfx.gong();
    this.player.dead = false;
    await this.say('alunVictory');
    await this.cutscene.play([
      { fade: 1, fadeDur: 0.7 },
      { narration: this.n('Tahun 1295. Majapahit belajar sesuatu yang tidak akan pernah ia lupakan: kawan seperjuangan bisa menjadi musuh pertama.', '1295. Majapahit learns something it will never forget: the first enemy is often a friend.'), hold: 2.4 },
      { narration: this.n('Keris Ranggalawe disimpan. Setiap generasi Wira akan mendengarnya berbisik.', "Ranggalawe's keris is kept. Every generation of Wira will hear it whisper."), hold: 2.4 },
      { narration: this.n('Dua puluh satu tahun kemudian, raja yang baru tidak ingin mendengar bisikan apa pun.', 'Twenty-one years later, the new king does not wish to hear any whispering at all.'), hold: 2.2 },
    ]);

    // ============ BABAK IV — PETA UNTUK LAMAJANG (1316) ============
    await this.enterArena('pejarakan');
    await this.cutscene.play([
      { fade: 1, fadeDur: 0.6 },
      { cam: { x: -9, y: 8.5, z: 15, lx: 0, ly: 2, lz: -4, dur: 0.2 } },
      { fade: 0, fadeDur: 0.9 },
      { narration: this.n('Lamajang, 1316. Pagar bambu, parit, dan asap. Sebuah benteng yang dibangun bukan untuk menyerang, tapi karena seseorang takut.', 'Lamajang, 1316. Bamboo palisade, ditch, and smoke. A fort built not to attack, but because someone was afraid.'), hold: 2.4 },
      { cam: { x: 7, y: 4.2, z: 5.5, lx: 0, ly: 1.6, lz: -7, dur: 2.6 } },
      { narration: this.n('Di dalamnya: seorang patih yang membunuh Kebo Rubuh supaya Majapahit bisa berdiri — dan sekarang harus dibuktikan sebagai pengkhianat.', 'Inside: the patih who killed Kebo Rubuh so Majapahit could exist — and who must now be proven a traitor.'), hold: 2.4 },
      { fade: 1, fadeDur: 0.5 },
      { banner: { ...this.ban('IV'), dur: 3400 } },
      { snap: true },
      { fade: 0, fadeDur: 0.6 },
    ]);

    await this.say('lamajangIntro');
    await this.mapScene();
    await this.playPejarakan();

    // ============ ANTARBABAK: IV → V ============
    this.sfx.stopMusic();
    this.sfx.gong();
    this.player.dead = false;
    await this.say('lamajangVictory');
    await this.cutscene.play([
      { fade: 1, fadeDur: 0.7 },
      { narration: this.n('1316. Nambi mati di dalam bentengnya sendiri, bersama seluruh keluarganya. Yang selamat dari rombongan itu, Ra Semi, lari ke timur dan bergabung dengan Ra Kuti.', '1316. Nambi dies inside his own fort, with his whole family. The one survivor of that party, Ra Semi, rides east and joins Ra Kuti.'), hold: 2.6 },
      { narration: this.n('Tiga tahun kemudian, pada satu malam, kawan-kawan itu akan masuk ke istana. Raja akan lari keluar kota dengan hanya seorang pengawal bernama Gajah Mada.', 'Three years later, on one night, those friends will walk into the palace. The king will flee the capital with a single guard named Gajah Mada.'), hold: 2.6 },
    ]);

    // ============ BABAK V — MALAM KETIKA RAJA MELARIKAN DIRI (1319) ============
    await this.enterArena('istana');
    await this.cutscene.play([
      { fade: 1, fadeDur: 0.6 },
      { cam: { x: -8.5, y: 7.5, z: 13, lx: 0, ly: 2, lz: -6, dur: 0.2 } },
      { fade: 0, fadeDur: 0.9 },
      { narration: this.n('Trowulan, 1319. Pendopo yang dua puluh enam tahun lalu belum ada, sekarang berdiri dengan tiang kayu dan atap sirap.', 'Trowulan, 1319. The pavilion that did not exist twenty-six years ago now stands on wooden pillars and a shingled roof.'), hold: 2.4 },
      { cam: { x: 6.5, y: 3.8, z: 4.5, lx: 0, ly: 1.7, lz: -6, dur: 2.8 } },
      { narration: this.n('Malam ini tujuh pengawal istana berjalan masuk membawa obor. Mereka tidak datang untuk menyerang kerajaan. Mereka datang untuk menagih.', 'Tonight seven palace guards walk in carrying torches. They did not come to attack a kingdom. They came to collect.'), hold: 2.6 },
      { fade: 1, fadeDur: 0.5 },
      { banner: { ...this.ban('V'), dur: 3600 } },
      { snap: true },
      { fade: 0, fadeDur: 0.6 },
    ]);

    await this.say('istanaIntro');
    await this.watchScene();
    await this.playIstana();

    // ============ ANTARBABAK: V → VI ============
    this.sfx.stopMusic();
    this.sfx.gong();
    this.player.dead = false;
    await this.say('istanaVictory');
    await this.cutscene.play([
      { fade: 1, fadeDur: 0.7 },
      { narration: this.n('1319. Ra Kuti mati di halaman istananya sendiri. Ra Semi lari lagi. Gajah Mada pulang dari Badander dengan raja yang selamat — dan diangkat menjadi patih Kahuripan.', '1319. Ra Kuti dies in his own palace courtyard. Ra Semi runs again. Gajah Mada returns from Badander with a living king — and is made patih of Kahuripan.'), hold: 2.8 },
      { narration: this.n('Sembilan tahun kemudian, seorang tabib bernama Ra Tanca menusuk raja di kamarnya. Tidak ada yang tahu siapa yang menyuruh. Takhta jatuh ke tangan seorang perempuan.', 'Nine years later, a healer named Ra Tanca stabs the king in his own room. No one ever learns who ordered it. The throne passes to a woman.'), hold: 2.8 },
      { narration: this.n('Rangga Wira sudah tua. Ia menyerahkan tombaknya — dan keris Ranggalawe — kepada anaknya, Bagus Wira.', "Rangga Wira is old. He hands his spear — and Ranggalawe's keris — to his son, Bagus Wira."), hold: 2.6 },
    ]);

    // ============ BABAK VI — SUMPAH PALAPA (1331–1336) ============
    await this.enterArena('sadeng');
    await this.cutscene.play([
      { fade: 1, fadeDur: 0.6 },
      { cam: { x: -9, y: 8, z: 14, lx: 0, ly: 2, lz: -5, dur: 0.2 } },
      { fade: 0, fadeDur: 0.9 },
      { narration: this.n('Sadeng, 1331. Lereng berbatu di ujung timur, teras batu kering, dan panji desa yang sudah lama tidak diganti.', 'Sadeng, 1331. A rocky slope at the eastern edge, dry-stone terraces, and village banners long since unchanged.'), hold: 2.4 },
      { cam: { x: 7, y: 4, z: 5, lx: 0, ly: 1.7, lz: -6, dur: 2.6 } },
      { narration: this.n('Desa ini menutup pintunya karena sepuluh tahun suratnya tidak pernah dibalas. Sekarang Trowulan datang — bukan dengan surat.', 'This village closed its gates because ten years of letters were never answered. Now Trowulan comes — not with a letter.'), hold: 2.6 },
      { fade: 1, fadeDur: 0.5 },
      { banner: { ...this.ban('VI'), dur: 3600 } },
      { snap: true },
      { fade: 0, fadeDur: 0.6 },
    ]);

    await this.say('palapaIntro');
    await this.kartaScene();
    await this.playSadeng();

    // ============ PENUTUP GREYBOX ============
    this.sfx.stopMusic();
    this.sfx.gong();
    this.player.dead = false;
    await this.say('palapaVictory');
    await this.cutscene.play([
      { fade: 1, fadeDur: 0.7 },
      { narration: this.n('1331. Sadeng runtuh, Ketha menyerah. Gajah Mada menjadi patih amangkubhumi — jabatan yang dulu dipakai untuk membunuh Nambi.', '1331. Sadeng falls, Ketha surrenders. Gajah Mada becomes patih amangkubhumi — the same office once used to kill Nambi.'), hold: 2.8 },
      { narration: this.n('1336. Di depan ratu dan seluruh pejabat, ia bersumpah tidak akan merasakan buah palapa sebelum Nusantara tunduk. Tidak ada yang bertepuk tangan. Semua orang menghitung.', '1336. Before the queen and every officer, he swears he will not taste the fruit of palapa until the archipelago submits. Nobody applauds. Everyone is counting.'), hold: 2.9 },
      { narration: this.n('Dua puluh satu tahun kemudian, di lapangan Bubat, sumpah itu akan menagih harganya — dan yang membayar bukan orang yang bersumpah.', 'Twenty-one years later, on the field of Bubat, that oath will present its bill — and the ones who pay will not be the man who swore it.'), hold: 2.9 },
    ]);

    // ============ BABAK VI · BAGIAN 2 — MEMBANGUN TROWULAN (1334–1350) ============
    await this.buildScene();

    // ============ BABAK VII — BUBAT (1357) ============
    await this.enterArena('bubat');
    await this.cutscene.play([
      { fade: 1, fadeDur: 0.6 },
      { cam: { x: 0, y: 9, z: 15, lx: 0, ly: 2, lz: -4, dur: 0.2 } },
      { fade: 0, fadeDur: 1.0 },
      { narration: this.n('Lapangan utara Majapahit, 1357. Pagar bambu, kemah kain putih, dan seorang putri Sunda yang datang untuk menikah dengan raja.', 'The northern field of Majapahit, 1357. Bamboo fences, white canvas tents, and a Sunda princess who came to marry a king.'), hold: 2.6 },
      { cam: { x: 7.5, y: 4.2, z: 6, lx: 0, ly: 1.8, lz: -6, dur: 2.8 } },
      { narration: this.n('Ada dua cara membaca kedatangan itu: sebuah keluarga yang sederajat, atau sebuah upeti yang berjalan sendiri ke pintu. Majapahit memilih salah satunya.', 'There are two ways to read that arrival: a family of equal rank, or tribute that walked itself to the door. Majapahit picks one.'), hold: 2.8 },
      { fade: 1, fadeDur: 0.5 },
      { banner: { ...this.ban('VII'), dur: 3600 } },
      { snap: true },
      { fade: 0, fadeDur: 0.6 },
    ]);

    await this.say('bubatIntro');
    await this.protokolScene();
    await this.playBubat();

    // ============ PENUTUP GREYBOX ============
    this.sfx.stopMusic();
    this.sfx.gong();
    this.player.dead = false;
    await this.say('bubatVictory');
    await this.cutscene.play([
      { fade: 1, fadeDur: 0.8 },
      { narration: this.n('1357. Rombongan Sunda musnah di lapangan yang mereka kira akan menjadi tempat pernikahan. Prabu Maharaja Linggabuana gugur bersama para menterinya; Dyah Pitaloka memilih mengakhiri hidupnya sendiri daripada menjadi bagian dari perjanjian itu.', '1357. The Sunda party is wiped out on the field they believed would host a wedding. Prabu Maharaja Linggabuana falls with his ministers; Dyah Pitaloka chooses to end her own life rather than be part of that agreement.'), hold: 3.2 },
      { narration: this.n('Hayam Wuruk tidak pernah benar-benar pulih. Gajah Mada — yang sumpahnya menggerakkan semua ini — kehilangan kepercayaan raja, dan Mahapatih yang menaklukkan Nusantara itu menghabiskan sisa hidupnya dalam keheningan.', 'Hayam Wuruk never truly recovers. Gajah Mada — whose oath set all of this in motion — loses the king\'s trust, and the Mahapatih who subdued the archipelago spends his last years in silence.'), hold: 3.2 },
      { narration: this.n('Bagus Wira pulang ke Trowulan tanpa upacara. Keris Ranggalawe ia gantung di dinding, dan untuk pertama kalinya dalam empat puluh tahun ia tidak memasangnya lagi.', 'Bagus Wira returns to Trowulan without ceremony. He hangs Ranggalawe\'s keris on the wall, and for the first time in forty years he does not put it on again.'), hold: 3.0 },
      { narration: this.n('Empat puluh tujuh tahun kemudian, kerajaan yang dibangun dengan sumpah itu akan berkelahi dengan dirinya sendiri — dan tidak ada yang tersisa untuk ditaklukkan.', 'Forty-seven years later, the kingdom built on that oath will fight itself — and there will be nothing left to conquer.'), hold: 3.0 },
    ]);

    // ============ BABAK VIII — PAREGREG (1404–1406) ============
    await this.enterArena('paregreg');
    await this.cutscene.play([
      { fade: 1, fadeDur: 0.6 },
      { cam: { x: 0, y: 8.6, z: 15, lx: 0, ly: 2, lz: -3, dur: 0.2 } },
      { fade: 0, fadeDur: 1.0 },
      { narration: this.n('Sungai Paregreg, 1404. Jembatan bambu ini menghubungkan dua kemah yang benderanya hanya berbeda warna: merah-krem dan hitam-merah.', 'The Paregreg river, 1404. A bamboo bridge connects two camps whose banners differ only in colour: red-cream and black-red.'), hold: 2.8 },
      { cam: { x: -7, y: 4.0, z: 7, lx: 0, ly: 1.6, lz: -4, dur: 2.8 } },
      { narration: this.n('Hayam Wuruk wafat pada 1389. Gajah Mada sudah lama tiada. Yang tersisa dua keluarga yang sama-sama merasa berhak atas satu kerajaan — dan sawah di antara mereka.', 'Hayam Wuruk died in 1389. Gajah Mada is long gone. What is left is two families who both believe they are owed one kingdom — and the rice fields between them.'), hold: 3.0 },
      { fade: 1, fadeDur: 0.5 },
      { banner: { ...this.ban('VIII'), dur: 3600 } },
      { snap: true },
      { fade: 0, fadeDur: 0.6 },
    ]);

    await this.say('paregregIntro');
    await this.suratScene();
    await this.playParegreg();

    // ============ PENUTUP GREYBOX ============
    this.sfx.stopMusic();
    this.sfx.gong();
    this.player.dead = false;
    await this.say('paregregVictory');
    await this.cutscene.play([
      { fade: 1, fadeDur: 0.8 },
      { narration: this.n('1406. Perang saudara berakhir dengan Bhre Wirabhumi terbunuh dalam pelariannya dari istana timur. Wikramawardhana menang atas kerajaan yang separuh sudah terbakar oleh perangnya sendiri.', '1406. The family war ends with Bhre Wirabhumi killed as he flees the eastern palace. Wikramawardhana wins a kingdom that his own war has half burned.'), hold: 3.2 },
      { narration: this.n('Pajak naik, wilayah lepas, dan pelabuhan-pelabuhan mulai mengirim upeti ke tempat lain. Tidak ada yang runtuh dalam satu malam; kerajaan besar selalu habis pelan-pelan.', 'Taxes rise, territories slip, and the harbours begin to send tribute elsewhere. Nothing collapses in a single night; great kingdoms are always spent slowly.'), hold: 3.2 },
      { narration: this.n('Wira Danta pulang ke Trowulan dan menggantung keris Ranggalawe di dinding, seperti kakek buyutnya dulu. Di halaman, anaknya bertanya apakah perangnya sudah selesai.', "Wira Danta returns to Trowulan and hangs Ranggalawe's keris on the wall, as his great-grandfather once did. Outside, his child asks whether the war is over."), hold: 3.0 },
      { narration: this.n('Tujuh puluh dua tahun kemudian, pada 1478, sebuah tarikh akan menulis empat kata tentang akhir semua ini.', 'Seventy-two years later, in 1478, a date will write four words about the end of all this.'), hold: 3.0 },
    ]);

    // ============ NG+ : SELINGAN HUJAN (1477) ============
    if (this.ngPlus) await this.playHujan();

    // ============ BABAK IX — SIRNA ILANG KERTANING BHUMI (1478) ============
    await this.enterArena('sirna');
    await this.cutscene.play([
      { fade: 1, fadeDur: 0.6 },
      { cam: { x: 0, y: 8.4, z: 15, lx: 0, ly: 2, lz: -3, dur: 0.2 } },
      { fade: 0, fadeDur: 1.0 },
      { narration: this.n('Trowulan, 1478. Kanal yang dulu mengalirkan air ke seluruh kota sekarang kering dan pecah.', 'Trowulan, 1478. The canal that once carried water across the whole city is now dry and cracked.'), hold: 2.6 },
      { cam: { x: 6.5, y: 3.6, z: 6.0, lx: -2, ly: 1.4, lz: -6, dur: 2.8 } },
      { narration: this.n('Pasar kosong sejak tahun lalu. Los-los berdiri tanpa pedagang, dan gerbang yang tidak lagi dijaga siapa pun.', 'The market has been empty since last year. The stalls stand without sellers, and the gates are kept by no one.'), hold: 2.8 },
      { cam: { x: -7, y: 4.2, z: 6.5, lx: 0, ly: 1.7, lz: -5, dur: 2.8 } },
      { narration: this.n('Di kanselir, seorang juru tulis bernama Suta Wira menghitung apa yang masih bisa dibawa keluar: tiga peti, dan waktu sampai gerbang terakhir jatuh.', 'In the chancery, a scribe named Suta Wira is counting what can still be carried out: three chests, and the time until the last gate falls.'), hold: 3.0 },
      { fade: 1, fadeDur: 0.5 },
      { banner: { ...this.ban('IX'), dur: 4200 } },
      { snap: true },
      { fade: 0, fadeDur: 0.6 },
    ]);

    await this.say('sirnaIntro');
    await this.arsipScene();
    await this.playSirna();

    // ============ EPILOG ============
    this.sfx.stopMusic();
    this.sfx.gong();
    this.player.dead = false;
    await this.say('sirnaVictory');
    await this.cutscene.play([
      { fade: 1, fadeDur: 1.0 },
      { narration: this.n('1478. Sebuah tarikh menulis empat kata untuk kerajaan yang pernah menaklukkan seluruh Nusantara: sirna ilang kertaning bhumi — hilang, dan hilanglah kemakmuran bumi.', '1478. A chronicle writes four words for the kingdom that once subdued the whole archipelago: sirna ilang kertaning bhumi — gone, and the prosperity of the earth gone with it.'), hold: 3.6 },
      { narration: this.n('Tidak ada upacara. Tidak ada raja yang menyerahkan mahkota di depan orang banyak. Hanya kota yang pelan-pelan berhenti, dan orang-orang yang memilih pulang ke desanya masing-masing.', 'There is no ceremony. No king hands over a crown in front of a crowd. Only a city that slowly stops, and people who choose to go home to their own villages.'), hold: 3.4 },
      { narration: this.n('Namun yang dibawa Suta Wira keluar dari kota itu tidak ikut hilang: daftar desa, silsilah, dan satu lempeng batu yang menyebut nama-nama yang tidak boleh dilupakan.', 'But what Suta Wira carried out of that city did not vanish with it: village lists, a genealogy, and one slab of stone naming the people who must not be forgotten.'), hold: 3.4 },
      { narration: this.n('Empat ratus tahun kemudian, orang-orang yang tinggal di tanah itu masih menyebut nama Majapahit — meskipun tidak ada satu pun dari mereka yang pernah melihat pasukannya.', 'Four hundred years later, the people living on that land still say the name Majapahit — though not one of them has ever seen its army.'), hold: 3.4 },
    ]);
    this.card(t('finalCardTitle'), t('finalCardSub'));
    await this.wait(4200);
    this.ui.card.classList.remove('on');

    // ---- ringkasan semua pilihan, lalu TAMAT ----
    await this.openScene(this.ringkasan, LANG.current);
    markFinished();
    this.finalEnd = true;
    this.showEnd(true);
  }

  // ======================= BABAK VI · BAGIAN 2 : MEMBANGUN TROWULAN (1334–1350) =======================
  /**
   * Satu-satunya bagian tanpa pedang: mini-game membangun kota (src/build.js).
   * Hasilnya bukan hiasan — kemakmuran kota menjadi pulih darah per gelombang, darah maksimum,
   * dan jumlah prajurit yang masih berdiri di gerbang tahun 1478.
   */
  async buildScene() {
    await this.enterArena('alun');            // latar: alun-alun Trowulan yang akan dibangun
    this.sfx.setTension(1);
    await this.cutscene.play([
      { fade: 1, fadeDur: 0.6 },
      { cam: { x: -8, y: 7, z: 13, lx: 0, ly: 1.5, lz: -4, dur: 0.2 } },
      { fade: 0, fadeDur: 0.9 },
      { narration: this.n('Trowulan, 1334. Untuk pertama kalinya dalam empat puluh tahun tidak ada tentara yang harus dihadapi di gerbang. Ada kota yang harus dibangun.', 'Trowulan, 1334. For the first time in forty years there is no army at the gate. There is a city to build.'), hold: 2.8 },
      { narration: this.n('Bagus Wira duduk di balai pekerjaan dengan satu peta kosong, satu buku kas, dan lima tahun sebelum patih amangkubhumi menagih hasilnya.', 'Bagus Wira sits in the works hall with one empty map, one ledger, and five years before the mahapatih asks for results.'), hold: 2.8 },
      { fade: 1, fadeDur: 0.5 },
      { banner: { ...this.ban('VI2'), dur: 3400 } },
      { snap: true },
      { fade: 0, fadeDur: 0.6 },
    ]);
    await this.say('buildIntro');
    this.buildOpen = true;
    const r = await this.openScene(this.build, LANG.current);
    this.buildOpen = false;
    this.buildResult = r;
    this.buildPicks = r;
    this.healBonus += r.heal || 0;
    this.siegeAllies = Math.min(6, 2 + (r.allies || 0));     // dua prajurit tua selalu ada di gerbang 1478
    const lang = LANG.current;
    const fx = lang === 'ID'
      ? `KEMAKMURAN ${r.makmur} · PULIH +${r.heal}/GELOMBANG · DARAH +${r.hp} · ${this.siegeAllies} PRAJURIT DI 1478`
      : `PROSPERITY ${r.makmur} · HEAL +${r.heal}/WAVE · HP +${r.hp} · ${this.siegeAllies} SOLDIERS IN 1478`;
    this.card(lang === 'ID' ? r.name : r.nameEn, fx);
    await this.wait(3200);
    this.ui.card.classList.remove('on');
    this.showSubtitle(lang === 'ID' ? r.text : r.textEn, 3200);
    await this.wait(900);
  }

  /** adegan non-tempur: BALAI PETA — memilih urutan serangan */
  async mapScene() {
    this.mapOpen = true;
    const picks = await this.openScene(this.warMap, LANG.current);
    this.mapOpen = false;
    this.plan = picks.plan;

    // ---- efek rencana ----
    if (picks.plan === 'pejarakan') {
      this.wave1Minus = 1;
      this.bossHpMult = 1.10;
    } else if (picks.plan === 'ganding') {
      this.wave2Plus = 1;
      this.bossHpMult = 0.85;
    } else if (picks.plan === 'kepung') {
      this.wave1Plus = 1;
      this.wave2Plus = 1;
      this.bossHpMult = 0.70;
    }
    if (picks.envoy) this.healBonus += 10;

    const label = { pejarakan: 'PEJARAKAN → GANDING → LAMAJANG', ganding: 'GANDING → PEJARAKAN → LAMAJANG', kepung: 'KEPUNG LAMAJANG' };
    this.showSubtitle(t('mapDone', label[picks.plan] || picks.plan), 2600);
    this.sfx.gong();
    await this.wait(1100);
  }

  /** adegan non-tempur: menunjuk patih & senopati */
  async courtScene() {
    this.courtOpen = true;
    const picks = await this.openScene(this.court, LANG.current);
    this.courtOpen = false;
    this.appoint = picks;
    const nama = (id) => id.toUpperCase();

    // efek jabatan
    if (picks.patih === 'nambi') this.healBonus = 20;
    if (picks.patih === 'ranggalawe') this.bossHpMult = 0.8;
    if (picks.patih === 'wiraraja') this.wave1Minus = 1;
    if (picks.senopati === 'sora') this.player.cleaveCdMult = 0.66;
    if (picks.senopati === 'anabrang') this.player.regenMult = 1.3;

    this.showSubtitle(t('courtDone', nama(picks.patih), nama(picks.senopati)), 2600);
    this.sfx.gong();
    await this.wait(900);
  }

  // ======================= BARA API (pembakar & fase 2 Ra Kuti) =======================
  // geometri & material bara dibagi semua api (dulu dibuat baru tiap kendi → bocor GPU)
  get _fireRes() {
    if (!this.__fireRes) {
      this.__fireRes = {
        ashGeo: new THREE.CircleGeometry(1.0, 9), ashMat: new THREE.MeshBasicMaterial({ color: 0x241209, transparent: true, opacity: 0.85 }),
        tongueGeo: new THREE.ConeGeometry(0.34, 0.9, 5), tongueMat: new THREE.MeshBasicMaterial({ color: 0xff8a2b, transparent: true, opacity: 0.9 }),
        coreGeo: new THREE.ConeGeometry(0.18, 0.55, 5), coreMat: new THREE.MeshBasicMaterial({ color: 0xffe07a, transparent: true, opacity: 0.95 }),
      };
    }
    return this.__fireRes;
  }

  spawnFire(pos, life = 6) {
    const R = this._fireRes;
    const g = new THREE.Group();
    const ash = new THREE.Mesh(R.ashGeo, R.ashMat);
    ash.rotation.x = -Math.PI / 2;
    ash.position.y = 0.03;
    g.add(ash);
    const tongue = new THREE.Mesh(R.tongueGeo, R.tongueMat);
    tongue.position.y = 0.45;
    g.add(tongue);
    const core = new THREE.Mesh(R.coreGeo, R.coreMat);
    core.position.y = 0.32;
    g.add(core);
    const light = new THREE.PointLight(0xff7a24, 1.3, 6.5, 2);
    light.position.y = 0.8;
    g.add(light);
    g.position.set(pos.x, 0, pos.z);
    this.scene.add(g);
    this.fires.push({ group: g, tongue, core, light, t: 0, life });
    return this.fires[this.fires.length - 1];
  }

  clearFires() {
    (this.fires || []).forEach((f) => this.scene.remove(f.group));
    this.fires = [];
  }

  updateFires(dt) {
    const p = this.player.pos;
    for (let i = this.fires.length - 1; i >= 0; i--) {
      const f = this.fires[i];
      f.t += dt;
      const flick = 0.82 + Math.sin(f.t * 17 + i) * 0.18;
      f.tongue.scale.set(1, flick, 1);
      f.core.scale.set(1, 0.8 + Math.sin(f.t * 23 + i) * 0.2, 1);
      f.light.intensity = 1.1 * flick;
      f.group.rotation.y += dt * 0.5;

      // terbakar sampai habis
      if (f.t > f.life) {
        this.scene.remove(f.group);
        this.fires.splice(i, 1);
        continue;
      }
      if (!this.player.alive) continue;
      // berdiri di dalam bara → darah mengalir
      const d = Math.hypot(p.x - f.group.position.x, p.z - f.group.position.z);
      if (d < 0.95) {
        this._burnT = (this._burnT || 0) + dt;
        if (this._burnT > 0.55) {
          this._burnT = 0;
          this.player.hp = Math.max(0, this.player.hp - 5);
          this.shake = Math.min(1, this.shake + 0.18);
          this.spawnBurst(new THREE.Vector3(p.x, 0.2, p.z), 3, 0xff8a2b);
          if (this.player.hp <= 0) this.player.dead = true;      // 'alive' getter hanya-baca: menugaskannya melempar TypeError & membekukan loop
        }
      }
    }
  }

  /** adegan non-tempur: MALAM PENJAGAAN — bagi pengawal ke pintu istana */
  async watchScene() {
    this.guardOpen = true;
    const picks = await this.openScene(this.nightWatch, LANG.current, 3);
    this.guardOpen = false;
    this.guardPosts = picks.posts;

    // efek penempatan pengawal
    if (picks.posts.includes('gerbang')) this.wave1Minus = 1;
    if (picks.posts.includes('pasar')) this.wave2Minus = 1;
    if (picks.posts.includes('pendopo')) this.bossAddsMinus = 1;
    if (picks.posts.includes('dapur')) this.healBonus += 12;

    const names = { gerbang: 'GERBANG UTARA', pasar: 'PINTU PASAR', pendopo: 'PINTU DALAM', dapur: 'LORONG DAPUR' };
    const open = ['gerbang', 'pasar', 'pendopo', 'dapur'].filter((k) => !picks.posts.includes(k));
    this.showSubtitle(t('guardDone', picks.posts.map((k) => names[k]).join(' · ')), 2600);
    this.sfx.gong();
    await this.wait(900);

    if (open.length) {
      const left = names[open[0]];
      this.showSubtitle(
        LANG.current === 'ID'
          ? `${left} kosong. Kau akan mendengarnya dari orang yang mati di sana.`
          : `${left} is empty. You will hear about it from the men who die there.`,
        3000
      );
      await this.wait(1200);
    }
  }

  /** jaring: pemain melambat & tidak bisa mengelak sebentar */
  netPlayer() {
    this.player.netT = 1.35;
    this.showSubtitle(
      LANG.current === 'ID' ? 'Jaring! Kau melambat — tidak bisa mengelak sebentar.' : 'Net! You are slowed — no dodging for a moment.',
      1700
    );
    this.spawnBurst(this.player.pos.clone().setY(1.0), 5, 0xbfae86);
  }

  /** adegan non-tempur: KARTA — membangun kota & menarik pajak */
  async kartaScene() {
    this.kartaOpen = true;
    const picks = await this.openScene(this.karta, LANG.current, 3);
    this.kartaOpen = false;
    this.kartaPicks = picks;

    // ---- tenaga kerja ----
    const kanal = picks.labor.kanal || 0;
    const pasar = picks.labor.pasar || 0;
    const benteng = picks.labor.benteng || 0;
    if (kanal) this.healBonus += 8 * kanal;
    if (pasar) this.player.regenMult *= 1 + 0.12 * pasar;
    if (benteng) this.wave1Minus += benteng;

    // ---- pajak ----
    if (picks.tax === 'ringan') {
      this.wave2Minus += 1;
      this.player.cleaveCdMult += 0.17;          // 12 dtk → ±14 dtk
    } else if (picks.tax === 'berat') {
      this.wave1Plus += 1;
      this.wave2Plus += 1;
      this.player.cleaveCdMult = Math.max(0.5, this.player.cleaveCdMult - 0.25);
      this.healBonus += 10;
    }

    const laborTxt = [kanal ? `KANAL×${kanal}` : '', pasar ? `PASAR×${pasar}` : '', benteng ? `BENTENG×${benteng}` : '']
      .filter(Boolean).join(' + ') || '—';
    const taxTxt = { ringan: 'RINGAN', sedang: 'SEDANG', berat: 'BERAT' }[picks.tax] || '—';
    this.showSubtitle(t('kartaDone', laborTxt, taxTxt), 2800);
    this.sfx.gong();
    await this.wait(1000);
  }

  // ======================= ARENA 7 : SADENG =======================
  async playSadeng() {
    this.sfx.setTension(2);
    this.sfx.startMusic();

    const waves = WAVES.sadeng;
    for (let i = 0; i < waves.length; i++) {
      const w = waves[i];
      this.wave = i + 1;
      this.hud.wave.textContent = t('waveOf', i + 1, waves.length + 1, '6');
      this.sfx.setTension(w.tension);

      if (w.scene) await this.say(w.scene);

      let list = w.spawn.slice();
      if (i === 0) {
        for (let k = 0; k < (this.wave1Plus || 0); k++) list.push(['sadeng', { x: k ? 4.6 : -4.6, z: -4.2 }]);
        if (this.wave1Minus) list = list.slice(0, Math.max(1, list.length - this.wave1Minus));
      } else {
        for (let k = 0; k < (this.wave2Plus || 0); k++) list.push(['sadeng', { x: k ? 5.6 : -5.6, z: 0.4 }]);
        if (this.wave2Minus) {
          const idx = list.findIndex(([type]) => type === 'penjaring');
          if (idx >= 0) list.splice(idx, 1);
        }
      }

      this.spawnAt(list, w.enterDelay);
      await this.waitForClear();
      this.healPlayer(18);
      this.showSubtitle(t('heal'), 1400);
      await this.wait(700);
      await this.tightenStage(1, 1.35);
      await this.wait(500);
    }

    await this.runBoss('sadeng', '6');
    await this.wait(600);
  }

  /** adegan non-tempur: PROTOKOL — bagaimana rombongan Sunda disambut */
  async protokolScene() {
    this.protokolOpen = true;
    const out = await this.openScene(this.protokol, LANG.current);
    this.protokolOpen = false;
    this.protokolPick = out.choice;

    if (out.choice === 'adat') {
      this.wave1Minus += 1;
      this.healBonus += 12;
    } else if (out.choice === 'diri') {
      this.wave1Plus += 1;
      this.wave2Plus += 1;
      this.player.cleaveCdMult = Math.max(0.5, this.player.cleaveCdMult - 0.2);
    } else if (out.choice === 'patih') {
      this.wave2Minus += 1;
      this.bossAddsPlus += 1;
    }

    const label = {
      adat: LANG.current === 'ID' ? 'SAMBUT SEBAGAI RAJA' : 'RECEIVED AS KINGS',
      diri: LANG.current === 'ID' ? 'TUNTUT SEBAGAI BAWAHAN' : 'DEMANDED SUBMISSION',
      patih: LANG.current === 'ID' ? 'SERAHKAN PADA PATIH' : 'LEFT TO THE PATIH',
    }[out.choice] || '—';
    this.showSubtitle(t('protokolDone', label), 2600);
    this.sfx.gong();
    await this.wait(900);
  }

  // ======================= ARENA 8 : BUBAT =======================
  async playBubat() {
    this.sfx.setTension(2);
    this.sfx.startMusic();

    const waves = WAVES.bubat;
    for (let i = 0; i < waves.length; i++) {
      const w = waves[i];
      this.wave = i + 1;
      this.hud.wave.textContent = t('waveOf', i + 1, waves.length + 1, '7');
      this.sfx.setTension(w.tension);

      if (w.scene) await this.say(w.scene);

      let list = w.spawn.slice();
      if (i === 0) {
        for (let k = 0; k < (this.wave1Plus || 0); k++) list.push(['sunda', { x: k ? 5.2 : -5.2, z: -3.4 }]);
        if (this.wave1Minus) list = list.slice(0, Math.max(1, list.length - this.wave1Minus));
      } else {
        for (let k = 0; k < (this.wave2Plus || 0); k++) list.push(['sunda', { x: k ? 5.0 : -5.0, z: 0.6 }]);
        if (this.wave2Minus) {
          const idx = list.findIndex(([type]) => type === 'sundaPanah');
          if (idx >= 0) list.splice(idx, 1);
        }
      }

      this.spawnAt(list, w.enterDelay);
      await this.waitForClear();
      this.healPlayer(16);
      this.showSubtitle(t('heal'), 1400);
      await this.wait(700);
      await this.tightenStage(1, 1.3);
      await this.wait(500);
    }

    await this.runBoss('bubat', '7');
    await this.wait(600);
  }

  /** adegan non-tempur: SURAT DAN CAP — memilih pihak dalam perang saudara */
  async suratScene() {
    this.suratOpen = true;
    const out = await this.openScene(this.surat, LANG.current);
    this.suratOpen = false;
    this.suratPick = out.choice;

    if (out.choice === 'barat') {
      this.wave1Minus += 1;
      this.wave2Plus += 1;
      this.healBonus += 10;
    } else if (out.choice === 'timur') {
      this.wave1Plus += 1;
      this.wave2Minus += 1;
      this.player.regenMult *= 1.15;
    } else if (out.choice === 'bakar') {
      this.wave1Minus += 1;
      this.wave2Minus += 1;
      this.player.cleaveCdMult += 0.2;
      this.bossAddsPlus += 1;
    }

    const label = {
      barat: LANG.current === 'ID' ? 'CAP TROWULAN' : 'SEAL OF TROWULAN',
      timur: LANG.current === 'ID' ? 'CAP BLAMBANGAN' : 'SEAL OF BLAMBANGAN',
      bakar: LANG.current === 'ID' ? 'TANPA CAP' : 'NO SEAL',
    }[out.choice] || '—';
    this.showSubtitle(t('suratDone', label), 2600);
    this.sfx.gong();
    await this.wait(900);
  }

  // ======================= ARENA 9 : PAREGREG =======================
  /** pihak yang dilawan: cap yang kau bawa menentukan siapa "musuh" hari ini */
  paregregFoe() {
    return this.suratPick === 'timur' ? 'prajaB' : 'prajaT';
  }

  paregregType(type, i = 0) {
    if (type !== 'prajaK') return type;
    if (this.suratPick === 'bakar') return i % 2 ? 'prajaB' : 'prajaT';
    return this.paregregFoe();
  }

  async playParegreg() {
    const foe = this.paregregFoe();
    const mapType = (type, i) => this.paregregType(type, i);

    // bos ikut menyesuaikan: panglima dari pihak yang capnya tidak kau bawa
    const B = BOSSES.paregreg;
    if (this.suratPick === 'timur') {
      B.name = 'KI JURU BARAT';
      B.title = { ID: 'PANGLIMA ISTANA BARAT · TROWULAN', EN: 'WESTERN PALACE COMMANDER · TROWULAN' };
    } else if (this.suratPick === 'barat') {
      B.name = 'KI JURU TIMUR';
      B.title = { ID: 'PANGLIMA ISTANA TIMUR · BLAMBANGAN', EN: 'EASTERN PALACE COMMANDER · BLAMBANGAN' };
    } else {
      B.name = 'KI JURU PERBATASAN';
      B.title = { ID: 'PANGLIMA TANPA ISTANA', EN: 'COMMANDER WITHOUT A PALACE' };
    }
    B.adds = [[foe, { x: -4.4, z: -8.4 }], [foe, { x: 4.4, z: -8.4 }]];
    B.addsPool = [[foe, { x: -5.6, z: -7.4 }], ['panahKota', { x: 5.6, z: -7.6 }]];

    this.sfx.setTension(2);
    this.sfx.startMusic();

    const waves = WAVES.paregreg;
    for (let i = 0; i < waves.length; i++) {
      const w = waves[i];
      this.wave = i + 1;
      this.hud.wave.textContent = t('waveOf', i + 1, waves.length + 1, '8');
      this.sfx.setTension(w.tension);

      if (w.scene) await this.say(w.scene);

      let list = w.spawn.map(([type, pos], k) => [mapType(type, k), pos]);
      if (i === 0) {
        for (let k = 0; k < (this.wave1Plus || 0); k++) list.push([foe, { x: k ? 5.4 : -5.4, z: -3.0 }]);
        if (this.wave1Minus) list = list.slice(0, Math.max(1, list.length - this.wave1Minus));
      } else {
        for (let k = 0; k < (this.wave2Plus || 0); k++) list.push([foe, { x: k ? 5.2 : -5.2, z: 0.4 }]);
        if (this.wave2Minus) {
          const idx = list.findIndex(([type]) => type === 'panahKota');
          if (idx >= 0) list.splice(idx, 1);
        }
      }

      this.spawnAt(list, w.enterDelay);
      await this.waitForClear();
      this.healPlayer(16);
      this.showSubtitle(t('heal'), 1400);
      await this.wait(700);
      await this.tightenStage(1, 1.3);
      await this.wait(500);
    }

    await this.runBoss('paregreg', '8');
    await this.wait(600);
  }

  /** adegan non-tempur: ARSIP — apa yang diselamatkan dari kanselir */
  async arsipScene() {
    this.arsipOpen = true;
    const out = await this.openScene(this.arsip, LANG.current);
    this.arsipOpen = false;
    this.arsipPick = out.choice;

    if (out.choice === 'pajak') {
      this.wave1Minus += 1;
      this.healBonus += 12;
    } else if (out.choice === 'silsilah') {
      this.wave2Minus += 1;
      this.player.regenMult *= 1.15;
    } else if (out.choice === 'prasasti') {
      this.wave1Plus += 1;
      this.wave2Plus += 1;
      this.healBonus += 18;
      this.player.cleaveCdMult = Math.max(0.5, this.player.cleaveCdMult - 0.3);
    }

    const label = {
      pajak: LANG.current === 'ID' ? 'CATATAN PAJAK' : 'TAX LEDGERS',
      silsilah: LANG.current === 'ID' ? 'SILSILAH' : 'GENEALOGY',
      prasasti: LANG.current === 'ID' ? 'PRASASTI' : 'INSCRIPTION',
    }[out.choice] || '—';
    this.showSubtitle(t('arsipDone', label), 2600);
    this.sfx.gong();
    await this.wait(900);
  }

  // ======================= ARENA 10 : SIRNA =======================
  /** SELINGAN NG+ (1477): malam hujan di jalan utara, satu gelombang + satu penjaga. */
  async playHujan() {
    await this.enterArena('hujan');
    await this.cutscene.play([
      { fade: 1, fadeDur: 0.7 },
      { cam: { x: 0, y: 7.6, z: 13.5, lx: 0, ly: 1.8, lz: -3, dur: 0.2 } },
      { fade: 0, fadeDur: 1.0 },
      { narration: this.n(NG_HUJAN.lines.ID[0], NG_HUJAN.lines.EN[0]), hold: 3.2 },
      { cam: { x: 5.6, y: 3.4, z: 5.4, lx: -2, ly: 1.4, lz: -6, dur: 2.6 } },
      { narration: this.n(NG_HUJAN.lines.ID[1], NG_HUJAN.lines.EN[1]), hold: 3.2 },
      { fade: 1, fadeDur: 0.5 },
      { banner: { ...this.ban('HJ'), dur: 3600 } },
      { snap: true },
      { fade: 0, fadeDur: 0.6 },
    ]);

    this.sfx.setTension(2);
    this.sfx.startMusic();
    const waves = WAVES.hujan;
    this.wave = 1;
    this.hud.wave.textContent = this.n('SELINGAN · GELOMBANG 1/2', 'INTERLUDE · WAVE 1/2');
    this.spawnAt(waves[0].spawn, waves[0].enterDelay);
    await this.waitForClear();
    this.healPlayer(16);
    this.showSubtitle(t('heal'), 1400);
    await this.wait(600);
    await this.tightenStage(1, 1.0);
    await this.wait(400);

    await this.runBoss('hujan', '');
    await this.wait(500);

    // epilog selingan: kembali ke warna Trowulan yang berdebu
    await this.cutscene.play([
      { fade: 1, fadeDur: 0.8 },
      { narration: this.n('Hujan berhenti sebelum subuh. Jalan itu tetap kosong, dan tidak ada satu pun naskah yang mencatat siapa yang berdiri di sana semalam.', 'The rain stops before dawn. The road stays empty, and no chronicle records who stood there that night.'), hold: 3.2 },
    ]);
  }

  /**
   * BABAK IX (1478) — PERANG BESAR. Bukan dua gelombang lalu bos: warga dievakuasi selama
   * 48 detik sementara gelombang Demak datang terus, dua panglima menerobos, kota terbakar,
   * pemanah gerbang menembak, dan prajurit sekutu (dari benteng yang kau bangun di 1350)
   * berperang di sampingmu. Setelah itu: duel terakhir.
   */
  async playSirna() {
    this.sfx.setTension(2);
    this.sfx.startMusic();
    this.hud.wave.textContent = t('waveOf', 1, 3, '9');

    // prajurit sekutu: dua orang tua yang tidak mau pergi + satu per benteng yang masih berdiri dari 1350
    const n = Math.max(2, Math.min(6, this.siegeAllies || 2));
    this.spawnAllies(n);
    await this.say('siegeStart');

    const G = [
      [['bayaran', { x: -4.2, z: -5.8 }], ['bayaran', { x: 4.2, z: -5.8 }], ['bayaran', { x: -1.8, z: -3.4 }], ['bayaran', { x: 1.8, z: -3.4 }], ['bayaran', { x: 0, z: -7.6 }]],
      [['kota', { x: -3.4, z: -6.2 }], ['kota', { x: 3.4, z: -6.2 }], ['bayaran', { x: -1.2, z: -2.8 }], ['bayaran', { x: 1.2, z: -2.8 }], ['panahKota', { x: 6.0, z: -7.4 }], ['panahKota', { x: -6.0, z: -7.4 }]],
      [['komandan', { x: 0, z: -7.2 }], ['bayaran', { x: -4.6, z: -4.0 }], ['bayaran', { x: 4.6, z: -4.0 }], ['kota', { x: -2.2, z: -6.6 }], ['kota', { x: 2.2, z: -6.6 }]],
      [['tandang', { x: -3.0, z: -6.8 }], ['bayaran', { x: 3.2, z: -3.0 }], ['bayaran', { x: -1.0, z: -2.4 }], ['bayaran', { x: 1.4, z: -5.6 }], ['panahKota', { x: 5.6, z: -7.4 }], ['kota', { x: 0, z: -7.8 }]],
      [['bayaran', { x: -5.0, z: -3.6 }], ['bayaran', { x: 5.0, z: -3.6 }], ['bayaran', { x: -2.4, z: -6.4 }], ['bayaran', { x: 2.4, z: -6.4 }], ['kota', { x: 0, z: -7.6 }], ['panahKota', { x: -5.8, z: -7.4 }], ['panahKota', { x: 5.8, z: -7.4 }]],
    ];
    this.onSiegeGroup = (gi) => {
      if (gi === 2) this.showSubtitle(this.n('Seorang panglima Demak menerobos lewat utara!', 'A Demak commander breaks through from the north!'), 2200);
      if (gi === 3) this.showSubtitle(this.n('Yang kedua datang dari timur. Pasukanmu tinggal setengah.', 'The second one comes from the east. Half your men are left.'), 2400);
      // panglima (jenis bos) di pengepungan bukan duel: darahnya dipangkas
      for (const e of this.enemies) {
        if (e.alive && e.isBoss && !e._siegeScaled) { e._siegeScaled = true; e.hp = Math.round(e.hp * 0.55); e.maxHp = e.hp; }
      }
    };
    await this.runSiege(48, G, { archers: [{ x: -4.5, y: 3.4, z: 8.6 }, { x: 4.5, y: 3.4, z: 8.6 }] });
    this.onSiegeGroup = null;
    this.endSiege();
    const left = this.allies.filter((a) => a.alive).length;
    this.showSubtitle(this.n(`WARGA KELUAR. ${left} prajuritmu masih berdiri.`, `THE CIVILIANS ARE OUT. ${left} of your soldiers still stand.`), 3200);
    this.healPlayer(20 + left * 4);
    this.showSubtitle(t('heal'), 1400);
    await this.wait(1500);
    this.clearAllies();                 // prajurit yang tersisa berangkat bersama warga — gerbang tinggal kau

    // cutscene pendek: para prajurit yang tersisa menutup gerbang dari luar; yang tinggal hanya kau dan komandan mereka
    await this.cutscene.play([
      { fade: 1, fadeDur: 0.5 },
      { cam: { x: 0, y: 7.4, z: 12.5, lx: 0, ly: 2, lz: -4, dur: 0.2 } },
      { fade: 0, fadeDur: 0.8 },
      { narration: this.n('Warga sudah di luar tembok. Prajurit yang tersisa menutup gerbang dari luar supaya tidak ada yang kembali — dan supaya tidak ada yang masuk lagi.', 'The civilians are outside the walls. The soldiers who remain shut the gate from the outside so that no one goes back — and no one else comes in.'), hold: 2.6 },
      { narration: this.n('Yang tersisa di dalam hanya satu panglima tua, beberapa prajurit yang masih mau berdiri, dan satu peti arsip di lantai kanselir.', 'What is left inside is one old commander, a few soldiers still willing to stand, and one chest of records on the chancery floor.'), hold: 2.6 },
      { fade: 1, fadeDur: 0.4 },
      { snap: true },
      { fade: 0, fadeDur: 0.6 },
    ]);
    await this.wait(400);

    await this.runBoss('sirna', '9');
    await this.wait(600);
  }

  // ======================= ARENA 6 : ISTANA TROWULAN =======================
  async playIstana() {
    this.sfx.setTension(2);
    this.sfx.startMusic();

    const waves = WAVES.istana;
    for (let i = 0; i < waves.length; i++) {
      const w = waves[i];
      this.wave = i + 1;
      this.hud.wave.textContent = t('waveOf', i + 1, waves.length + 1, '5');
      this.sfx.setTension(w.tension);

      if (w.scene) await this.say(w.scene);

      let list = w.spawn.slice();
      if (i === 0 && this.wave1Minus) list = list.slice(0, Math.max(1, list.length - this.wave1Minus));
      if (i === 1 && this.wave2Minus) {
        const idx = list.findIndex(([type]) => type === 'pembakar');
        if (idx >= 0) list.splice(idx, 1);
      }

      this.spawnAt(list, w.enterDelay);
      await this.waitForClear();
      this.healPlayer(16);
      this.showSubtitle(t('heal'), 1400);
      await this.wait(700);
      await this.tightenStage(1, 1.3);
      await this.wait(500);
    }

    await this.runBoss('istana', '5');
    await this.wait(600);
  }

  // ======================= ARENA 5 : BENTENG PEJARAKAN =======================
  async playPejarakan() {
    this.sfx.setTension(2);
    this.sfx.startMusic();

    const waves = WAVES.pejarakan;
    for (let i = 0; i < waves.length; i++) {
      const w = waves[i];
      this.wave = i + 1;
      this.hud.wave.textContent = t('waveOf', i + 1, waves.length + 1, '4');
      this.sfx.setTension(w.tension);

      if (w.scene) await this.say(w.scene);

      let list = w.spawn.slice();
      // efek Balai Peta: jumlah musuh berubah sesuai rencana
      if (i === 0) {
        for (let k = 0; k < (this.wave1Plus || 0); k++) list.push(['lamajang', { x: k ? 4.2 : -4.2, z: -6.6 }]);
        if (this.wave1Minus) list = list.slice(0, Math.max(1, list.length - this.wave1Minus));
      } else {
        for (let k = 0; k < (this.wave2Plus || 0); k++) list.push(['archer', { x: k ? -6.0 : 6.0, y: 0, z: -8.4, onWall: false }]);
      }

      this.spawnAt(list, w.enterDelay);
      await this.waitForClear();
      this.healPlayer(18);
      this.showSubtitle(t('heal'), 1400);
      await this.wait(700);
      await this.tightenStage(1, 1.25);
      await this.wait(500);
    }

    await this.runBoss('pejarakan', '4');
    await this.wait(600);
  }

  // ======================= ARENA 4 : ALUN-ALUN TROWULAN =======================
  async playAlun() {
    this.sfx.setTension(2);
    this.sfx.startMusic();

    const waves = WAVES.alun;
    for (let i = 0; i < waves.length; i++) {
      const w = waves[i];
      this.wave = i + 1;
      this.hud.wave.textContent = t('waveOf', i + 1, waves.length + 1, '3');
      this.sfx.setTension(w.tension);

      if (w.scene) await this.say(w.scene);

      let list = w.spawn;
      if (i === 0 && this.wave1Minus) list = list.slice(0, Math.max(1, list.length - this.wave1Minus));
      this.spawnAt(list, w.enterDelay);
      await this.waitForClear();
      this.healPlayer(18);
      this.showSubtitle(t('heal'), 1400);
      await this.wait(700);
      await this.tightenStage(1, 1.3);
      await this.wait(500);
    }

    await this.runBoss('alun', '3');
    await this.wait(600);
  }

  // ======================= ARENA 1 : HUTAN TARIK =======================
  async playHutan() {
    this.sfx.setTension(1);
    this.sfx.startMusic();

    const waves = WAVES.hutan;
    for (let i = 0; i < waves.length; i++) {
      const w = waves[i];
      this.wave = i + 1;
      this.hud.wave.textContent = t('waveOf', i + 1, waves.length + 1, '1');
      this.sfx.setTension(w.tension);

      if (w.scene) {
        await this.say(w.scene);
      }
      this.spawnRadial(w.spawn, w.enterDelay);
      await this.waitForClear();
      this.healPlayer(20);
      if (i < waves.length - 1) {
        this.showSubtitle(t('heal'), 1600);
        await this.wait(900);
        await this.tightenStage(1, 2.0);
        await this.wait(700);
      }
    }

    // ---- duel ----
    await this.runBoss('hutan', '1');
    await this.wait(700);
  }

  // ======================= ARENA 2 : GERBANG KEDIRI =======================
  async playGerbang() {
    this.sfx.setTension(2);
    this.sfx.startMusic();

    const waves = WAVES.gerbang;
    for (let i = 0; i < waves.length; i++) {
      const w = waves[i];
      this.wave = i + 1;
      this.hud.wave.textContent = t('waveOf', i + 1, waves.length + 1, '2');
      this.sfx.setTension(w.tension);

      if (w.scene) {
        this.showSubtitle(LANG.current === 'ID' ? 'Panah dari atas tembok. Jangan berdiri diam.' : 'Arrows from the wall. Do not stand still.', 1800);
        await this.say(w.scene);
      }
      this.spawnAt(w.spawn, w.enterDelay);
      await this.waitForClear();
      this.healPlayer(18);
      this.showSubtitle(t('heal'), 1500);
      await this.wait(800);
      await this.tightenStage(2, 1.6);
      await this.wait(600);
    }

    await this.runBoss('gerbang', '2');
    await this.wait(700);
  }

  // ======================= ARENA 3 : PANTAI TUBAN =======================
  async playPantai() {
    this.sfx.setTension(2);
    this.sfx.startMusic();

    const waves = WAVES.pantai;
    for (let i = 0; i < waves.length; i++) {
      const w = waves[i];
      this.wave = i + 1;
      this.hud.wave.textContent = t('waveOf', i + 1, waves.length + 1, '2');
      this.sfx.setTension(w.tension);

      if (w.scene) {
        this.showSubtitle(
          LANG.current === 'ID' ? 'Zirah mereka menahan pedang. Pakai serangan berat!' : 'Their armour turns your blade. Use heavy attacks!',
          2400
        );
        await this.say(w.scene);
      }
      this.spawnAt(w.spawn, w.enterDelay);
      await this.waitForClear();
      this.healPlayer(18);
      this.showSubtitle(t('heal'), 1400);
      await this.wait(700);
      await this.tightenStage(1, 1.4);
      await this.wait(500);
    }

    await this.runBoss('pantai', '3');
    await this.wait(700);
  }

  // ======================= ARENA 4 : SAWAH JOMBANG =======================
  async playSawah() {
    this.sfx.setTension(2);
    this.sfx.startMusic();

    const waves = WAVES.sawah;
    for (let i = 0; i < waves.length; i++) {
      const w = waves[i];
      this.wave = i + 1;
      this.hud.wave.textContent = t('waveOf', i + 1, waves.length + 1, '3');
      this.sfx.setTension(w.tension);

      if (w.scene) {
        this.showSubtitle(
          LANG.current === 'ID'
            ? 'Kuda melesat lurus. Elak ke samping, jangan ke belakang!'
            : 'The horses charge in a straight line. Dodge sideways, never back!',
          2600
        );
        await this.say(w.scene);
      }
      this.spawnAt(w.spawn, w.enterDelay);
      await this.waitForClear();
      this.healPlayer(18);
      this.showSubtitle(t('heal'), 1400);
      await this.wait(700);
      await this.tightenStage(1, 1.4);
      await this.wait(500);
    }

    await this.runBoss('sawah', '4');
    await this.wait(700);
  }

  async runBoss(arenaKey, actLabel) {
    const cfg = BOSSES[arenaKey];
    this.wave = 3;
    this.hud.wave.textContent = t('duel');
    this.sfx.setTension(3);
    await this.say(cfg.scene);
    this.bossIntro(cfg.name, cfg.title[LANG.current] || cfg.title.ID);
    await this.wait(1100);

    const b = new Enemy(this.scene, cfg.type || 'boss', new THREE.Vector3(cfg.pos.x, 0, cfg.pos.z), {
      onFx: (p2, n, col) => this.spawnBurst(p2, n, col),
    });
    // efek pilihan pemain hanya berlaku untuk bos yang bersangkutan
    // (Balai Keraton → Ranggalawe, Balai Peta → Nambi)
    const mult = (arenaKey === 'alun' || arenaKey === 'pejarakan') ? (this.bossHpMult || 1) : 1;
    b.hp = Math.round(cfg.hp * mult);
    b.maxHp = b.hp;
    this.boss = b;
    this.enemies.push(b);
    this.hud.bossName.textContent = cfg.name + ' · ' + (cfg.title[LANG.current] || cfg.title.ID);
    this.hud.bossWrap.classList.add('on');
    this.sfx.roar();

    // fase 2: panggil pengawal
    b.onPhase2 = () => {
      this.sfx.roar();
      this.showSubtitle(LANG.current === 'ID' ? 'Dia memanggil pengawalnya!' : 'He calls his guards!', 1800);
      let adds = this.bossAddsMinus ? cfg.adds.slice(0, Math.max(0, cfg.adds.length - this.bossAddsMinus)) : cfg.adds.slice();
      for (let k = 0; k < (this.bossAddsPlus || 0); k++) {
        const pool = cfg.addsPool || [['sunda', { x: k ? 4.2 : -4.2, z: -8.6 }]];
        adds.push(pool[k % pool.length]);
      }
      adds.forEach(([type, pos]) => {
        this.enemies.push(new Enemy(this.scene, type, new THREE.Vector3(pos.x, 0, pos.z), {
          enterDelay: 0.2,
          onFx: (p2, n, col) => this.spawnBurst(p2, n, col),
        }));
      });
      // istana: ia membakar pendopo — api jadi medan, bukan hiasan
      if (cfg.fireArena) {
        [[-2.6, -5.4], [2.6, -5.4], [0, -7.2]].forEach(([fx, fz]) => this.spawnFire(new THREE.Vector3(fx, 0, fz), 14));
        this.showSubtitle(LANG.current === 'ID' ? 'Pendopo terbakar! Jangan berdiri di dalam api.' : 'The pavilion is burning! Do not stand in the fire.', 2400);
      }
      this.shake = 0.7;
    };

    await this.waitForClear();
    this.healPlayer(15);
  }

  // ---------------- prajurit sekutu & PERANG BESAR (Trowulan, 1478) ----------------
  /** siapa yang diserang musuh ini: bos selalu mendatangi pemain (duel); prajurit biasa memilih yang terdekat,
   *  dengan pemain sedikit diutamakan */
  targetFor(e) {
    if (e.isBoss || !this.allies.length) return this.player;
    let best = this.player;
    let bd = e.pos.distanceToSquared(this.player.pos) * 0.72;
    for (const a of this.allies) {
      if (!a.alive) continue;
      const d = e.pos.distanceToSquared(a.pos);
      if (d < bd) { bd = d; best = a; }
    }
    return best;
  }

  spawnAllies(n) {
    const p = this.player.pos;
    this.hud.allyLabel.textContent = this.n('PASUKAN', 'TROOPS');
    for (let i = 0; i < n; i++) {
      this.allies.push(new Ally(this.scene, new THREE.Vector3(p.x + (i - (n - 1) / 2) * 1.15, 0, p.z + 1.6 + (i % 2) * 0.7), {
        onFx: (p2, k, col) => this.spawnBurst(p2, k, col),
        onDeath: (al) => { this.spawnBurst(al.pos, 10, 0x8a1a10); this.spawnDecal(al.pos); },
      }));
    }
    return this.allies.length;
  }

  updateAllies(dt) {
    if (!this.allies.length) return;
    for (const a of this.allies) a.update(dt, this.enemies, this.allies, (p) => this.arena.clamp(p));
    // mayat dibuang setelah animasi tumbang
    this.allies = this.allies.filter((a) => { if (a.alive || a.deadT < 2.4) return true; a.dispose(); return false; });
  }

  clearAllies() {
    this.allies.forEach((a) => a.dispose());
    this.allies = [];
    if (this.hud.allyWrap) this.hud.allyWrap.classList.remove('on');
  }

  /**
   * PERANG BESAR (runSiege): pengepungan berwaktu. Gelombang datang TERUS selama `seconds` detik permainan
   * (bukan satu-satu lalu ditunggu habis), kota terbakar, pemanah di gerbang menembak, warga
   * dievakuasi. Selesai bila waktu habis DAN musuh terakhir tumbang; ditolak bila pemain mati
   * atau alur dibatalkan (satu _clearReject dengan waitForClear).
   */
  runSiege(seconds, groups, opts = {}) {
    this.siege = {
      t: seconds, total: seconds, groups, gi: 0, next: 0.4, fireT: 3, archerT: 0.8,
      archers: opts.archers || [], allyTotal: this.allies.filter((a) => a.alive).length,
    };
    this.hud.wave.textContent = this.n(`PERANG BESAR · ${Math.ceil(seconds)} DTK`, `GREAT WAR · ${Math.ceil(seconds)}s`);
    this.sfx.setTension(3);
    return new Promise((res, rej) => {
      let stopped = false;
      this._clearReject = () => { stopped = true; rej(RUN_ABORTED); };
      const check = () => {
        if (stopped) return;
        if (!this.player.alive) { this._clearReject = null; stopped = true; rej(RUN_ABORTED); return; }
        const sg = this.siege;
        const alive = this.enemies.filter((e) => e.alive).length;
        if (!sg || (sg.t <= 0 && sg.gi >= sg.groups.length && alive === 0)) {
          this._clearReject = null; stopped = true;
          setTimeout(() => {
            this.enemies.filter((e) => !e.alive).forEach((e) => e.dispose());
            this.enemies = this.enemies.filter((e) => e.alive);
          }, 2200);
          res();
          return;
        }
        requestAnimationFrame(check);
      };
      check();
    });
  }

  updateSiege(dt) {
    const sg = this.siege;
    if (!sg) return;
    const g = dt * (this.timeScale || 1);      // waktu perang mengikuti timeScale (uji otomatis mempercepat)
    sg.t = Math.max(0, sg.t - g);
    // gelombang berikutnya dibagi rata atas sisa waktu
    sg.next -= g;
    if (sg.next <= 0 && sg.gi < sg.groups.length) {
      this.spawnAt(sg.groups[sg.gi], 0.3);
      if (this.onSiegeGroup) this.onSiegeGroup(sg.gi);
      sg.gi += 1;
      sg.next = sg.t > 0 ? Math.max(6, sg.t / (sg.groups.length - sg.gi + 1)) : 6;
      this.shake = Math.min(1, this.shake + 0.3);
    }
    // kota terbakar: bara baru tiap beberapa detik (maks. 7, tidak tepat di bawah kaki)
    sg.fireT -= g;
    if (sg.fireT <= 0 && this.fires.length < 7) {
      sg.fireT = 3.5 + Math.random() * 2.5;
      const p = new THREE.Vector3((Math.random() - 0.5) * 14, 0, (Math.random() - 0.5) * 14 - 2);
      if (p.distanceTo(this.player.pos) > 2.5) this.spawnFire(p, 9);
    }
    // pemanah di gerbang: tiap ~0,9 dtk satu anak panah ke musuh hidup acak dalam jangkauan
    sg.archerT -= g;
    if (sg.archerT <= 0 && sg.archers.length) {
      sg.archerT = 0.9;
      const cands = this.enemies.filter((e) => e.alive && !e.onWall && e.pos.distanceTo(this.player.pos) < 16);
      if (cands.length) this.archerShot(sg.archers[Math.floor(Math.random() * sg.archers.length)], cands[Math.floor(Math.random() * cands.length)]);
    }
    this.hud.wave.textContent = this.n(`PERANG BESAR · ${Math.ceil(sg.t)} DTK`, `GREAT WAR · ${Math.ceil(sg.t)}s`);
  }

  endSiege() {
    this.siege = null;
    if (this.hud.siegeBar) this.hud.siegeBar.classList.remove('on');
    if (this.hud.allyWrap) this.hud.allyWrap.classList.remove('on');
  }

  /** anak panah dari pemanah gerbang: batang kecil yang terbang ~0,3 dtk lalu melukai */
  archerShot(from, target) {
    if (!this._arrowGeo) this._arrowGeo = new THREE.BoxGeometry(0.05, 0.05, 0.7);
    if (!this._arrowMat) this._arrowMat = new THREE.MeshBasicMaterial({ color: 0xe8d8a8, toneMapped: false });
    const m = new THREE.Mesh(this._arrowGeo, this._arrowMat);
    const start = new THREE.Vector3(from.x, from.y || 3.2, from.z);
    m.position.copy(start);
    this.scene.add(m);
    const dur = 320 / (this.timeScale || 1);
    const t0 = performance.now();
    const end = new THREE.Vector3();
    const fly = () => {
      const k = Math.min(1, (performance.now() - t0) / dur);
      end.copy(target.pos); end.y = 1.0;
      m.position.lerpVectors(start, end, k);
      m.lookAt(end);
      if (k < 1 && target.alive) { requestAnimationFrame(fly); return; }
      this.scene.remove(m);
      if (target.alive) {
        target.takeDamage(8, end.clone().sub(start).setY(0).normalize(), 0, 'light');
        this.spawnBurst(target.pos, 4, 0xffe0a0);
      }
    };
    fly();
  }

  // ---------------- noda darah di tanah (kolom 18 bidang; dibuang saat ganti arena) ----------------
  spawnDecal(pos) {
    if (!this._decalTex) this._decalTex = decalTexture();
    if (!this._decalGeo) this._decalGeo = new THREE.PlaneGeometry(1, 1);
    if (!this._decalMat) this._decalMat = new THREE.MeshBasicMaterial({ map: this._decalTex, transparent: true, depthWrite: false, toneMapped: false, opacity: 0.85 });
    let d = this.decals[this._decalIdx];
    if (!d) {
      d = new THREE.Mesh(this._decalGeo, this._decalMat);
      d.rotation.x = -Math.PI / 2;
      d.renderOrder = 1;
      this.scene.add(d);
      this.decals[this._decalIdx] = d;
    }
    this._decalIdx = (this._decalIdx + 1) % 18;
    const sc = 0.55 + Math.random() * 0.5;
    d.visible = true;
    d.position.set(pos.x, 0.015, pos.z);
    d.scale.set(sc, sc * 0.8, 1);
    d.rotation.z = Math.random() * Math.PI;
  }

  clearDecals() { for (const d of this.decals) d.visible = false; }

  // ---------------- spawn helper ----------------
  spawnRadial(list, enterDelay = 0.3) {
    list.forEach(([type, offset], i) => {
      const a = (i / list.length) * Math.PI * 2 + offset;
      const r = type === 'archer' ? 9 : 8.2;
      const p = new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r - 1);
      this.enemies.push(new Enemy(this.scene, type, p, {
        enterDelay: enterDelay + i * 0.18,
        onFx: (pos, n, col) => this.spawnBurst(pos, n, col),
      }));
    });
  }

  spawnAt(list, enterDelay = 0.3) {
    list.forEach(([type, pos], i) => {
      const v = new THREE.Vector3(pos.x, pos.y || 0, pos.z);
      this.enemies.push(new Enemy(this.scene, type, v, {
        enterDelay: enterDelay + i * 0.18,
        onWall: !!pos.onWall,
        wallTime: pos.wallTime || 8,
        onFx: (p2, n, col) => this.spawnBurst(p2, n, col),
        onFireHit: (p2) => this.spawnFire(p2, 6),
        onNetHit: () => this.netPlayer(),
      }));
    });
  }

  bossIntro(name, title) {
    this.ui.bossCardName.textContent = name;
    this.ui.bossCardTitle.textContent = title;
    const el = this.ui.bossCard;
    el.classList.add('on');
    const inner = document.getElementById('bossCardIn');
    inner.style.animation = 'none';
    void inner.offsetWidth;
    inner.style.animation = '';
    setTimeout(() => el.classList.remove('on'), 3000);
  }

  card(title, sub) {
    this.ui.cardTitle.textContent = title;
    this.ui.cardSub.textContent = sub;
    const el = this.ui.card;
    el.classList.add('on');
    const inner = document.getElementById('cardIn');
    inner.style.animation = 'none';
    void inner.offsetWidth;
    inner.style.animation = '';
    setTimeout(() => el.classList.remove('on'), 2600);
  }

  /**
   * Selesai bila semua musuh tumbang. Bila pemain mati lebih dulu, promise DITOLAK
   * (RUN_ABORTED) — sebelumnya alur menunggu selamanya, lalu "bangkit" saat pemain retry:
   * bos lama muncul di tengah arena baru. Lihat src/runabort.js.
   */
  waitForClear() {
    return new Promise((res, rej) => {
      let stopped = false;
      this._clearReject = () => { stopped = true; rej(RUN_ABORTED); };
      const check = () => {
        if (stopped) return;                       // dibatalkan: hentikan polling
        if (!this.player.alive) { this._clearReject = null; stopped = true; rej(RUN_ABORTED); return; }
        const alive = this.enemies.filter((e) => e.alive);
        if (alive.length === 0) {
          this._clearReject = null;
          stopped = true;
          // mayat dibuang setelah animasi tumbang selesai
          setTimeout(() => {
            this.enemies.filter((e) => !e.alive).forEach((e) => e.dispose());
            this.enemies = this.enemies.filter((e) => e.alive);
          }, 2200);
          res();
        } else {
          requestAnimationFrame(check);
        }
      };
      check();
    });
  }

  showSubtitle(text, ms = 2000) {
    const el = this.hud.subtitle;
    el.textContent = text;
    el.classList.add('on');
    clearTimeout(this._subT);
    this._subT = setTimeout(() => el.classList.remove('on'), ms);
  }

  showEnd(win) {
    this.mode = 'end';
    this.sfx.ambienceStop();
    this.hud.root.classList.remove('on');
    this.ui.letterbox.classList.remove('on');
    this.ui.endTitle.textContent = win
      ? (this.finalEnd ? t('endTitleFinal') : t('victoryTitle'))
      : t('deathTitle');
    this.ui.endTitle.style.color = win ? '#e7cfa8' : '#c0463a';
    let body = win ? t('victoryText') : t('deathText');
    if (win && this.finalEnd && typeof this.survivors === 'number') {
      const line = LANG.current === 'ID'
        ? `YANG SELAMAT — ${this.survivors} DARI 9`
        : `WHO SURVIVED — ${this.survivors} OF 9`;
      body += `<br><br><span style="display:inline-block;padding:7px 16px;border-top:1px solid #4a3327;border-bottom:1px solid #4a3327;color:#d9a227;letter-spacing:4px">${line}</span>`;
    }
    this.ui.endText.innerHTML = body;
    this.ui.end.classList.add('on');
  }

  resize() {
    const W = 480, H = 270;
    const stage = document.getElementById('stage');
    const sw = stage.clientWidth, shh = stage.clientHeight;
    const scale = Math.min(sw / W, shh / H);
    this.canvas.style.width = Math.floor(W * scale) + 'px';
    this.canvas.style.height = Math.floor(H * scale) + 'px';
    this.renderer.setSize(W, H, false);
  }
}

// ---- input keyboard (dipisah agar mudah dipindah ke touch nanti) ----
export function attachKeyboard(game) {
  game.keys = {};
  window.addEventListener('keydown', (e) => {
    game.keys[e.code] = true;
    if (e.code === 'Tab') e.preventDefault();
  });
  window.addEventListener('keyup', (e) => { game.keys[e.code] = false; });
  window.addEventListener('blur', () => { game.keys = {}; game.mouseBlock = false; });
}
