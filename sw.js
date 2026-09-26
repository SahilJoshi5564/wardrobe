const CACHE = "wardrobe-v14";
const ASSETS = ["./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png"];

// Some hosts (trailing-slash normalization, HTTPS canonicalization, etc.) can
// hand back a redirected Response even for an asset you expect to load
// directly. Safari refuses to let a service worker serve a redirected
// Response for a page navigation ("Response served by service worker has
// redirections"), so any response we cache or return gets rebuilt as a
// plain, non-redirected Response first. Wrapping in `new Response(...)`
// always produces `redirected: false`, which is what clears it.
async function cleanResponse(res) {
  if (!res.redirected) return res;
  const body = await res.blob();
  return new Response(body, { status: res.status, statusText: res.statusText, headers: res.headers });
}

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then(async (c) => {
      for (const url of ASSETS) {
        try {
          const res = await fetch(url, { cache: "no-store" });
          if (res.ok) await c.put(url, await cleanResponse(res));
        } catch {}
      }
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;

  // Page navigations: always resolve to index.html (single-page app),
  // network-first so updates show up, falling back to the cached copy
  // when offline. Never hand Safari a redirected Response here.
  if (e.request.mode === "navigate") {
    e.respondWith(
      fetch(e.request)
        .then(async (res) => {
          const clean = await cleanResponse(res);
          caches.open(CACHE).then((c) => c.put("./index.html", clean.clone()));
          return clean;
        })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }

  e.respondWith(
    caches.match(e.request).then(
      (cached) =>
        cached ||
        fetch(e.request).then(async (res) => {
          const clean = await cleanResponse(res);
          caches.open(CACHE).then((c) => c.put(e.request, clean.clone()));
          return clean;
        })
    )
  );
});
