// Qurani Life Online Academy: service worker
// কনটেন্ট বদলালে VERSION-এর সংখ্যা বাড়িয়ে দিন, তাহলে পুরনো ক্যাশ মুছে যাবে।
const VERSION = 'v1';
const CACHE = 'qurani-' + VERSION;

const PRECACHE = [
  '/',
  '/quran.html',
  '/qaida.html',
  '/dua.html',
  '/hadith.html',
  '/masail.html',
  '/amal.html',
  '/logo.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      // একটা ফাইল না পেলেও যেন পুরো ইনস্টল ব্যর্থ না হয়
      .then((cache) => Promise.allSettled(PRECACHE.map((url) => cache.add(url))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // অন্য সাইটের রিকোয়েস্ট (নামাজের সময় API, ভিডিও, পেমেন্ট ইত্যাদি) ক্যাশ করা হবে না
  if (url.origin !== self.location.origin) return;
  // বড় ভিডিও ক্যাশ করা হবে না
  if (url.pathname.endsWith('.mp4')) return;

  // পেজ: আগে নেটওয়ার্ক, না পেলে ক্যাশ
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match('/')))
    );
    return;
  }

  // ছবি, CSS, JS: আগে ক্যাশ, তারপর নেটওয়ার্ক
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      });
    })
  );
});
