// src/teater.js — MODE TEATER: seluruh cutscene seri diputar berurutan, tanpa tempur.
// Gunanya: menonton cerita saja, dan merekam trailer tanpa harus memainkan sembilan babak.
import { LANG } from './i18n.js';

const SCENES = [
  { key: 'I', kind: 'hutan', lines: [
    { ID: '1292. Raja terakhir Singhasari dibunuh di istananya sendiri. Sisa pengikutnya bersembunyi di rawa-rawa Tarik, dengan pedang yang belum pernah dipakai.', EN: '1292. The last king of Singhasari is murdered in his own palace. The survivors hide in the marshes of Tarik, carrying swords they have never used.' },
    { ID: 'Di antara mereka ada seorang pemuda yang tidak punya nama besar, tidak punya pasukan, dan tidak punya pilihan selain bertahan sampai pagi.', EN: 'Among them is a young man with no great name, no army, and no choice but to last until morning.' },
  ] },
  { key: 'II', kind: 'pantai', lines: [
    { ID: '1293. Pasukan Yuan datang sebagai tamu untuk menghukum musuh bersama. Setelah musuh itu habis, mereka memutuskan untuk tinggal.', EN: '1293. The Yuan army arrives as a guest to punish a shared enemy. When that enemy is gone, they decide to stay.' },
    { ID: 'Di pantai Tuban, keramahan berakhir sebelum matahari terbit. Sebuah kerajaan lahir dari pertanyaan yang sangat sederhana: siapa yang boleh tinggal?', EN: 'On the Tuban coast, hospitality ends before sunrise. A kingdom is born from a very simple question: who is allowed to stay?' },
  ] },
  { key: 'III', kind: 'alun', lines: [
    { ID: '1295. Trowulan masih berupa tanah liat, kanal, dan rencana. Kota baru butuh pejabat, bukan pahlawan.', EN: '1295. Trowulan is still clay, canals, and plans. A new city needs officials, not heroes.' },
    { ID: 'Kau duduk di balai, menunjuk orang-orang yang akan mengurus negara saat raja tidak ada — dan berharap tidak ada satu pun dari mereka yang merasa berhak.', EN: 'You sit in the hall and appoint the men who will run the state when the king is gone — hoping none of them feels entitled to it.' },
  ] },
  { key: 'IV', kind: 'pejarakan', lines: [
    { ID: '1316. Nambi, orang yang paling rapi mengurus pajak, memberontak. Pemberontakan tidak selalu datang dari yang paling keras — kadang dari yang paling sabar.', EN: '1316. Nambi, the man who kept the taxes neatest, rebels. Rebellion does not always come from the loudest — sometimes from the most patient.' },
    { ID: 'Peta di atas meja itu tidak bertanya siapa yang benar. Ia hanya bertanya: kota mana dulu, dan berapa yang akan pulang.', EN: 'The map on the table does not ask who is right. It only asks: which town first, and how many will come home.' },
  ] },
  { key: 'V', kind: 'istana', lines: [
    { ID: '1319. Ra Kuti masuk ke ibu kota. Raja dan keluarganya keluar lewat pintu belakang, menunggu di desa, sementara kota dibakar namanya.', EN: '1319. Ra Kuti enters the capital. The king and his family slip out the back, waiting in a village while the city burns in name only.' },
    { ID: 'Seseorang harus menjaga pintu-pintu itu. Bukan karena pintunya penting, tetapi karena orang-orang di belakangnya sedang tidur.', EN: 'Someone has to hold those doors. Not because doors matter, but because the people behind them are asleep.' },
  ] },
  { key: 'VI', kind: 'sadeng', lines: [
    { ID: '1331. Pemberontakan terakhir di timur dipadamkan di lereng Sadeng. Setelah hari itu, tidak ada lagi yang bisa disebut lawan seimbang.', EN: '1331. The last rebellion in the east is put out on the slopes of Sadeng. After that day, nothing left can be called an equal enemy.' },
    { ID: 'Sumpah Palapa bukan pidato kemenangan. Ia daftar pekerjaan: pulau demi pulau, sampai tidak ada yang tersisa untuk ditaklukkan.', EN: 'The Palapa Oath is not a victory speech. It is a list of work: island after island, until nothing is left to conquer.' },
  ] },
  { key: 'VII', kind: 'bubat', lines: [
    { ID: '1357. Rombongan Sunda datang untuk sebuah pernikahan. Mereka berhenti di lapangan Bubat, di luar tembok, menunggu dijemput sebagai tamu.', EN: '1357. The Sundanese party comes for a marriage. They stop at Bubat field, outside the walls, waiting to be received as guests.' },
    { ID: 'Di lapangan itu, dua cara memahami kerajaan bertemu. Yang satu berkata: tamu. Yang satu berkata: bawahan. Keduanya tidak bisa benar pada hari yang sama.', EN: 'In that field, two understandings of kingship meet. One says guest. One says subject. Both cannot be right on the same day.' },
  ] },
  { key: 'VIII', kind: 'paregreg', lines: [
    { ID: '1404. Perang saudara. Kedua pihak memakai lambang yang sama, menyebut raja yang sama, dan membunuh orang yang berbicara dengan bahasa yang sama.', EN: '1404. Civil war. Both sides carry the same emblem, name the same king, and kill people who speak the same language.' },
    { ID: 'Yang menentukan siapa pemberontak hari itu bukan pedang, melainkan cap di atas surat yang kau bawa.', EN: 'What decides who is a rebel that day is not the sword, but the seal on the letter you carry.' },
  ] },
  { key: 'IX', kind: 'sirna', lines: [
    { ID: '1478. Trowulan tidak dibakar habis dalam satu malam. Ia mengosongkan dirinya sendiri: satu keluarga pindah, lalu satu lorong, lalu satu pasar, lalu satu kota.', EN: '1478. Trowulan is not burned down in a night. It empties itself: one family leaves, then one alley, then one market, then one city.' },
    { ID: 'Yang tersisa bukan pasukan, tetapi kertas. Seseorang harus memilih peti mana yang dibawa keluar — dan pilihan itu yang menentukan apa yang masih bisa disebut Majapahit.', EN: 'What is left is not an army but paper. Someone must choose which chest is carried out — and that choice decides what can still be called Majapahit.' },
  ] },
];

const T = {
  ID: { skip: 'LEWATI', exit: 'KELUAR TEATER', now: (i) => `TEATER · ${i} / ${SCENES.length}`, intro: 'MODE TEATER' },
  EN: { skip: 'SKIP', exit: 'LEAVE THEATRE', now: (i) => `THEATRE · ${i} / ${SCENES.length}`, intro: 'THEATRE MODE' },
};

export class Teater {
  constructor(game) {
    this.g = game;
    this.root = document.getElementById('teater');
    this.label = document.getElementById('teaterLabel');
    this.btn = document.getElementById('btnTeater');
    this.skipBtn = document.getElementById('teaterSkip');
    this.skip = false;
    this.running = false;
    this.btn && this.btn.addEventListener('click', () => this.play());
    this.skipBtn && this.skipBtn.addEventListener('click', () => { this.skip = true; this.g.cutscene.fast = true; this.g.cutscene.abort = true; });
  }

  t() { return T[LANG.current] || T.ID; }

  async play() {
    if (this.running) return;
    this.running = true;
    this.skip = false;
    const g = this.g;
    const t = this.t();

    g.mode = 'teater';
    g.ui.title.classList.remove('on');
    g.ui.end.classList.remove('on');
    g.hud.root.classList.remove('on');
    this.root.classList.add('on');
    this.label.textContent = t.intro;
    g.player.rig.root.visible = false;   // di teater tidak ada yang dimainkan
    this.skipBtn.textContent = t.skip;

    for (let i = 0; i < SCENES.length; i++) {
      if (this.skip) break;
      const sc = SCENES[i];
      this.label.textContent = t.now(i + 1);
      await g.enterArena(sc.kind);
      const steps = [{ fade: 1, fadeDur: 0.7 }, { cam: { x: 0, y: 7.2, z: 12, lx: 0, ly: 1.7, lz: -1, dur: 0.8 } }, { fade: 0, fadeDur: 0.8 }];
      sc.lines.forEach((ln) => steps.push({ narration: LANG.current === 'ID' ? ln.ID : ln.EN, hold: 3.4 }));
      steps.push({ fade: 1, fadeDur: 0.45 }, { banner: { ...g.ban(sc.key, false), dur: 2600 } });   // menonton ≠ memainkan: jangan tandai kemajuan
      await g.cutscene.play(steps);
      await g.wait(180);
    }

    g.cutscene.fast = false;
    g.player.rig.root.visible = true;
    this.root.classList.remove('on');
    g.sfx.ambienceStop();
    g.sfx.stopMusic();
    await g.cutscene.play([{ fade: 1, fadeDur: 0.7 }]);
    // kembali ke layar judul
    g.mode = 'title';
    g.cutscene.show(true);
    g.ui.title.classList.add('on');
    g.cutscene.show(false);
    g.cutscene.el.fade.style.opacity = '0';
    this.running = false;
  }
}
