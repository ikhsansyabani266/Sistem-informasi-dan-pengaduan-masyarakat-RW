const CACHE_NAME = 'rw-peduli-v5';
const APP_SHELL = ['./','./index.php','./index.html','./manifest.json','./user/index.html','./user/css/user.css','./shared/css/base.css'];
self.addEventListener('install', (event) => { event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))); self.skipWaiting(); });
self.addEventListener('activate', (event) => { event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))); self.clients.claim(); });
self.addEventListener('fetch', (event) => { if (event.request.method !== 'GET' || event.request.url.includes('supabase.co')) return; event.respondWith(fetch(event.request).then((response) => { const copy=response.clone(); caches.open(CACHE_NAME).then((cache)=>cache.put(event.request,copy)); return response; }).catch(()=>caches.match(event.request).then((cached)=>cached || caches.match('./user/index.html')))); });


