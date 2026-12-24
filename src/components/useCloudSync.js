import { useEffect, useRef } from 'react';
import { useAuth } from './authContext';
import { sessionToken } from '../lib/accounts';
import { cloudSync } from '../lib/cloudSync';

const reload = () => {
  if (import.meta.env.MODE !== 'test') window.location.reload();
};

/** Saves to the account server on open and on leave. An ended session signs out. */
export function useCloudSync() {
  const auth = useAuth();
  const pending = useRef(false);

  useEffect(() => {
    if (!auth) return undefined;
    const run = async (reloadNow) => {
      try {
        const r = await cloudSync({ token: sessionToken(), apiUrl: auth.apiUrl });
        if (r.localChanged) {
          if (reloadNow) reload();
          else pending.current = true;
        }
      } catch (e) {
        if (e.status === 401) auth.logout();
      }
    };
    run(true);
    const onVis = () => {
      if (document.visibilityState === 'hidden') run(false);
      else if (pending.current) reload();
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
