// Versi demo (GitHub Pages): pasang service worker yang menjalankan backend Go
// (WebAssembly). Semua panggilan /api/ menunggu janji ini sebelum dikirim.
(function () {
  if (!('serviceWorker' in navigator)) {
    window.__kumpulSiap = Promise.resolve();
    return;
  }
  var sw = navigator.serviceWorker;
  window.__kumpulSiap = new Promise(function (selesai) {
    if (sw.controller) return selesai();
    sw.addEventListener('controllerchange', function () { selesai(); }, { once: true });
  }).then(function () {
    // pastikan backend sudah dimuat (unduh pertama ±4 MB)
    return fetch('/api/sehat').catch(function () {});
  });
  sw.register('/sw.js').catch(function (e) { console.error('service worker gagal', e); });
})();
