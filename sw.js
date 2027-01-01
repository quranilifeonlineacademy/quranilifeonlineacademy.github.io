// Qurani Life Online Academy: service worker (অফলাইন সাপোর্টসহ)
// কনটেন্ট বদলালে VERSION-এর সংখ্যা বাড়িয়ে দিন, তাহলে পুরনো ক্যাশ মুছে যাবে।
const VERSION = 'v8';
const CACHE = 'qurani-' + VERSION;       // সাইটের নিজের ফাইল
const RT = 'qurani-data-v1';             // ফন্ট ও কুরআনের ডেটা (ভার্সন বদলালেও মুছবে না)

// অফলাইনে চালানোর জন্য ইনস্টলের সময়েই এই ফাইলগুলো জমা হবে
const PRECACHE = [
  '/', '/index.html', '/quran.html', '/qaida.html', '/dua.html', '/hadith.html',
  '/masail.html', '/amal.html', '/islamic-studies.html', '/student.html', '/library.html',
  '/config.js', '/ilm.js', '/duas.js', '/duas-mb.js', '/kids-sc.js', '/names99.js',
  '/marker.js', '/prayer.js', '/site-extra.js', '/bio.js', '/admission-menu.js', '/bank-unlock.js',
  '/offers-data.js', '/offers.js', '/enroll.html', '/art.js', '/season.js',
  '/manifest.json', '/logo.png', '/icon-192.png', '/icon-512.png', '/emblem.png',
  '/hero.jpg', '/about.jpg', '/bkash.webp', '/nagad.webp', '/rocket.webp',
  '/slide1.jpg', '/slide2.jpg', '/slide3.jpg', '/slide4.jpg', '/course1.jpg', '/director.jpg', '/director_card.jpg',
  '/trial.jpg', '/update1.jpg', '/update2.jpg', '/update3.jpg', '/weekly.jpg', '/review1.jpg', '/reel.jpg',
  '/apple-touch-icon.png', '/icon-maskable-512.png', '/logo-splash.png', '/fb_profile.jpg'
];

// এই সাইটগুলোর ফাইল (ফন্ট, কুরআনের ডেটা) একবার পেলে ফোনে জমা থাকবে
const KEEP_HOSTS = [
  'fonts.googleapis.com', 'fonts.gstatic.com', 'cdn.jsdelivr.net', 'cdnjs.cloudflare.com',
  'api.quran.com', 'api.qurancdn.com', 'api.alquran.cloud'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      // একটা ফাইল না পেলেও যেন পুরো ইনস্টল ব্যর্থ না হয়
      .then((cache) => Promise.allSettled(PRECACHE.map((url) => cache.add(new Request(url, { cache: 'reload' })))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== RT).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const put = (cacheName, req, res) => {
  if (res && res.ok) {
    const copy = res.clone();
    // ?v=9 → ?v=10 হলে পুরনো কপি যেন না থাকে
    caches.open(cacheName)
      .then((c) => c.delete(req, { ignoreSearch: true }).then(() => c.put(req, copy)))
      .catch(() => {});
  }
  return res;
};

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  if (req.headers.has('range')) return; // অডিও/ভিডিও

  const url = new URL(req.url);

  // ---------- অন্য সাইট ----------
  if (url.origin !== self.location.origin) {
    if (!KEEP_HOSTS.includes(url.hostname)) return; // নামাজের সময়, অডিও, ছবি ইত্যাদি আগের মতোই
    // আগে ক্যাশ (ফন্ট ও কুরআনের আয়াত বদলায় না), না থাকলে নেটওয়ার্ক
    event.respondWith(
      caches.open(RT).then((c) => c.match(req.url)).then((hit) => {
        if (hit) return hit;
        // cors মোডে আনলে ফাইলটা পুরোপুরি পড়া যায় ও কম জায়গা নেয়
        return fetch(new Request(req.url, { mode: 'cors', credentials: 'omit' }))
          .then((res) => {
            if (res.ok) {
              const copy = res.clone();
              caches.open(RT).then((c) => c.put(req.url, copy)).catch(() => {});
            }
            return res;
          })
          .catch(() => fetch(req));
      })
    );
    return;
  }

  // বড় ভিডিও ক্যাশ করা হবে না
  if (url.pathname.endsWith('.mp4')) return;

  // ---------- পেজ: আগে নেটওয়ার্ক (৫ সেকেন্ড), না পেলে ক্যাশ ----------
  if (req.mode === 'navigate') {
    event.respondWith(
      new Promise((resolve) => {
        let done = false;
        const fromCache = () =>
          caches.match(req, { ignoreSearch: true })
            .then((r) => r || caches.match('/index.html') || caches.match('/'));
        const timer = setTimeout(() => {
          fromCache().then((r) => { if (r && !done) { done = true; resolve(r); } });
        }, 5000);
        fetch(req)
          .then((res) => {
            clearTimeout(timer);
            if (!done) { done = true; resolve(res); }
            if (res.ok) caches.open(CACHE).then((c) => c.put(req, res.clone())).catch(() => {});
          })
          .catch(() => {
            clearTimeout(timer);
            fromCache().then((r) => { if (!done) { done = true; resolve(r || Response.error()); } });
          });
      })
    );
    return;
  }

  // ---------- কোডের ফাইল: আগে নেটওয়ার্ক, যাতে বদল সাথে সাথে পৌঁছায় ----------
  if (url.pathname.endsWith('.js')) {
    event.respondWith(
      fetch(req).then((res) => put(CACHE, req, res)).catch(() => caches.match(req, { ignoreSearch: true }))
    );
    return;
  }

  // ---------- ছবি, CSS, JS, ডেটা: ক্যাশ থেকে দ্রুত দেখাও, পেছনে নতুন কপি এনে রাখো ----------
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      const net = fetch(req).then((res) => put(CACHE, req, res)).catch(() => cached);
      return cached || net;
    })
  );
});
