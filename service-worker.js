
self.addEventListener("install", event => {
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
});

// Background push notification
self.addEventListener("push", event => {
  let data = {};

  try {
    data = event.data ? event.data.json() : {};
  } catch (error) {
    data = {
      title: "IND SHOP",
      body: event.data ? event.data.text() : "आपके ऑर्डर में अपडेट है।"
    };
  }

  const title = data.notification?.title || data.title || "IND SHOP";
  const options = {
    body: data.notification?.body || data.body || "आपके ऑर्डर में नया अपडेट है।",
    icon: "./icon-192.png",
    badge: "./icon-192.png",
    data: {
      url: data.data?.url || data.url || "./"
    },
    tag: data.tag || "ind-shop-order"
  };

  event.waitUntil(
    self.registration.showNotification(title, options)
  );
});

// Notification click
self.addEventListener("notificationclick", event => {
  event.notification.close();

  const targetUrl = new URL(
    event.notification.data?.url || "./",
    self.location.origin
  ).href;

  event.waitUntil(
    self.clients.matchAll({
      type: "window",
      includeUncontrolled: true
    }).then(clients => {
      for (const client of clients) {
        if (client.url.startsWith(self.location.origin) && "focus" in client) {
          return client.focus();
        }
      }

      return self.clients.openWindow(targetUrl);
    })
  );
});
