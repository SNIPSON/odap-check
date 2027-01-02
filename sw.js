// 다곰 알림 담당. 앱이 꺼져 있어도 알림이 오면 깨어나 잠금 화면에 띄운다. 화면이나 기록은 저장하지 않는다.
// 주소 끝의 r=t 는 선생님, r=p 는 학부모, 없으면 학생이다. 'dagom-push'에는 알림을 누르면 열 앱 주소와 켠 시각만 이 기기에 적어 둔다.
var R = new URLSearchParams(self.location.search).get('r'), T = R === 't', P = R === 'p';
function memo(k) { return caches.open('dagom-push').then(function (c) { return c.match(k); }).then(function (r) { return r ? r.text() : ''; }).catch(function () { return ''; }); }
function forget(k) { return caches.open('dagom-push').then(function (c) { return c.delete(k); }).catch(function () {}); }
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('push', function (e) {
  e.waitUntil(memo('on').then(function (t) {
    var first = t && Date.now() - t < 120000, got = ''; try { got = String(e.data.json().b || ''); } catch (x) {} // 문구가 없으면 기본 문구를 띄운다
    var body = got ? got : first ? '알림이 켜졌어요. 이렇게 알려 드릴게요.' : T ? '학생이 플래너를 썼어요.' : P ? '새 소식이 올라왔어요.' : '새 소식이 왔어요. 눌러서 확인해 보세요.';
    return self.registration.showNotification(T ? 'DagomT' : P ? '다곰 학부모' : 'Dagom', { body: body, icon: T ? 'logo-t-180.png' : 'logo-180.png', tag: first ? 'dagom-first' : 'dagom', renotify: true }).then(function () { if (first) return forget('on'); });
  }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (l) {
    if (l[0]) return l[0].focus();
    return memo('start').then(function (u) { if (u) return self.clients.openWindow(u); });
  }));
});
