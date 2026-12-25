/* Aarambh service worker: offline start + cached libraries. Bump VERSION to force an update. */
var VERSION='aarambh-v7',SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(VERSION).then(function(c){return c.addAll(SHELL)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==VERSION}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var r=e.request,u=new URL(r.url);
 if(r.method!=='GET')return;
 if(/\.supabase\.co$/.test(u.hostname))return;            /* never cache account or data calls */
 var same=u.origin===self.location.origin,lib=/(^|\.)cdnjs\.cloudflare\.com$|fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
 if(!same&&!lib)return;
 if(same&&(r.mode==='navigate'||/(\/|index\.html)$/.test(u.pathname))){   /* pages: network first, so updates show on the next open; cache only if offline or slow */
  e.respondWith(caches.open(VERSION).then(function(c){var net=fetch(r,{cache:'no-cache'}).then(function(res){if(res&&res.ok)c.put('index.html',res.clone());return res});
   var slow=new Promise(function(ok){setTimeout(function(){ok(c.match('index.html'))},3000)});
   return Promise.race([net.catch(function(){return c.match('index.html')}),slow]).then(function(x){return x||net})}));return}
 e.respondWith(caches.open(VERSION).then(function(c){return c.match(r,{ignoreSearch:true}).then(function(hit){
  var net=fetch(r).then(function(res){if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res}).catch(function(){return hit||(r.mode==='navigate'?c.match('index.html'):Response.error())});
  return hit||net})}))});
