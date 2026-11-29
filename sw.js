// Service worker versi demo: menjalankan backend Go (kumpul.wasm) di browser.
// /api/* dilayani backend itu, /uploads/* dari IndexedDB. Data, sesi (cookie),
// dan foto tiap pengunjung tersimpan di browsernya sendiri.
importScripts('/wasm_exec.js');

const VERSI = '2cff79edaf';

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open('kumpul-' + VERSI).then((c) => c.add('/kumpul.wasm')).catch(() => {}));
});
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== 'kumpul-' + VERSI) await caches.delete(k);
    await self.clients.claim();
  })());
});

// ---------- IndexedDB ----------
let _db;
function db() {
  if (!_db) _db = new Promise((ok, gagal) => {
    const r = indexedDB.open('kumpul-demo', 1);
    r.onupgradeneeded = () => { r.result.createObjectStore('kv'); r.result.createObjectStore('foto'); };
    r.onsuccess = () => ok(r.result);
    r.onerror = () => gagal(r.error);
  });
  return _db;
}
async function idb(store, mode, f) {
  const d = await db();
  return new Promise((ok, gagal) => {
    const t = d.transaction(store, mode);
    const r = f(t.objectStore(store));
    t.oncomplete = () => ok(r && r.result);
    t.onerror = () => gagal(t.error);
  });
}
const ambil = (store, k) => idb(store, 'readonly', (s) => s.get(k));
const taruh = (store, k, v) => idb(store, 'readwrite', (s) => s.put(v, k));
const hapus = (store, k) => idb(store, 'readwrite', (s) => s.delete(k));

// antrean tulis agar simpanan lama tidak menimpa yang baru
let antre = Promise.resolve();
self.__kumpulSimpan = (json) => { antre = antre.then(() => taruh('kv', 'data', json)).catch(console.error); };
self.__kumpulFotoTulis = (nama, u8) => { antre = antre.then(() => taruh('foto', nama, u8)).catch(console.error); };
self.__kumpulKunciSimpan = (k) => { antre = antre.then(() => (k ? taruh('kv', 'gemini', k) : hapus('kv', 'gemini'))).catch(console.error); };
self.__kumpulFotoHapus = (nama) => { antre = antre.then(() => hapus('foto', nama)).catch(console.error); };

// ---------- backend ----------
let siap;
function mulai() {
  if (!siap) siap = (async () => {
    self.__kumpulData = (await ambil('kv', 'data')) || '';
    self.__kumpulKunciAI = (await ambil('kv', 'gemini')) || '';
    const go = new Go();
    const c = await caches.open('kumpul-' + VERSI);
    let res = await c.match('/kumpul.wasm');
    if (!res) { res = await fetch('/kumpul.wasm'); c.put('/kumpul.wasm', res.clone()).catch(() => {}); }
    const { instance } = await WebAssembly.instantiate(await res.arrayBuffer(), go.importObject);
    await new Promise((ok) => { self.__kumpulSiap = ok; go.run(instance); });
  })().catch((e) => { siap = null; throw e; });
  return siap;
}

// ---------- cookie ----------
let toples;
async function cookie() {
  if (!toples) toples = (await ambil('kv', 'cookie')) || {};
  const now = Date.now();
  return Object.entries(toples).filter(([, v]) => !v.exp || v.exp > now).map(([k, v]) => k + '=' + v.nilai).join('; ');
}
async function setCookie(baris) {
  for (const b of baris.split('\n')) {
    const [nv, ...attr] = b.split(';').map((s) => s.trim());
    const i = nv.indexOf('=');
    if (i < 1) continue;
    const nama = nv.slice(0, i), nilai = nv.slice(i + 1);
    let exp = 0;
    for (const a of attr) {
      const [k, v] = a.split('=');
      if (k.toLowerCase() === 'max-age') exp = Date.now() + Number(v) * 1000;
      else if (k.toLowerCase() === 'expires' && !exp) exp = Date.parse(v) || 0;
    }
    if (nilai === '' || (exp && exp <= Date.now())) delete toples[nama];
    else toples[nama] = { nilai, exp };
  }
  await taruh('kv', 'cookie', toples);
}

async function layani(req) {
  try {
    await mulai();
    const u = new URL(req.url);
    const h = {};
    req.headers.forEach((v, k) => { h[k] = v; });
    const ck = await cookie();
    if (ck) h['cookie'] = ck;
    const body = ['GET', 'HEAD'].includes(req.method) ? null : new Uint8Array(await req.arrayBuffer());
    const r = await self.__kumpulLayani(req.method, u.pathname + u.search, h, body);
    const hdr = new Headers();
    for (const k of Object.keys(r.header)) {
      if (k.toLowerCase() === 'set-cookie') await setCookie(r.header[k]);
      else hdr.set(k, r.header[k].split('\n').join(', '));
    }
    return new Response([204, 304].includes(r.status) ? null : r.body, { status: r.status, headers: hdr });
  } catch (e) {
    console.error(e);
    return new Response(JSON.stringify({ pesan: 'Backend demo gagal dimuat, muat ulang halaman.' }), {
      status: 503, headers: { 'Content-Type': 'application/json' },
    });
  }
}

const MIME = { jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp' };
async function foto(nama) {
  const b = await ambil('foto', decodeURIComponent(nama)).catch(() => null);
  if (!b) return new Response('Tidak ditemukan', { status: 404 });
  return new Response(b, { headers: { 'Content-Type': MIME[nama.split('.').pop()] || 'application/octet-stream' } });
}

self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return;
  if (u.pathname.startsWith('/api/')) e.respondWith(layani(e.request));
  else if (u.pathname.startsWith('/uploads/')) e.respondWith(foto(u.pathname.slice(9)));
});
