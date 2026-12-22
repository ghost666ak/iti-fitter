const CACHE_NAME = "iti-fitter-pwa-v10";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./styles/main.css",
  "./app.js",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./data/icons.js",
  "./data/syllabus.js",
  "./data/diagrams.js",
  "./data/notes_tt_1.js",
  "./data/notes_tt_2.js",
  "./data/notes_core.js",
  "./data/flashcards.js",
  "./data/quizzes.js",
  "./data/official_aitt_sets.js",
  "./data/pyq_bank.js",
  "./images/diagrams/outside_micrometer.jpg",
  "./images/diagrams/vernier_caliper.jpg",
  "./images/diagrams/marking_tools.jpg",
  "./images/diagrams/basic_fitting_tools.jpg",
  "./images/diagrams/welding_flames_arc.jpg",
  "./images/diagrams/twist_drill.jpg",
  "./images/diagrams/centre_lathe.jpg",
  "./images/diagrams/engineering_drawing_chart.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          if (!response || response.status !== 200 || response.type !== "basic") {
            return response;
          }
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          return response;
        })
        .catch(() => {
          if (event.request.mode === "navigate") {
            return caches.match("./index.html");
          }
          return Response.error();
        });
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const client of list) {
        if ("focus" in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow("./");
    })
  );
});
