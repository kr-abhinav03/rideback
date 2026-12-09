self.addEventListener('push',e=>{ let d={title:'RideBack',body:'You have a new update'}; try{ d=e.data.json(); }catch(_){ } e.waitUntil(self.registration.showNotification(d.title,{body:d.body,icon:'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y="80" font-size="80">R</text></svg>',data:{url:d.url||'/'}})); });
self.addEventListener('notificationclick',e=>{ e.notification.close(); e.waitUntil(clients.openWindow((e.notification.data&&e.notification.data.url)||'/')); });
self.addEventListener('fetch',()=>{});
