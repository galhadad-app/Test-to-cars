/* Shinua Push Service Worker — no external imports, so registration cannot fail because of Firebase SDK loading. */

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

function readPushPayload(event) {
  if (!event.data) return {};
  try {
    return event.data.json() || {};
  } catch (_) {
    try {
      return { data: { body: event.data.text() || '' } };
    } catch (__){
      return {};
    }
  }
}

self.addEventListener('push', (event) => {
  const payload = readPushPayload(event);
  const notification = payload.notification || {};
  const data = payload.data || {};
  const title = notification.title || data.title || 'שינועון';
  const targetUrl = data.url || notification.click_action || '/';

  const options = {
    body: notification.body || data.body || '',
    icon: notification.icon || data.icon || '/logo.png',
    badge: notification.badge || data.badge || '/logo.png',
    tag: notification.tag || data.tag || data.eventType || 'shinua-push',
    renotify: true,
    data: {
      url: targetUrl,
      orderId: data.orderId || '',
      eventType: data.eventType || ''
    }
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const relativeUrl = event.notification && event.notification.data && event.notification.data.url
    ? event.notification.data.url
    : '/';
  const targetUrl = new URL(relativeUrl, self.location.origin).href;

  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const client of windows) {
      if (client.url.startsWith(self.location.origin)) {
        if ('navigate' in client && client.url !== targetUrl) await client.navigate(targetUrl);
        if ('focus' in client) return client.focus();
      }
    }
    return self.clients.openWindow(targetUrl);
  })());
});
