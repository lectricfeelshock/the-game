self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{});
self.addEventListener('push',e=>{
 let d={};try{d=e.data?e.data.json():{}}catch(x){d={body:e.data?e.data.text():''}}
 e.waitUntil(self.registration.showNotification(d.title||'The Game',{
  body:d.body||'Hay una nueva alerta.',icon:'img/icon-192.png',badge:'img/icon-192.png',
  tag:d.tag||'tg',renotify:true,requireInteraction:true,vibrate:[300,120,300,120,500],data:{url:d.url||'/'}}));
});
self.addEventListener('notificationclick',e=>{
 e.notification.close();
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{
  for(const c of l){if('focus' in c)return c.focus()}
  return clients.openWindow((e.notification.data&&e.notification.data.url)||'/');
 }));
});
