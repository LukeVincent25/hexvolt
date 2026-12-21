/* HexVolt shell worker: cache the install shell; network-first for navigations.
   Paths are relative to the worker's own location so it works under a subpath
   such as GitHub Pages (/hexvolt/). */
const CACHE = "hexvolt-shell-v16";
const BASE = new URL("./", self.location.href);
const SHELL_FILES = [
  "./",
  "./index.html",
  "./manifest.json",
  "./apple-touch-icon.png",
  "./icon-192.png",
  "./icon-512.png",
];
const SHELL = SHELL_FILES.map((p) => new URL(p, BASE).href);
const INDEX = new URL("./index.html", BASE).href;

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
      .then((keys) => Promise.all(keys.filter((key) => key.startsWith("hexvolt-shell-") && key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

function isShellPath(pathname) {
  if (!pathname.startsWith(BASE.pathname)) return false;
  const rel = "./" + pathname.slice(BASE.pathname.length);
  return SHELL_FILES.includes(rel) || rel === "./sw.js";
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith(BASE.pathname)) return;

  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(INDEX, copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match(INDEX).then((hit) => hit || caches.match(SHELL[0]))),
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
