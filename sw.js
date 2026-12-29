// 다곰 알림 담당. 화면이나 기록은 저장하지 않고 알림만 맡는다.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('push', function (e) { e.waitUntil(self.registration.showNotification('다곰', { body: '새 소식이 있어요.', icon: 'logo-180.png', tag: 'dagom' })); });
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (l) { if (l[0]) return l[0].focus(); if (e.notification.data) return self.clients.openWindow(e.notification.data); }));
});
