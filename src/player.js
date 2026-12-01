// src/player.js — Rangga Wira: gerak, kombo, blok/tangkis, mengelak, jurus
import * as THREE from 'three';
import { buildFighter, poseFighter } from './characters.js';

const SPEED = 4.35;
const DODGE_SPEED = 10.5;
const DODGE_TIME = 0.34;
const IFRAME = 0.21;

const ATTACKS = {
  light: [
    { kind: 'light', dur: 0.40, hitAt: 0.16, dmg: 12, range: 1.75, arc: 1.5, stam: 8, push: 1.6 },
    { kind: 'light', dur: 0.42, hitAt: 0.17, dmg: 14, range: 1.8, arc: 1.5, stam: 9, push: 1.8 },
    { kind: 'light', dur: 0.52, hitAt: 0.2, dmg: 19, range: 1.95, arc: 1.8, stam: 12, push: 2.6 },
  ],
  heavy: [{ kind: 'heavy', dur: 0.78, hitAt: 0.42, dmg: 30, range: 2.15, arc: 1.7, stam: 24, push: 3.4 }],
  cleave: [{ kind: 'cleave', dur: 0.7, hitAt: 0.26, dmg: 26, range: 3.0, arc: 3.4, stam: 30, push: 3.2 }],
};

export class Player {
  constructor(scene, sfx) {
    this.rig = buildFighter('player');
    scene.add(this.rig.root);
    this.rig.root.position.set(0, 0, 5);
    this.sfx = sfx;

    // cincin penanda di bawah pemain (biar selalu terbaca di keramaian)
    const ringGeo = new THREE.RingGeometry(0.52, 0.66, 20);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xd9a227, transparent: true, opacity: 0.75, side: THREE.DoubleSide });
    this.marker = new THREE.Mesh(ringGeo, ringMat);
    this.marker.rotation.x = -Math.PI / 2;
    this.marker.position.y = 0.03;
    this.rig.root.add(this.marker);

    this.hp = 100;
    this.maxHp = 100;
    this.stam = 100;
    this.maxStam = 100;
    this.rot = Math.PI;

    this.attack = null;      // {type, idx, t, def, didHit}
    this.comboIdx = 0;
    this.comboTimer = 0;
    this.dodgeT = 0;
    this.dodgeDir = new THREE.Vector3();
    this.blockStart = -99;
    this.blocking = false;
    this.parryWindow = 0;
    this.flashHit = 0;
    this.dead = false;
    this.deadT = 0;
    this.cleaveCd = 0;
    this.stamDelay = 0;
    this.walkAmount = 0;
    this.hitStop = 0;
    this.invuln = 0;
    this.netT = 0;        // terkena jaring: gerak melambat, tidak bisa mengelak
  }

  get pos() { return this.rig.root.position; }
  get alive() { return !this.dead; }

  reset() {
    this.hp = this.maxHp; this.stam = this.maxStam; this.dead = false; this.deadT = 0;
    this.attack = null; this.comboIdx = 0; this.dodgeT = 0; this.flashHit = 0;
    this.pos.set(0, 0, 5); this.rot = Math.PI; this.cleaveCd = 0; this.netT = 0;
    this.rig.body.rotation.set(0, 0, 0);
    this.rig.body.position.set(0, 0, 0);
  }

  forward() { return new THREE.Vector3(Math.sin(this.rot), 0, Math.cos(this.rot)); }

  canAct() { return !this.dead && this.dodgeT <= 0; }

  update(dt, input, enemies, onHitEnemy) {
    if (this.dead) {
      this.deadT += dt;
      poseFighter(this.rig, { t: performance.now() / 1000, dead: true, deadT: this.deadT });
      return;
    }

    this.flashHit = Math.max(0, this.flashHit - dt * 4);
    this.cleaveCd = Math.max(0, this.cleaveCd - dt);
    this.parryWindow = Math.max(0, this.parryWindow - dt);
    this.invuln = Math.max(0, this.invuln - dt);
    this.comboTimer = Math.max(0, this.comboTimer - dt);
    this.netT = Math.max(0, this.netT - dt);

    // ---- target lock ----
    // target: kunci pilihan pemain (Tab) kalau masih hidup, kalau tidak pakai terdekat
    if (this.forceRetarget) {
      this.forceRetarget = false;
      this.targetLock = this.pickTarget(enemies, this.targetLock);
    }
    if (this.targetLock && !this.targetLock.alive) this.targetLock = null;
    const target = this.targetLock && this.targetLock.alive
      ? this.targetLock
      : (this.targetLock = this.pickTarget(enemies));
    if (target && !this.attack && this.dodgeT <= 0) {
      const d = new THREE.Vector3().subVectors(target.pos, this.pos);
      const want = Math.atan2(d.x, d.z);
      let diff = ((want - this.rot + Math.PI) % (Math.PI * 2)) - Math.PI;
      this.rot += diff * Math.min(1, dt * 7);
    }

    // ---- gerak ----
    let moving = 0;
    if (this.dodgeT > 0) {
      this.dodgeT -= dt;
      this.pos.addScaledVector(this.dodgeDir, DODGE_SPEED * dt);
      moving = 1;
    } else if (!this.attack) {
      const dir = new THREE.Vector3(input.moveX, 0, -input.moveY);
      if (dir.lengthSq() > 0.01) {
        dir.normalize();
        const netted = this.netT > 0 ? 0.42 : 1;
        const speed = SPEED * (input.blockHeld ? 0.45 : 1) * netted;
        this.pos.addScaledVector(dir, speed * dt);
        if (!target) this.rot = Math.atan2(dir.x, dir.z);
        moving = 1;
      }
    }
    this.walkAmount += (moving - this.walkAmount) * Math.min(1, dt * 12);
    this.rig.root.rotation.y = this.rot;

    // ---- blok ----
    this.blocking = input.blockHeld && !this.attack && this.dodgeT <= 0;

    // ---- stamina ----
    this.stamDelay = Math.max(0, this.stamDelay - dt);
    if (this.stamDelay <= 0 && !this.attack && this.dodgeT <= 0) {
      this.stam = Math.min(this.maxStam, this.stam + 23 * dt * (this.regenMult || 1));
    }

    // ---- aksi ----
    if (this.canAct() && !this.attack) {
      if (input.dodgePressed && this.stam >= 24 && this.netT <= 0) {
        this.doDodge(input);
      } else if (input.cleavePressed && this.cleaveCd <= 0 && this.stam >= 30) {
        this.startAttack('cleave', 0);
        this.sfx.swing();
      } else if (input.heavyPressed && this.stam >= 24) {
        this.startAttack('heavy', 0);
        this.sfx.swing();
      } else if (input.attackPressed && this.stam >= 8) {
        const idx = this.comboTimer > 0 ? Math.min(2, this.comboIdx) : 0;
        this.startAttack('light', idx);
      }
    }

    // ---- lanjut serangan ----
    if (this.attack) {
      const a = this.attack;
      a.t += dt;
      const p = a.t / a.def.dur;
      if (!a.didHit && a.t >= a.def.hitAt) {
        a.didHit = true;
        this.resolveHit(a.def, enemies, onHitEnemy);
      }
      if (a.t >= a.def.dur) {
        this.attack = null;
        this.comboTimer = 0.5;
        this.comboIdx = a.type === 'light' ? Math.min(2, a.idx + 1) : 0;
      }
      this.rig.body.rotation.y = 0;
    }

    // ---- pose ----
    let attackP = null;
    if (this.attack) attackP = Math.min(1.05, this.attack.t / this.attack.def.dur);
    poseFighter(this.rig, {
      t: performance.now() / 1000,
      walk: this.walkAmount,
      attack: attackP,
      attackType: this.attack ? this.attack.type : 'light',
      block: this.blocking,
      flashHit: this.flashHit,
    });

    // roll visual
    if (this.dodgeT > 0) {
      this.rig.body.rotation.x = (this.dodgeT / DODGE_TIME) * Math.PI * 2 * 0.5;
    } else {
      this.rig.body.rotation.x *= 0.8;
    }
  }

  /** musuh terdekat; kalau `current` diisi, pilih musuh terdekat BERIKUTNYA (untuk Tab) */
  pickTarget(enemies, current = null) {
    const list = enemies.filter((e) => e.alive && e !== current);
    if (!list.length) return current && current.alive ? current : null;
    let best = null, bestD = 1e9;
    for (const e of list) {
      const d = e.pos.distanceToSquared(this.pos);
      if (d < bestD) { bestD = d; best = e; }
    }
    if (current && current.alive) {
      // kalau yang sekarang lebih dekat, tetap pilih dia (Tab tidak berpindah sia-sia)
      return best;
    }
    return best;
  }

  doDodge(input) {
    const dir = new THREE.Vector3(input.moveX, 0, -input.moveY);
    if (dir.lengthSq() < 0.01) dir.copy(this.forward()).multiplyScalar(-1);
    this.dodgeDir.copy(dir.normalize());
    this.dodgeT = DODGE_TIME;
    this.invuln = IFRAME;
    this.stam -= 24;
    this.stamDelay = 0.75;
    this.sfx.swing();
  }

  startAttack(type, idx) {
    const def = ATTACKS[type][idx] || ATTACKS[type][0];
    this.attack = { type, idx, t: 0, def, didHit: false };
    this.stam -= def.stam;
    this.stamDelay = 0.8;
    if (type === 'cleave') this.cleaveCd = 12 * (this.cleaveCdMult || 1);
  }

  resolveHit(def, enemies, onHitEnemy) {
    const fwd = this.forward();
    let hits = 0;
    for (const e of enemies) {
      if (!e.alive) continue;
      const d = new THREE.Vector3().subVectors(e.pos, this.pos);
      const dist = d.length();
      if (dist > def.range + 0.45) continue;
      d.y = 0; d.normalize();
      const dot = d.dot(fwd);
      if (dot < Math.cos(def.arc / 2)) continue;
      e.takeDamage(def.dmg, fwd, def.push, def.kind);
      hits++;
      if (onHitEnemy) onHitEnemy(e, def.dmg, def.kind);
    }
    if (hits === 0) {
      // udara kosong: tidak ada umpan balik berat
    } else if (def.dmg >= 24) {
      this.sfx.heavyHit();
    } else {
      this.sfx.hit();
    }
    this.hitStop = hits > 0 ? 0.055 : 0;
  }

  /** Dipanggil musuh saat menyerang. Mengembalikan 'parry' | 'block' | 'hit' */
  receiveHit(dmg, fromPos, unblockable = false) {
    if (this.dead) return 'hit';
    if (this.invuln > 0) return 'dodge';

    const toAttacker = new THREE.Vector3().subVectors(fromPos, this.pos).setY(0).normalize();
    const facing = this.forward().dot(toAttacker) > 0.15;

    if (this.blocking && facing && !unblockable) {
      if (this.parryWindow > 0) {
        this.parryWindow = 0;
        this.sfx.parry();
        this.stam = Math.min(this.maxStam, this.stam + 18);
        return 'parry';
      }
      this.stam -= dmg * 1.6;
      this.hp -= dmg * 0.14;
      this.flashHit = 0.4;
      this.sfx.block();
      if (this.stam <= 0) { this.stam = 0; this.blocking = false; this.hp -= dmg * 0.5; this.sfx.hurt(); }
      return 'block';
    }

    this.hp -= unblockable ? dmg * 1.15 : dmg;
    this.flashHit = 1;
    this.invuln = 0.34;                  // jeda singkat: musuh tidak bisa hajar beruntun
    this.sfx.hurt();
    this.pos.addScaledVector(toAttacker, -0.35);
    if (this.hp <= 0) { this.hp = 0; this.dead = true; this.sfx.death(); }
    return 'hit';
  }

  pressBlock() {
    if (this.attack || this.dead) return;
    this.parryWindow = 0.22;
    this.blockStart = performance.now() / 1000;
  }
}
