/* HexVolt shell worker: cache the install shell; network-first for navigations. */
const CACHE = "hexvolt-shell-v20";
const SHELL = [
  "./",
  "./index.html",
  "./manifest.json",
  "./apple-touch-icon.png",
  "./icon-192.png",
  "./icon-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(SHELL))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

function scopeBase() {
  return new URL("./", self.registration.scope).pathname;
}

function relPath(pathname) {
  const base = scopeBase();
  if (pathname === base || pathname === base.slice(0, -1)) return "";
  if (pathname.startsWith(base)) return pathname.slice(base.length);
  return pathname.replace(/^\//, "");
}

function isShellPath(pathname) {
  const rel = relPath(pathname);
  return (
    rel === "" ||
    rel === "index.html" ||
    rel === "manifest.json" ||
    rel === "apple-touch-icon.png" ||
    rel === "icon-192.png" ||
    rel === "icon-512.png" ||
    rel === "sw.js"
  );
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put("./index.html", copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match("./index.html").then((hit) => hit || caches.match("./"))),
    );
    return;
  }

  if (!isShellPath(url.pathname)) return;

  event.respondWith(
    caches.match(req).then((hit) => {
      const fetched = fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => hit);
      return hit || fetched;
    }),
  );
});
