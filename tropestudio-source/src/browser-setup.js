import {assetUrl} from './paths.js';

// GitHub Pages cannot set the isolation headers required by threaded DECtalk.
// Install a worker scoped to this app and reload once, before mounting React.
export async function prepareBrowserVoice() {
  if (!isSecureContext || !('serviceWorker' in navigator)) return;
  const key = 'tropestudio-isolation-reload';
  try {
    await navigator.serviceWorker.register(assetUrl('isolation-sw.js'), {
      scope: import.meta.env.BASE_URL,
      updateViaCache: 'none',
    });
    if (crossOriginIsolated) {
      try { sessionStorage.removeItem(key); } catch {}
      return;
    }
    const expected = new URL(assetUrl('isolation-sw.js'), location.origin).href;
    const controlled = () => navigator.serviceWorker.controller?.scriptURL === expected;
    if (!controlled()) await new Promise(resolve => {
      const finish = () => {
        clearTimeout(timer);
        navigator.serviceWorker.removeEventListener('controllerchange', changed);
        resolve();
      };
      const changed = () => { if (controlled()) finish(); };
      const timer = setTimeout(finish, 8000);
      navigator.serviceWorker.addEventListener('controllerchange', changed);
      changed();
    });
    // If storage is unavailable, keep text and melody mode usable without loops.
    if (controlled() && !sessionStorage.getItem(key)) {
      sessionStorage.setItem(key, '1');
      location.reload();
      await new Promise(() => {});
    }
  } catch (error) {
    console.warn('Sung voice setup was unavailable:', error.message);
  }
}
