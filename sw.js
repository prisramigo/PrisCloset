
const prefix = 'pris-closet:' + self.registration.scope + ':'
const cacheName = prefix + "4ddb7289e02a70601a89"
const assets = ["assets/hero-B7Sr6CiS.webp","assets/index-3FMF2XmV.css","assets/index-I3_bg25I.js","assets/manrope-cyrillic-wght-normal-Dvxsihut.woff2","assets/manrope-greek-wght-normal-DL7QRZyv.woff2","assets/manrope-latin-ext-wght-normal-Ch3YOpNY.woff2","assets/manrope-latin-wght-normal-DHIcAJRg.woff2","assets/manrope-vietnamese-wght-normal-usUDDRr7.woff2","assets/playfair-display-cyrillic-wght-italic-D5dBZ3aJ.woff2","assets/playfair-display-cyrillic-wght-normal-5WvUvBgz.woff2","assets/playfair-display-latin-ext-wght-italic-ze_cPdSg.woff2","assets/playfair-display-latin-ext-wght-normal-CT1r92Rl.woff2","assets/playfair-display-latin-wght-italic-DmbndNpe.woff2","assets/playfair-display-latin-wght-normal-BOwq7MWX.woff2","assets/playfair-display-vietnamese-wght-italic-DUEcMSM3.woff2","assets/playfair-display-vietnamese-wght-normal-Cabi7G8-.woff2","demo/abrigo.webp","demo/aros.webp","demo/bailarinas.webp","demo/blazer-camel.webp","demo/bolso.webp","demo/camisa.webp","demo/camiseta.webp","demo/jeans.webp","demo/pantalon-negro.webp","demo/top-marfil.webp","demo/vestido.webp","demo/zapatillas.webp","hero.webp","icon-192.png","icon-512.png","icon-maskable.png","index.html","licenses/lucide-react.txt","licenses/manrope.txt","licenses/playfair-display.txt","licenses/react-dom.txt","licenses/react.txt","licenses/scheduler.txt","licenses/vite.txt","manifest.webmanifest"]
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(assets)))
})
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith(prefix) && key !== cacheName).map(key => caches.delete(key))
  )).then(() => self.clients.claim()))
})
self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return
  if (request.mode === 'navigate') {
    event.respondWith(caches.open(cacheName).then(cache => cache.match('index.html')).then(cached => cached || fetch(request)))
    return
  }
  event.respondWith(caches.open(cacheName).then(cache => cache.match(request)).then(cached => cached || fetch(request)))
})
