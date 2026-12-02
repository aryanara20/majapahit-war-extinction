// test/headless/register.mjs — pemantik modul untuk uji headless:
//   node --import ./test/headless/register.mjs --test test/headless/flow.test.mjs
// Mengalihkan impor 'three' ke stub yang mengganti WebGLRenderer (Node tidak punya WebGL);
// semua bagian three lain (scene, geometri, material, cahaya) asli.
import { register } from 'node:module';

register('./hooks.mjs', import.meta.url);
