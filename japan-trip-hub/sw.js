const CACHE="jth-v17";
const IMAGES="app-icon weather-sun weather-partly weather-cloud weather-rain weather-snow hero-banner hero-banner-2 nav-home nav-calendar nav-expense nav-docs nav-more icon-plus icon-plane icon-train icon-torii icon-deer icon-fuji icon-snow icon-onsen icon-theme-park icon-destination icon-ramen icon-beverage icon-dessert icon-shopping icon-other icon-passport icon-ticket icon-voucher icon-stay icon-cats-playing icon-bad-kitty".split(" ");
const SHELL=["./","styles.css?v=17","app.js?v=17","manifest.json","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:"reload"}))).then(()=>Promise.allSettled(IMAGES.map(n=>c.add(`images/${n}.svg`))))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>clients.claim())));
// Serve from cache at once, then refresh the cache in the background.
self.addEventListener("fetch",e=>{
 const r=e.request;
 const o=new URL(r.url).origin;
 if(r.method!=="GET"||(o!==location.origin&&!/fonts\.(googleapis|gstatic)\.com$/.test(o)))return;
 const key=r.mode==="navigate"?"./":r;
 const net=fetch(r,{cache:"no-cache"}).then(async res=>{if((res.ok||res.type==="opaque")&&!res.redirected)await (await caches.open(CACHE)).put(key,res.clone());return res});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(caches.match(key,{ignoreSearch:r.mode==="navigate"}).then(hit=>hit||net));
});