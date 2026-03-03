const CACHE = 'gic-v2';
const SHELL = ['index.html','admin-dashboard.html','admin-app.html','manifest.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL).catch(()=>{})));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim();});
self.addEventListener('fetch',e=>{
  if(e.request.url.includes('googleapis')||e.request.url.includes('gstatic')||e.request.url.includes('firestore'))return;
  e.respondWith(fetch(e.request).then(r=>{const rc=r.clone();caches.open(CACHE).then(c=>c.put(e.request,rc));return r;}).catch(()=>caches.match(e.request)));
});
// Push notification handler
self.addEventListener('push',e=>{
  const data=e.data?e.data.json():{title:'GIC Broadband',body:'New notification'};
  e.waitUntil(self.registration.showNotification(data.title||'GIC Admin',{body:data.body||'',icon:'/icon-192.png',badge:'/icon-192.png',tag:'gic-admin'}));
});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow('/admin-app.html'));});
