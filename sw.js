// 医学物理士認定試験 CBT過去問演習アプリ Service Worker（iPhone/PWA オフライン対応）
const CACHE_NAME = "medphys-cbt-v2027-03";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./css/style.css",
  "./js/figures.js",
  "./js/obsidian.js",
  "./js/sync.js",
  "./js/app.js",
  "./data/taxonomy.js",
  "./data/questions-2019.js",
  "./data/questions-2020.js",
  "./data/questions-2021.js",
  "./data/questions-2022.js",
  "./data/questions-2023.js",
  "./data/questions-2024.js",
  "./data/descriptive-2019-2021.js",
  "./data/descriptive-2022-2024.js",
  "./data/medbio-taxonomy.js",
  "./data/medbio-2019.js",
  "./data/medbio-2020.js",
  "./data/medbio-2021.js",
  "./data/medbio-2022.js",
  "./data/medbio-2023.js",
  "./data/medbio-2024.js",
  "./data/answers.js",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

const FIGURE_ASSETS = [
  "./images/figures/2019_40.png",
  "./images/figures/2019_53.png",
  "./images/figures/2019_54.png",
  "./images/figures/2019_56.png",
  "./images/figures/2019_61.png",
  "./images/figures/2020_54.png",
  "./images/figures/2020_55.png",
  "./images/figures/2020_68.png",
  "./images/figures/2020_73.png",
  "./images/figures/2021_16.png",
  "./images/figures/2021_53.png",
  "./images/figures/2021_57.png",
  "./images/figures/2021_61.png",
  "./images/figures/2022_5.png",
  "./images/figures/2022_16.png",
  "./images/figures/2022_51.png",
  "./images/figures/2022_52.png",
  "./images/figures/2022_71.png",
  "./images/figures/2022_73.png",
  "./images/figures/2022_74.png",
  "./images/figures/2023_9.png",
  "./images/figures/2023_20.png",
  "./images/figures/2023_44.png",
  "./images/figures/2023_51.png",
  "./images/figures/2023_55.png",
  "./images/figures/2023_56.png",
  "./images/figures/2023_62.png",
  "./images/figures/2023_76.png",
  "./images/figures/2024_1.png",
  "./images/figures/2024_3.png",
  "./images/figures/2024_8.png",
  "./images/figures/2024_16.png",
  "./images/figures/2024_47.png",
  "./images/figures/2024_51.png",
  "./images/figures/2024_55.png",
  "./images/figures/2024_71.png",
  "./images/figures/2024_78.png",
  "./images/figures/mb_2021_2.png",
  "./images/figures/mb_2021_11.png",
  "./images/figures/mb_2021_22.png",
  "./images/figures/mb_2021_52.png",
  "./images/figures/mb_2021_54.png",
  "./images/figures/mb_2022_8.png",
  "./images/figures/mb_2022_9.png",
  "./images/figures/mb_2022_30.png",
  "./images/figures/mb_2022_59.png",
  "./images/figures/mb_2023_8.png",
  "./images/figures/mb_2023_10.png",
  "./images/figures/mb_2023_28.png",
  "./images/figures/mb_2024_7.png",
  "./images/figures/mb_2024_12.png",
  "./images/figures/mb_2024_26.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll([...CORE_ASSETS, ...FIGURE_ASSETS]))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const fetchPromise = fetch(event.request)
        .then((res) => {
          if (res && res.status === 200 && res.type === "basic") {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return res;
        })
        .catch(() => cached);
      return cached || fetchPromise;
    })
  );
});
