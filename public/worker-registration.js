(function registerNbcfcServiceWorker() {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
    return;
  }

  window.addEventListener('load', function onLoad() {
    navigator.serviceWorker
      .register('/sw.js', { scope: '/' })
      .catch(function onRegisterError(error) {
        if (typeof console !== 'undefined' && console.warn) {
          console.warn('[NBCFC] Service worker registration failed:', error);
        }
      });
  });
})();
