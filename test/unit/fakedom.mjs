// test/unit/fakedom.mjs — DOM & canvas palsu minimum untuk menguji modul game di Node.
// Tidak menggambar apa pun; cukup agar kode sprite/dialog tidak jatuh tanpa browser.
//
//   import { installFakeDom, el } from './fakedom.mjs';
//   installFakeDom();

function ctx2d(canvas) {
  const store = {};
  return new Proxy(store, {
    get(t, k) {
      if (k === 'canvas') return canvas;
      if (k === 'getImageData') return (_x, _y, w, h) => ({ data: new Uint8ClampedArray(Math.max(1, w * h * 4)), width: w, height: h });
      if (k === 'createRadialGradient' || k === 'createLinearGradient') return () => ({ addColorStop() {} });
      if (k === 'measureText') return () => ({ width: 0 });
      if (k in t) return t[k];
      return () => {};
    },
    set(t, k, v) { t[k] = v; return true; },
  });
}

export function makeStyle() {
  const s = {
    setProperty(k, v) { s[k] = String(v); },
    getPropertyValue(k) { return s[k] || ''; },
    removeProperty(k) { const v = s[k]; delete s[k]; return v; },
  };
  return s;
}

export function canvasStub() {
  const c = {
    width: 0, height: 0, style: {},
    getContext() { return ctx2d(c); },
  };
  return c;
}

/** elemen DOM palsu: classList, textContent, innerHTML, style, listener, click() */
export function el(tag = 'div', attrs = {}) {
  const classes = new Set((attrs.class || '').split(' ').filter(Boolean));
  const listeners = {};
  const e = {
    tagName: tag.toUpperCase(),
    id: attrs.id || '',
    textContent: '',
    innerHTML: '',
    value: '',
    disabled: false,
    checked: false,
    style: makeStyle(),
    dataset: {},
    children: [],
    classList: {
      add: (...cs) => cs.forEach((c) => classes.add(c)),
      remove: (...cs) => cs.forEach((c) => classes.delete(c)),
      contains: (c) => classes.has(c),
      toggle: (c, force) => {
        const on = force === undefined ? !classes.has(c) : !!force;
        if (on) classes.add(c); else classes.delete(c);
        return on;
      },
    },
    addEventListener(type, fn) { (listeners[type] = listeners[type] || []).push(fn); },
    removeEventListener() {},
    appendChild(child) { e.children.push(child); child.parentNode = e; return child; },
    prepend(child) { e.children.unshift(child); child.parentNode = e; return child; },
    querySelector() { return null; },
    querySelectorAll() { return []; },
    click() { (listeners.click || []).forEach((fn) => fn({ preventDefault() {}, stopPropagation() {} })); },
    get offsetWidth() { return 100; },
    clientWidth: 1280,
    clientHeight: 720,
  };
  return e;
}

const byId = new Map();
/** elemen baru untuk semua id — memisahkan beberapa Game dalam satu proses uji */
export function resetFakeDom() { byId.clear(); }
export function installFakeDom() {
  if (globalThis.__fakeDom) return;
  globalThis.__fakeDom = true;
  globalThis.window = globalThis;                       // window.AudioContext, window.addEventListener
  if (typeof globalThis.addEventListener !== 'function') {
    globalThis.addEventListener = () => {};
    globalThis.removeEventListener = () => {};
  }
  globalThis.document = {
    createElement: (tag) => (tag === 'canvas' ? canvasStub() : el(tag)),
    getElementById: (id) => {
      if (!byId.has(id)) byId.set(id, el('div', { id }));
      return byId.get(id);
    },
    body: el('body'),
    title: '',
  };
  if (typeof globalThis.requestAnimationFrame !== 'function') {
    globalThis.requestAnimationFrame = (fn) => setTimeout(() => fn(performance.now()), 0);
    globalThis.cancelAnimationFrame = (id) => clearTimeout(id);
  }
  if (typeof globalThis.localStorage === 'undefined') {
    const m = new Map();
    globalThis.localStorage = {
      getItem: (k) => (m.has(k) ? m.get(k) : null),
      setItem: (k, v) => m.set(k, String(v)),
      removeItem: (k) => m.delete(k),
      clear: () => m.clear(),
    };
  }
}
