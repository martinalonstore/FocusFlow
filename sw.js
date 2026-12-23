self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' })
    .then(list => list[0] ? list[0].focus() : self.clients.openWindow('./')));
});
