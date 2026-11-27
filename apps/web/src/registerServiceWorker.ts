export function registerServiceWorker() {
  // Private review must never persist consent-held media in offline caches.
  if (location.hostname === "127.0.0.1" && location.port === "5191") return;
  if (!("serviceWorker" in navigator) || import.meta.env.DEV) return;

  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch((error: unknown) => {
      console.warn("Offline service worker registration failed", error);
    });
  });
}
