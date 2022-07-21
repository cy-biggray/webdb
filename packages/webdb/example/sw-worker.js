/* service-worker.js */

self.addEventListener('install', function (event) {
  // ...
  console.log('lxh---install:::', event);
});

self.addEventListener('activate', function (event) {
  // ...
  console.log('lxh---activate:::', event);
});

self.addEventListener('fetch', function (event) {
  // ...
  console.log('lxh---fetch:::', event);
});
