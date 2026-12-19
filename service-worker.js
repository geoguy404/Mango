// Scope isolates Mango from other projects hosted on the same GitHub Pages domain.
const base = self.registration.scope
const prefix = 'mango:' + base + ':'
const cacheName = prefix + 'v1'
const home = new URL('index.html', base).href
const files = [
  home, 'manifest.webmanifest', 'icons/apple-touch-icon.png',
  'icons/mango-192.png', 'icons/mango-512.png', 'icons/mango-maskable.png'
].map(path => new URL(path, base).href)

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache =>
    cache.addAll(files.map(url => new Request(url, { cache: 'reload' })))
  ))
})

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys()
    await Promise.all(names.filter(name => name.startsWith(prefix) && name !== cacheName)
      .map(name => caches.delete(name)))
    await self.clients.claim()
  })())
})

// Keep the most recent successful response, even when only index.html changed.
self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  url.search = ''
  const key = url.href === base ? home : url.href
  if (!files.includes(key)) return

  event.respondWith((async () => {
    const cache = await caches.open(cacheName)
    let response
    try {
      response = await fetch(request, { cache: 'no-cache' })
    } catch (error) {
      const saved = await cache.match(key)
      if (saved) return saved
      throw error
    }
    if (!response.ok) return (await cache.match(key)) || response
    if (!response.redirected) {
      try { await cache.put(key, response.clone()) } catch (error) {
        console.warn('Offline-Cache konnte nicht aktualisiert werden.', error)
      }
    }
    return response
  })())
})
