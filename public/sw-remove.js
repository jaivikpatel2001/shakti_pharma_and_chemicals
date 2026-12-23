// Removes the worker of a browser with everything it stored, then loads the page again. While the website is closed, proxy.ts sends
// this in place of sw.js: the GoDaddy page that stood here before left a worker behind, which goes on showing its own stored copy.
// Also the emergency switch: copy it over public/sw.js and publish.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      await Promise.all((await caches.keys()).map((name) => caches.delete(name)));
      const open = await self.clients.matchAll({ type: "window" });
      await self.registration.unregister();
      open.forEach((page) => page.navigate(page.url));
    })(),
  );
});
