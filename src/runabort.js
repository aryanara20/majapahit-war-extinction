// src/runabort.js — penanda pembatalan alur async (startRun).
// Alur permainan adalah satu fungsi async panjang (dialog → gelombang → bos → ...).
// Saat pemain mati lalu menekan ULANGI, atau keluar ke menu, alur LAMA masih menggantung
// di salah satu await (waitForClear / say / cutscene / adegan). Semua await itu dilempar
// RUN_ABORTED, dan startRun menangkapnya → alur lama berhenti tanpa efek samping.
export const RUN_ABORTED = Symbol('mwe.run-aborted');

/** true bila error yang tertangkap adalah pembatalan alur, bukan bug */
export const isRunAborted = (e) => e === RUN_ABORTED;
