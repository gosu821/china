import React from 'react';
import { useRegisterSW } from 'virtual:pwa-register/react';
import UpdateBanner from './UpdateBanner';

/** Registers the service worker and asks the learner to reload on a new version. */
export default function PwaUpdate() {
  const {
    needRefresh: [needRefresh],
    updateServiceWorker
  } = useRegisterSW({
    onRegisteredSW(_url, reg) {
      if (!reg) return;
      const check = () => navigator.onLine && reg.update().catch(() => {});
      setInterval(check, 10 * 60 * 1000);
      document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && check());
    }
  });
  return <UpdateBanner show={needRefresh} onReload={() => updateServiceWorker(true)} />;
}
