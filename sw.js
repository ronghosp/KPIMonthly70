/* v1.1.1 service worker สำหรับติดตั้งเป็นแอป — ไม่ cache ข้อมูล (ข้อมูลเก็บใน localStorage และอัปเดตจาก API เสมอ) */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
