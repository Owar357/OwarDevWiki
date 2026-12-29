// Service worker de OwarDev Wiki.
// Cambia el número de VERSION cuando quieras forzar a que todos limpien su copia guardada.
const VERSION = 'v1';
const CACHE = `owardev-wiki-${VERSION}`;
const SCOPE = self.registration.scope; // https://owar357.github.io/OwarDevWiki/

// --- Instalación: guarda todas las páginas y sus archivos ---
self.addEventListener('install', (event) => {
  event.waitUntil(precargarTodo());
  self.skipWaiting();
});

async function precargarTodo() {
  const cache = await caches.open(CACHE);

  // 1) Lista de páginas desde el sitemap (más la portada)
  let paginas = [SCOPE];
  try {
    const xml = await (await fetch(new URL('sitemap-0.xml', SCOPE))).text();
    paginas = [...new Set([...paginas, ...[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])])];
  } catch {}

  // 2) Descarga cada página y detecta los archivos que usa
  const recursos = new Set(['manifest.webmanifest', 'icon-192.png'].map((r) => new URL(r, SCOPE).href));
  await Promise.allSettled(
    paginas.map(async (url) => {
      const resp = await fetch(url);
      if (!resp.ok) return;
      await cache.put(url, resp.clone());
      const html = await resp.text();
      for (const m of html.matchAll(/(?:href|src)=["']([^"']+)["']/g)) {
        const abs = new URL(m[1], url);
        if (abs.origin === location.origin && abs.href.startsWith(SCOPE) && !paginas.includes(abs.href.split('#')[0])) {
          recursos.add(abs.href.split('#')[0]);
        }
      }
    })
  );

  // 3) Descarga esos archivos; si es CSS, también sus fuentes e imágenes
  await Promise.allSettled(
    [...recursos].map(async (url) => {
      const resp = await fetch(url);
      if (!resp.ok) return;
      await cache.put(url, resp.clone());
      if (url.endsWith('.css')) {
        const css = await resp.text();
        for (const m of css.matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
          if (m[1].startsWith('data:')) continue;
          try {
            const abs = new URL(m[1], url).href;
            const r = await fetch(abs);
            if (r.ok) await cache.put(abs, r);
          } catch {}
        }
      }
    })
  );
}

// --- Activación: borra copias de versiones anteriores ---
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((claves) => Promise.all(claves.filter((c) => c.startsWith('owardev-wiki-') && c !== CACHE).map((c) => caches.delete(c))))
      .then(() => self.clients.claim())
  );
});

// --- Peticiones ---
self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin || !url.href.startsWith(SCOPE)) return;

  // Páginas: primero internet (para ver lo nuevo); si falla, la copia guardada
  if (req.mode === 'navigate') {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE);
        try {
          const resp = await Promise.race([
            fetch(req),
            new Promise((_, rechazar) => setTimeout(rechazar, 4000)),
          ]);
          if (resp.ok) cache.put(req, resp.clone());
          return resp;
        } catch {
          return (await cache.match(req, { ignoreSearch: true })) || (await cache.match(SCOPE)) || Response.error();
        }
      })()
    );
    return;
  }

  // Archivos (estilos, imágenes, buscador): usa la copia y la renueva en segundo plano
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      const guardada = await cache.match(req);
      const red = fetch(req)
        .then((resp) => {
          if (resp.ok) cache.put(req, resp.clone());
          return resp;
        })
        .catch(() => null);
      return guardada || (await red) || Response.error();
    })()
  );
});
