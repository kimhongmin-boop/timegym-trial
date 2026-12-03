// TIME GYM 관리자 웹 앱 · 화면 파일만 저장 (회원 정보는 저장하지 않음)
const C='tg-admin-'+"0.1.101";
self.addEventListener('install',e=>{self.skipWaiting();});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('tg-admin-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('version.json'))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));}return r;}).catch(()=>caches.match(e.request)));});
// 12/3 직원 휴대폰 알림 (공지 · 할 일 · 건의) — 눌러서 열면 소통 화면
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{};}catch(_){d={body:e.data?e.data.text():''};}
  e.waitUntil(self.registration.showNotification(d.title||'TIME 스튜디오',{body:d.body||'',tag:d.tag||undefined,icon:'../icons/admin-192.png',badge:'../icons/admin-192.png',data:{tag:d.tag||''}}));});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=new URL('./#msg',self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if(c.url.startsWith(self.registration.scope)){c.postMessage({tg:'open-msg'});return c.focus();}}return self.clients.openWindow(url);}));});
