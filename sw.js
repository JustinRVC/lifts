// Keeps a copy of the app on the phone so it opens with no signal. Never touches the lifts.
const CACHE = 'lifts-app-7e073cb54295', FILES = ["./", "icon-180.png", "icon-192.png", "icon-512.png", "icon.svg", "index.html", "manifest.json"];
addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('lifts-app-') && k !== CACHE).map(k => caches.delete(k)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  if (e.request.method === 'GET') e.respondWith(caches.open(CACHE).then(c => c.match(e.request, {ignoreSearch: true})).then(r => r || fetch(e.request)));
});
