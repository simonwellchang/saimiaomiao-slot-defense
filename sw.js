'use strict';
// 賽喵喵之拉霸防衛戰 PWA service worker
// 策略：首頁/導覽一定先走網路（避免舊版卡住不更新），assets 才快取優先；
// 跨網域（GoatCounter、Google Fonts）一律走網路，不進快取。
var CACHE = 'saimiao-slot-pwa-v1';
var CORE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './android-chrome-192x192.png',
  './android-chrome-512x512.png',
  './apple-touch-icon.png',
  './favicon.ico'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) { return c.addAll(CORE); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // 導覽 / 首頁：網路優先，離線才用快取；成功時更新快取
  if (req.mode === 'navigate' || url.pathname === '/' ||
      url.pathname.endsWith('/index.html')) {
    e.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put('./index.html', copy); });
        return res;
      }).catch(function () { return caches.match('./index.html'); })
    );
    return;
  }

  // 遊戲素材：快取優先，命中不到再走網路並寫入快取
  if (url.pathname.indexOf('/assets/') === 0 ||
      /\.(png|jpg|jpeg|json|mp3|ogg|wav|webmanifest|ico)$/i.test(url.pathname)) {
    e.respondWith(
      caches.match(req).then(function (hit) {
        if (hit) return hit;
        return fetch(req).then(function (res) {
          if (res && res.ok) {
            var copy = res.clone();
            caches.open(CACHE).then(function (c) { c.put(req, copy); });
          }
          return res;
        }).catch(function () { return caches.match(req); });
      })
    );
    return;
  }

  // 其餘同源請求（sw.js、manifest 等）：走網路，失敗才用快取，確保更新生效
  e.respondWith(fetch(req).catch(function () { return caches.match(req); }));
});
