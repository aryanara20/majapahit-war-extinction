// src/touch.js — kontrol sentuh: joystick kiri + 5 tombol kanan
// Semua menulis ke kanal input yang sama seperti keyboard (game.buf / game.touchVec).
export function setupTouch(game) {
  const isTouch = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
  if (!isTouch) return false;

  const zone = document.getElementById('touchZone');
  const base = document.getElementById('touchBase');
  const knob = document.getElementById('touchKnob');
  const btns = document.getElementById('touchBtns');
  if (!zone || !base || !knob || !btns) return false;

  document.body.classList.add('touch-mode');
  game.touchVec = { x: 0, y: 0 };
  game.touchBlock = false;

  const R = 56;
  let stickId = null;
  let origin = { x: 0, y: 0 };

  const place = (x, y) => {
    base.style.left = x + 'px';
    base.style.top = y + 'px';
    base.style.bottom = 'auto';
  };
  const setKnob = (dx, dy) => {
    knob.style.transform = `translate(${dx}px, ${dy}px)`;
  };

  zone.addEventListener('pointerdown', (e) => {
    if (stickId !== null) return;
    stickId = e.pointerId;
    zone.setPointerCapture(e.pointerId);
    origin = { x: e.clientX, y: e.clientY };
    place(origin.x, origin.y);
    base.classList.add('on');
    setKnob(0, 0);
    e.preventDefault();
  }, { passive: false });

  zone.addEventListener('pointermove', (e) => {
    if (e.pointerId !== stickId) return;
    let dx = e.clientX - origin.x;
    let dy = e.clientY - origin.y;
    const len = Math.hypot(dx, dy);
    if (len > R) { dx = (dx / len) * R; dy = (dy / len) * R; }
    setKnob(dx, dy);
    game.touchVec.x = dx / R;
    game.touchVec.y = -dy / R;            // layar ke atas = maju
    e.preventDefault();
  }, { passive: false });

  const endStick = (e) => {
    if (e.pointerId !== stickId) return;
    stickId = null;
    base.classList.remove('on');
    setKnob(0, 0);
    game.touchVec.x = 0;
    game.touchVec.y = 0;
  };
  zone.addEventListener('pointerup', endStick);
  zone.addEventListener('pointercancel', endStick);

  // ---- tombol aksi ----
  const map = { attack: 'attack', heavy: 'heavy', dodge: 'dodge', cleave: 'cleave' };
  btns.querySelectorAll('.tbtn').forEach((el) => {
    const act = el.dataset.act;
    const down = (e) => {
      e.preventDefault();
      el.classList.add('down');
      if (act === 'block') {
        game.touchBlock = true;
        if (game.player) game.player.pressBlock();
      } else if (map[act]) {
        game.buf[map[act]] = true;
      }
    };
    const up = (e) => {
      e.preventDefault();
      el.classList.remove('down');
      if (act === 'block') game.touchBlock = false;
    };
    el.addEventListener('pointerdown', down, { passive: false });
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('pointerleave', up);
  });

  // sembunyikan petunjuk keyboard di HP
  const hint = document.getElementById('hint');
  if (hint) hint.innerHTML = '';
  const keys = document.getElementById('keysBox');
  if (keys) keys.style.display = 'none';

  return true;
}
