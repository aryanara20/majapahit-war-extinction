// src/ally.js — prajurit SEKUTU untuk PERANG BESAR (Trowulan, 1478).
// Sisa Bhayangkara yang masih berdiri di gerbang. Mereka bukan "musuh dengan warna lain":
// AI-nya sederhana (cari musuh terdekat → dekati → tebas), tapi mereka bisa dipukul balik
// karena Enemy.update() hanya butuh 4 hal dari sasarannya: pos, alive, forward(), receiveHit().
// Jumlahnya ditentukan babak MEMBANGUN TROWULAN (tiap benteng = satu prajurit yang masih ada
// seratus empat puluh empat tahun kemudian).
import * as THREE from 'three';
import { buildFighter, poseFighter, disposeFighter } from './characters.js';

let uid = 0;
const _dir = new THREE.Vector3();

export class Ally {
  constructor(scene, position, opts = {}) {
    this.id = ++uid;
    this.scene = scene;
    this.name = opts.name || 'pengawal';
    this.rig = buildFighter(opts.type || 'pengawal');
    this.rig.root.position.copy(position);
    scene.add(this.rig.root);
    this.hp = opts.hp || 48;
    this.maxHp = this.hp;
    this.dmg = opts.dmg || 7;
    this.speed = opts.speed || 3.2;
    this.reach = 1.75;
    this.t = 0;
    this.cool = 0.3 + Math.random() * 0.5;
    this.windup = 0;
    this.hitDone = false;
    this.dead = false;
    this.deadT = 0;
    this.flashHit = 0;
    this.walkAmount = 0;
    this.rot = Math.PI;                       // menghadap -z (ke arah musuh datang)
    this.mat = this.rig.material;
    this.onFx = opts.onFx || null;
    this.onDeath = opts.onDeath || null;
  }

  get pos() { return this.rig.root.position; }
  get alive() { return !this.dead; }
  forward() { return new THREE.Vector3(Math.sin(this.rot), 0, Math.cos(this.rot)); }

  /** antarmuka yang dipakai Enemy.update() ketika prajurit ini jadi sasaran */
  receiveHit(dmg, fromPos) {
    if (this.dead) return;
    this.hp -= dmg;
    this.flashHit = 1;
    if (fromPos) this.rot = Math.atan2(fromPos.x - this.pos.x, fromPos.z - this.pos.z);
    if (this.hp <= 0) {
      this.dead = true;
      this.deadT = 0;
      if (this.onDeath) this.onDeath(this);
    }
  }

  nearestEnemy(enemies) {
    let best = null, bd = 1e9;
    for (const e of enemies) {
      if (!e.alive || e.onWall) continue;
      const d = e.pos.distanceToSquared(this.pos);
      if (d < bd) { bd = d; best = e; }
    }
    return best;
  }

  update(dt, enemies, others = [], clamp = null) {
    if (this.dead) {
      this.deadT += dt;
      poseFighter(this.rig, { t: performance.now() / 1000, dead: true, deadT: this.deadT, flashHit: 0 });
      // mayat perlahan turun ke tanah lalu hilang (dibuang Game setelah 2,4 dtk)
      this.rig.root.position.y = -Math.min(0.9, Math.max(0, this.deadT - 1.6) * 0.9);
      return;
    }
    this.t += dt;
    this.cool = Math.max(0, this.cool - dt);
    this.flashHit = Math.max(0, this.flashHit - dt * 3.5);

    const target = this.nearestEnemy(enemies);
    let moving = 0, attackP = null;
    if (target) {
      _dir.subVectors(target.pos, this.pos); _dir.y = 0;
      const dist = _dir.length();
      this.rot = Math.atan2(_dir.x, _dir.z);
      if (this.windup > 0) {
        this.windup -= dt;
        attackP = 0.55;
        if (this.windup <= 0 && !this.hitDone) {
          this.hitDone = true;
          target.takeDamage(this.dmg, _dir.clone().normalize(), 0.5, 'light');
          if (this.onFx) this.onFx(target.pos, 4, 0xffe0a0);
          this.cool = 1.0 + Math.random() * 0.35;
        }
      } else if (dist > this.reach) {
        _dir.normalize();
        this.pos.addScaledVector(_dir, Math.min(this.speed * dt, dist - this.reach * 0.75));
        moving = 1;
      } else if (this.cool <= 0) {
        this.windup = 0.34;
        this.hitDone = false;
      }
    }
    // jangan bertumpuk dengan kawan
    for (const o of others) {
      if (o === this || !o.alive) continue;
      const dx = this.pos.x - o.pos.x, dz = this.pos.z - o.pos.z;
      const d2 = dx * dx + dz * dz;
      if (d2 < 0.81 && d2 > 1e-4) { const d = Math.sqrt(d2); const push = (0.9 - d) * 0.5; this.pos.x += (dx / d) * push; this.pos.z += (dz / d) * push; }
    }
    if (clamp) clamp(this.pos);

    this.rig.root.rotation.y = this.rot;
    this.walkAmount += (moving - this.walkAmount) * Math.min(1, dt * 10);
    if (this.flashHit > 0) this.mat.color.setRGB(1, 0.72, 0.68);
    else this.mat.color.setRGB(1, 1, 1);
    poseFighter(this.rig, { t: performance.now() / 1000, walk: this.walkAmount, attack: attackP, flashHit: this.flashHit });
  }

  dispose() {
    this.scene.remove(this.rig.root);
    disposeFighter(this.rig);
  }
}
