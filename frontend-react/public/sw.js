self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", () => {
  console.log("Service Worker Activated");
});

self.addEventListener("fetch", () => {
  // Network-first strategy (simple & safe)
});
