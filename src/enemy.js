// src/enemy.js — prajurit Kediri, pemanah (bisa di atas tembok), dan perwira/tumenggung
import * as THREE from 'three';
import { buildFighter, poseFighter, disposeFighter, BOSS_TYPES } from './characters.js';

// Nilai timing sudah dipoles: windup lebih pendek, jeda lebih rapat,
// tapi damage per pukulan sedikit diturunkan agar yang membunuh adalah tekanan, bukan angka.
// (diekspor untuk uji unit; Enemy menyalinnya per instance — lihat constructor)
export const PARAMS = {
  soldier: { hp: 34, dmg: 8, speed: 2.6, reach: 1.95, windup: 0.42, recover: 0.38, cool: 0.72, aggro: 26, r: 0.42 },
  archer: { hp: 22, dmg: 7, speed: 2.25, reach: 8.5, windup: 0.85, recover: 0.5, cool: 1.8, aggro: 30, r: 0.4, ranged: true },
  boss: { hp: 210, dmg: 13, speed: 3.0, reach: 2.45, windup: 0.5, recover: 0.34, cool: 0.62, aggro: 40, r: 0.55 },
  // prajurit Yuan: berzirah baja — serangan ringan hampir tidak berguna
  yuan: { hp: 54, dmg: 11, speed: 2.35, reach: 2.05, windup: 0.55, recover: 0.44, cool: 0.8, aggro: 28, r: 0.46, armored: true },
  yuanboss: { hp: 260, dmg: 15, speed: 2.95, reach: 2.5, windup: 0.46, recover: 0.3, cool: 0.55, aggro: 42, r: 0.58, armored: true },
  // prajurit bertombak panjang: menyerang dengan menerjang lurus
  lancer: { hp: 38, dmg: 13, speed: 2.45, reach: 3.0, windup: 0.62, recover: 0.55, cool: 1.05, aggro: 30, r: 0.44, dash: true },
  // pemberontak Tuban (bukanigre Majapahit — seragam hijau lumut)
  rebel: { hp: 38, dmg: 9, speed: 2.9, reach: 2.0, windup: 0.42, recover: 0.36, cool: 0.7, aggro: 28, r: 0.44 },
  // penunggang kuda: lari cepat lalu MENYERANG LURUS (wajib elak menyamping)
  horse: { hp: 58, dmg: 15, speed: 3.5, reach: 2.6, windup: 0.66, recover: 0.95, cool: 1.5, aggro: 34, r: 0.62, charger: true, chargeSpeed: 12.5 },
  // Ranggalawe: keris ganda, menangkis serangan ringan
  ranggalawe: { hp: 240, dmg: 16, speed: 3.5, reach: 2.6, windup: 0.44, recover: 0.28, cool: 0.52, aggro: 44, r: 0.58, parriesLight: 0.34 },
  // prajurit Lamajang: berperisai tinggi — serangan ringan dari depan hampir habis
  lamajang: { hp: 44, dmg: 10, speed: 2.45, reach: 2.0, windup: 0.5, recover: 0.4, cool: 0.86, aggro: 28, r: 0.46, guard: true },
  // pengawal pribadi Nambi: perisai + pedang, lebih rapat menjaga
  pengawal: { hp: 72, dmg: 13, speed: 2.7, reach: 2.1, windup: 0.46, recover: 0.34, cool: 0.78, aggro: 32, r: 0.5, guard: true },
  // Nambi: patih yang jadi prajurit — bertahan di balik keris & perisai
  nambi: { hp: 250, dmg: 15, speed: 3.05, reach: 2.45, windup: 0.46, recover: 0.3, cool: 0.56, aggro: 44, r: 0.56, guard: true },
  // Dharmaputra: pengawal istana — cepat, dan menangkis sebagian serangan ringan
  dharmaputra: { hp: 46, dmg: 11, speed: 3.15, reach: 2.05, windup: 0.4, recover: 0.32, cool: 0.66, aggro: 32, r: 0.44, parriesLight: 0.22 },
  // pembakar: melempar kendi api → meninggalkan bara di tanah
  pembakar: { hp: 30, dmg: 9, speed: 2.2, reach: 7.5, windup: 0.95, recover: 0.55, cool: 2.1, aggro: 30, r: 0.42, ranged: true, fire: true },
  // Ra Kuti: komandan Dharmaputra, keris ganda, licin
  kuti: { hp: 270, dmg: 16, speed: 3.3, reach: 2.5, windup: 0.42, recover: 0.26, cool: 0.48, aggro: 46, r: 0.58, parriesLight: 0.26 },
  // prajurit desa Sadeng: banyak, nekat, tidak sabar
  sadeng: { hp: 32, dmg: 9, speed: 2.9, reach: 1.95, windup: 0.38, recover: 0.34, cool: 0.62, aggro: 30, r: 0.44 },
  // penjaring: melempar jaring — kau melambat & tidak bisa mengelak
  penjaring: { hp: 26, dmg: 5, speed: 2.3, reach: 6.5, windup: 0.9, recover: 0.5, cool: 2.6, aggro: 30, r: 0.42, ranged: true, net: true },
  // pasukan bayaran: tidak punya panji, cepat, nekat, tidak menjaga formasi
  bayaran: { hp: 34, dmg: 10, speed: 3.0, reach: 1.95, windup: 0.4, recover: 0.3, cool: 0.62, aggro: 30, r: 0.42 },
  // milisi kota terakhir: tombak bambu, bertahan, lambat
  kota: { hp: 44, dmg: 12, speed: 2.3, reach: 2.5, windup: 0.58, recover: 0.44, cool: 0.9, aggro: 28, r: 0.46, guard: true },
  // komandan terakhir: masih menyebut dirinya Majapahit
  terakhir: { hp: 360, dmg: 18, speed: 3.05, reach: 2.6, windup: 0.46, recover: 0.3, cool: 0.54, aggro: 46, r: 0.58, parriesLight: 0.28 },
  // prajurit istana barat (Trowulan): pedang & tameng, disiplin
  prajaB: { hp: 40, dmg: 11, speed: 2.6, reach: 2.05, windup: 0.46, recover: 0.36, cool: 0.78, aggro: 30, r: 0.44, parriesLight: 0.18 },
  // prajurit istana timur (Blambangan): tombak panjang, menerjang
  prajaT: { hp: 40, dmg: 12, speed: 2.5, reach: 2.7, windup: 0.56, recover: 0.44, cool: 0.92, aggro: 30, r: 0.44, dash: true },
  // pemanah kota: seragam pucat, siapa pun tidak tahu untuk siapa ia menembak
  panahKota: { hp: 26, dmg: 7, speed: 2.3, reach: 8.2, windup: 0.84, recover: 0.5, cool: 1.9, aggro: 30, r: 0.4, ranged: true },
  // komandan lapangan Paregreg: pedang panjang & tameng, menangkis ringan
  komandan: { hp: 340, dmg: 17, speed: 3.1, reach: 2.6, windup: 0.44, recover: 0.3, cool: 0.52, aggro: 46, r: 0.58, parriesLight: 0.26 },
  // pengawal Sunda: tombak panjang & tameng rotan — menangkis serangan ringan
  sunda: { hp: 36, dmg: 10, speed: 2.45, reach: 2.6, windup: 0.52, recover: 0.4, cool: 0.9, aggro: 30, r: 0.44, parriesLight: 0.2 },
  // pemanah rombongan Sunda: busur pendek, menjaga jarak
  sundaPanah: { hp: 24, dmg: 7, speed: 2.3, reach: 8.0, windup: 0.82, recover: 0.5, cool: 1.9, aggro: 30, r: 0.4, ranged: true },
  // juru tandang Sunda: tombak panjang, menerjang lurus
  tandang: { hp: 320, dmg: 15, speed: 2.95, reach: 2.85, windup: 0.5, recover: 0.34, cool: 0.6, aggro: 44, r: 0.58, parriesLight: 0.24, dash: true },
  // Ki Sadeng: gada batu, pukulan berat & lambat
  ksadeng: { hp: 300, dmg: 19, speed: 2.75, reach: 2.6, windup: 0.58, recover: 0.42, cool: 0.7, aggro: 44, r: 0.62 },
};

let uid = 0;

export class Enemy {
  constructor(scene, type, position, opts = {}) {
    // jenis tak dikenal → prajurit biasa (bukan crash di sprite)
    this.type = PARAMS[type] ? type : 'soldier';
    // SALINAN parameter: fase 2 bos menulis ke this.p (windup/cool/speed).
    // Tanpa salinan, perubahan itu menempel di PARAMS bersama → bos berikutnya
    // (termasuk saat retry) langsung mulai dengan statistik fase 2.
    this.p = { ...PARAMS[this.type] };
    this.rig = buildFighter(this.type);
    this.rig.root.position.copy(position);
    scene.add(this.rig.root);

    this.hp = this.p.hp;
    this.maxHp = this.p.hp;
    this.state = opts.enterDelay ? 'enter' : 'chase';
    this.enterDelay = opts.enterDelay || 0;
    this.t = 0;
    this.cool = Math.random() * 0.5;
    this.flashHit = 0;
    this.dead = false;
    this.deadT = 0;
    this.walkAmount = 0;
    this.rot = orientationTo(position);
    this.id = uid++;
    this.stagger = 0;
    this.unblockable = false;
    this.windupTotal = 0;
    this.hitDone = false;
    this.arrows = [];
    this.scene = scene;

    // posisi vertikal (untuk pemanah di atas tembok)
    this.baseY = position.y || 0;
    this.y = this.baseY;
    this.targetY = this.baseY;
    this.onWall = !!opts.onWall;
    this.wallTimer = opts.wallTime || 7;

    this.phase2 = false;
    this.onFx = opts.onFx || null;
    this.onFireHit = opts.onFireHit || null;   // pembakar: minta game menaruh bara di tanah
    this.onNetHit = opts.onNetHit || null;     // penjaring: melambatkan pemain

    // flash material per musuh
    this.mat = this.rig.material;
    this._flash = 0;
  }

  get pos() { return this.rig.root.position; }
  get alive() { return !this.dead; }
  get isBoss() { return BOSS_TYPES.has(this.type); }

  takeDamage(dmg, dir, push = 1, kind = 'light') {
    if (this.dead) return;
    this.lastParried = false;
    // Ranggalawe menangkis keris ringan — tanpa jejak darah, hanya kilatan
    if (this.p.parriesLight && kind === 'light' && Math.random() < this.p.parriesLight) {
      this.lastParried = true;
      this.parryCount = (this.parryCount || 0) + 1;
      // ia langsung membalas dengan tebasan cepat
      this.t = 0; this.state = 'windup'; this.hitDone = false;
      this.windupTotal = 0.24; this.cool = 0;
      return;
    }
    // perisai: hanya menahan serangan dari DEPAN.
    // Serangan berat menghantam perisai → perisai terbuka sejenak (stagger).
    this.lastShieldBlock = false;
    if (this.p.guard) {
      const fx = Math.sin(this.rot);
      const fz = Math.cos(this.rot);
      const d0 = dir.clone().setY(0);
      if (d0.lengthSq() > 0.0001) d0.normalize();
      const facing = d0.x * fx + d0.z * fz;   // -1 = tepat dari depan
      if (facing < -0.35) {
        if (kind === 'heavy') {
          this.staggerNow(0.85);
        } else if (kind === 'light') {
          this.lastShieldBlock = true;
          dmg *= 0.22;
        }
      }
    }

    // zirah: serangan ringan dipantulkan sebagian
    let real = dmg;
    if (this.p.armored && kind === 'light') real = dmg * 0.5;
    if (this.p.armored && kind === 'cleave') real = dmg * 0.8;
    this.lastKind = kind;
    this.lastBlockedByArmor = this.p.armored && kind === 'light';
    this.hp -= real;
    this.flashHit = 1;
    this._flash = 1;
    if (!this.isBoss || this.hp > 0) this.pos.addScaledVector(dir.clone().setY(0), push * 0.18);

    // fase 2 perwira: makin marah di bawah 50% darah
    if (this.isBoss && !this.phase2 && this.hp <= this.maxHp * 0.5) {
      this.phase2 = true;
      this.p.windup = 0.4;
      this.p.cool = 0.42;
      this.p.speed = 3.35;
      this.onPhase2 && this.onPhase2();
    }

    if (this.hp <= 0) {
      this.hp = 0;
      this.dead = true;
      this.deadT = 0;
      this.state = 'dead';
    }
  }

  staggerNow(duration = 1.15) {
    this.stagger = duration;
    this.state = 'stagger';
    this.t = 0;
  }

  update(dt, player, separation, onPlayerHit) {
    if (this.dead) {
      this.deadT += dt;
      poseFighter(this.rig, { t: performance.now() / 1000, dead: true, deadT: this.deadT, flashHit: 0 });
      return;
    }

    this.flashHit = Math.max(0, this.flashHit - dt * 3.5);
    this._flash = Math.max(0, this._flash - dt * 5);
    this.cool = Math.max(0, this.cool - dt);
    this.stagger = Math.max(0, this.stagger - dt);
    this.t += dt;

    // turun dari tembok
    if (this.onWall) {
      this.wallTimer -= dt;
      if (this.wallTimer <= 0 || this._soldiersLeft === 0) {
        this.onWall = false;
        this.targetY = 0;
      }
    }
    this.y += (this.targetY - this.y) * Math.min(1, dt * 2.2);
    this.rig.root.position.y = this.y;

    if (!player.alive) {
      this.walkAmount += (0 - this.walkAmount) * Math.min(1, dt * 8);
      poseFighter(this.rig, { t: performance.now() / 1000, walk: 0, flashHit: this.flashHit });
      return;
    }

    const toP = new THREE.Vector3().subVectors(player.pos, this.pos);
    const dist = Math.hypot(toP.x, toP.z);
    toP.y = 0;
    const dir = toP.clone().normalize();

    let moving = 0;

    switch (this.state) {
      case 'enter': {
        // muncul dengan jeda supaya tidak semua menyerang serentak
        moving = 0.6;
        this.pos.addScaledVector(dir, this.p.speed * 0.35 * dt);
        this.rot = Math.atan2(dir.x, dir.z);
        if (this.t > this.enterDelay) { this.t = 0; this.state = 'chase'; }
        break;
      }
      case 'chargeWind': {
        // kuda menari, mengunci arah, lalu melesat lurus
        const k = this.t / this.windupTotal;
        this._flash = Math.min(1, k * 1.6);
        if (!this.chargeDir) this.chargeDir = dir.clone();
        if (this.t >= this.windupTotal) {
          this.t = 0; this.state = 'charging'; this.chargeTime = 0;
        }
        break;
      }
      case 'charging': {
        this.chargeTime += dt;
        const sp = this.p.chargeSpeed;
        this.pos.addScaledVector(this.chargeDir, sp * dt);
        this.rot = Math.atan2(this.chargeDir.x, this.chargeDir.z);
        moving = 1;
        // debu Hannun
        if (this.onFx && Math.random() < dt * 26) {
          this.onFx(this.pos, 1, 0xbfae86);
        }
        // menabrak pemain di jalur lurus
        const dNow = Math.hypot(player.pos.x - this.pos.x, player.pos.z - this.pos.z);
        if (!this.hitDone && dNow < this.p.reach) {
          this.hitDone = true;
          player.receiveHit(this.p.dmg * 1.15, this.pos, this.unblockable);
          onPlayerHit && onPlayerHit(this);
        }
        if (this.chargeTime > 0.85) { this.t = 0; this.state = 'recover'; this.cool = this.p.cool; this.chargeDir = null; }
        break;
      }
      case 'chase': {
        // penunggang kuda: mulai windup charge saat jarak sedang & cooldown siap
        if (this.p.charger && this.cool <= 0 && dist > 4.5 && dist < 15) {
          this.state = 'chargeWind'; this.t = 0; this.hitDone = false;
          this.windupTotal = this.p.windup; this.chargeDir = null;
          break;
        }
        const want = Math.atan2(dir.x, dir.z);
        let diff = ((want - this.rot + Math.PI) % (Math.PI * 2)) - Math.PI;
        this.rot += diff * Math.min(1, dt * 8);

        if (this.p.ranged) {
          if (dist < 5.0) {
            this.pos.addScaledVector(dir, -this.p.speed * dt);
            moving = 1;
          } else if (this.cool <= 0 && dist < this.p.reach) {
            this.enterWindup();
          } else if (dist > this.p.reach - 0.6) {
            // di luar jangkauan tembak: maju, jangan berdiri diam
            this.pos.addScaledVector(dir, this.p.speed * dt);
            moving = 1;
          }
        } else {
          const ideal = this.p.reach - 0.3;
          if (dist > ideal) {
            this.pos.addScaledVector(dir, this.p.speed * dt);
            moving = 1;
            if (this.cool <= 0 && dist < this.p.reach + 0.2) this.enterWindup();
          } else if (this.cool <= 0) {
            this.enterWindup();
          }
        }
        break;
      }
      case 'windup': {
        const k = this.t / this.windupTotal;
        this._flash = Math.min(1, k * 1.5);
        if (this.t >= this.windupTotal * 0.55 && !this.hitDone && this.p.ranged) {
          this.hitDone = true;
          this.fireArrow(player);
        }
        if (this.t >= this.windupTotal) {
          this.t = 0;
          this.state = 'strike';
          this.hitDone = false;
        }
        break;
      }
      case 'dash': {
        // tombak panjang: menerjang lurus ke depan
        this.pos.addScaledVector(this.dashDir, 13 * dt);
        if (!this.hitDone) {
          const dd = new THREE.Vector3().subVectors(player.pos, this.pos);
          if (Math.hypot(dd.x, dd.z) < 1.5) {
            this.hitDone = true;
            player.receiveHit(this.p.dmg, this.pos);
            onPlayerHit && onPlayerHit(this);
          }
        }
        if (this.t > 0.26) { this.t = 0; this.state = 'recover'; }
        break;
      }
      case 'strike': {
        if (!this.hitDone) {
          this.hitDone = true;
          if (this.p.dash) {
            this.dashDir = new THREE.Vector3(player.pos.x - this.pos.x, 0, player.pos.z - this.pos.z).normalize();
            this.state = 'dash';
            this.t = 0;
            this.hitDone = false;
            break;
          }
          if (!this.p.ranged) {
            const reach = this.p.reach + 0.5;
            const dy = Math.abs(this.y - 0);
            if (dist < reach && dy < 1.6 && player.forward().dot(dir) > -0.6) {
              const res = player.receiveHit(this.unblockable ? 22 : this.p.dmg, this.pos, this.unblockable);
              if (res === 'parry') this.staggerNow(1.25);
            }
            onPlayerHit && onPlayerHit(this);
          }
        }
        if (this.t > 0.15) { this.t = 0; this.state = 'recover'; }
        break;
      }
      case 'recover': {
        if (this.t > this.p.recover) { this.t = 0; this.state = 'chase'; this.cool = this.p.cool; }
        break;
      }
      case 'chRecover': {
        // setelah menabrak: kuda lengket, lelah — celah untuk menghukum
        if (this.t > 1.25) { this.t = 0; this.state = 'chase'; this.cool = this.p.cool; }
        break;
      }
      case 'stagger': {
        if (this.t > this.stagger) {
          this.t = 0; this.state = 'chase';
        }
        break;
      }
    }

    if (separation) this.pos.addScaledVector(separation, dt * 2.2);

    this.rig.root.rotation.y = this.rot;
    this.walkAmount += (moving - this.walkAmount) * Math.min(1, dt * 10);

    // warna kilat: merah = serangan biasa, putih-merah = tak bisa diblok
    if (this.state === 'windup' || this.state === 'stagger') {
      const c = this.state === 'stagger' ? 0x6688aa : (this.unblockable ? 0xff6a3a : 0xd8432a);
      this.mat.color.setHex(c).multiplyScalar(0.55 + this._flash * 0.45);
    } else if (this.flashHit > 0) {
      this.mat.color.setRGB(1, 0.75, 0.7);
    } else if (this.isBoss && this.phase2) {
      this.mat.color.setRGB(1, 0.9, 0.9);
    } else {
      this.mat.color.setRGB(1, 1, 1);
    }

    let attackP = null, atkType = 'light';
    if (this.state === 'windup' || this.state === 'chargeWind') { attackP = (this.t / this.windupTotal) * 0.72; atkType = this.unblockable ? 'heavy' : 'light'; }
    else if (this.state === 'strike') attackP = 0.8;
    else if (this.state === 'recover' || this.state === 'chRecover') attackP = 0.95;
    else if (this.state === 'charging') attackP = 0.66;

    poseFighter(this.rig, {
      t: performance.now() / 1000,
      walk: this.walkAmount,
      attack: attackP,
      attackType: atkType,
      flashHit: this.flashHit,
    });

    this.updateArrows(dt, player);
  }

  enterWindup() {
    this.state = 'windup';
    this.t = 0;
    this.hitDone = false;
    const chance = this.phase2 ? 0.5 : 0.32;
    this.unblockable = this.isBoss && Math.random() < chance;
    this.windupTotal = this.isBoss && this.unblockable ? this.p.windup + 0.22 : this.p.windup;
  }

  fireArrow(player) {
    const isFire = !!this.p.fire;
    const isNet = !!this.p.net;
    const a = new THREE.Mesh(
      isNet ? new THREE.BoxGeometry(0.42, 0.05, 0.42)
        : isFire ? new THREE.BoxGeometry(0.22, 0.22, 0.24)
          : new THREE.BoxGeometry(0.06, 0.06, 0.5),
      new THREE.MeshBasicMaterial({ color: isNet ? 0xbfae86 : isFire ? 0xff9a2e : 0xe8d6a8 })
    );
    a.position.set(this.pos.x, this.y + 1.35, this.pos.z);
    const dir = new THREE.Vector3().subVectors(
      new THREE.Vector3(player.pos.x, 1.1, player.pos.z), a.position
    ).normalize();
    this.scene.add(a);
    this.arrows.push({ mesh: a, dir, life: 0, speed: isNet ? 15 : isFire ? 14 : 21, fire: isFire, net: isNet });
  }

  updateArrows(dt, player) {
    for (let i = this.arrows.length - 1; i >= 0; i--) {
      const ar = this.arrows[i];
      ar.life += dt;
      ar.mesh.position.addScaledVector(ar.dir, ar.speed * dt);
      ar.mesh.lookAt(ar.mesh.position.clone().add(ar.dir));
      const d = ar.mesh.position.distanceTo(new THREE.Vector3(player.pos.x, 1.1, player.pos.z));
      if (d < 0.8) {
        player.receiveHit(this.p.dmg, ar.mesh.position.clone().sub(ar.dir.clone().multiplyScalar(2)));
        if (ar.fire && this.onFireHit) this.onFireHit(ar.mesh.position.clone());
        if (ar.net && this.onNetHit) this.onNetHit();
        this.scene.remove(ar.mesh);
        ar.mesh.geometry.dispose();
        this.arrows.splice(i, 1);
      } else if (ar.life > 2.4) {
        if (ar.fire && this.onFireHit) this.onFireHit(ar.mesh.position.clone());
        this.scene.remove(ar.mesh);
        ar.mesh.geometry.dispose();
        this.arrows.splice(i, 1);
      }
    }
  }

  /** dipanggil game.js bila kuda menabrak batas arena → Patah, kelelahan */
  abortCharge() {
    if (this.state !== 'charging') return;
    this.state = 'chRecover'; this.t = 0; this.cool = this.p.cool; this.chargeDir = null;
    this.stagger = 0.9;
  }

  dispose() {
    this.scene.remove(this.rig.root);
    disposeFighter(this.rig);          // material sprite & bayangan (geometri dibagi)
    this.arrows.forEach((a) => { this.scene.remove(a.mesh); a.mesh.geometry.dispose(); a.mesh.material.dispose(); });
    this.arrows = [];
  }
}

function orientationTo(p) {
  return Math.atan2(-p.x, -p.z);
}

const _sep = new THREE.Vector3();
/** gaya pemisahan sederhana antar unit */
export function separationFor(e, all) {
  const v = new THREE.Vector3();
  for (const o of all) {
    if (o === e || !o.alive) continue;
    _sep.subVectors(e.pos, o.pos).setY(0);
    const dist = _sep.length();
    const min = e.p.r + o.p.r;
    if (dist > 0.001 && dist < min) {
      v.addScaledVector(_sep.normalize(), (min - dist) * 3.4);
    }
  }
  return v;
}

/** beri tahu musuh berapa kawan yang masih hidup (dipakai pemanah di tembok) */
export function shareAllies(enemies) {
  const soldiers = enemies.filter((e) => e.alive && !e.isBoss && !e.p.ranged).length;
  enemies.forEach((e) => { e._soldiersLeft = soldiers; });
}
