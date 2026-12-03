self.addEventListener("install", event => {
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("push", event => {
  const options = {
    body: event.data
      ? event.data.text()
      : "Tu as un rappel à consulter."
  };

  event.waitUntil(
    self.registration.showNotification("FollowUp Pro", options)
  );
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  event.waitUntil(
    self.clients.openWindow("./")
  );
});
