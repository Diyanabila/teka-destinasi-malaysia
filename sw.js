
const CACHE_NAME = "teka-destinasi-v2";

const FILES_TO_CACHE = [
    "./",
    "./index.html",
    "./style.css",
    "./manifest.json",
    "./db.js",
    "./app.js",
    "./menu.js",

    // Ikon aplikasi
    "./icons/icon-192.png",
    "./icons/icon-512.png",

    // Gambar destinasi
    "./images/kl.jpg",
    "./images/afamosa.jpg",
    "./images/menara-condong.jpg",
    "./images/bukit-bendera.jpg",
    "./images/masjid-kristal.jpg",
    "./images/langkawi.jpg",
    "./images/bangunan-sultan-abdul-samad.jpg",
    "./images/masjid-putra.jpg",
    "./images/gunung-kinabalu.jpg",
    "./images/batu-caves.jpg",

    // SQLite
    "https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/sql-wasm.js",
    "https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/sql-wasm.wasm"
];

self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => cache.addAll(FILES_TO_CACHE))
    );

    self.skipWaiting();
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys().then((keys) => {
            return Promise.all(
                keys
                    .filter((key) => key !== CACHE_NAME)
                    .map((key) => caches.delete(key))
            );
        })
    );

    self.clients.claim();
});

self.addEventListener("fetch", (event) => {
    if (event.request.method !== "GET") return;

    const url = new URL(event.request.url);

    // Abaikan parameter kosong pada URL
    url.search = "";

    event.respondWith(
        caches.match(url.href).then((cachedResponse) => {
            if (cachedResponse) {
                return cachedResponse;
            }

            return fetch(event.request);
        })
    );
});