// test/headless/three-stub.mjs — three asli, kecuali WebGLRenderer diganti stub tanpa GL.
// Stub hanya menyimpan loop animasi; test memanggil game.frame() sendiri.
export * from '../../node_modules/three/build/three.module.js';

export class WebGLRenderer {
  constructor({ canvas } = {}) {
    this.domElement = canvas || null;
    this.shadowMap = { enabled: false, type: 0 };
    this.toneMapping = 0;
    this.toneMappingExposure = 1;
    this._loop = null;
    this.frames = 0;
  }
  setPixelRatio() {}
  setSize() {}
  setAnimationLoop(fn) { this._loop = fn; }
  render() { this.frames++; }
  dispose() {}
}
