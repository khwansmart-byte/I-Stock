const CACHE_NAME = 'stock-system-v17-stable';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  'https://cdn.jsdelivr.net/npm/chart.js',
  'https://unpkg.com/dexie/dist/dexie.js',
  'https://unpkg.com/html5-qrcode'
];

// ติดตั้ง Service Worker และ Pre-cache ไฟล์เวอร์ชัน 17
self.addEventListener('install', (event) => {
  self.skipWaiting(); // บังคับให้เวอร์ชันใหม่ทำงานทันที
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('V17 Assets Cached Successfully');
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
});

// การจัดการ Fetch (Network First) เพื่อความสดใหม่ของข้อมูลรายงาน
self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request).catch(() => {
      return caches.match(event.request);
    })
  );
});

// ล้าง Cache เก่าทั้งหมด (v16 และก่อนหน้า) ทิ้งทันที
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('Deleting outdated cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});