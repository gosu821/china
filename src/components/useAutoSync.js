import { useEffect, useRef } from 'react';
import { useApp } from '../state';
import { syncNow } from '../lib/gistSync';

const reload = () => {
  if (import.meta.env.MODE !== 'test') window.location.reload();
};

/** Sync with the gist when the app opens and when the learner leaves it. */
export function useAutoSync() {
  const { settings, setSettings } = useApp();
  const busy = useRef(false);
  const pendingReload = useRef(false);
  const cfg = useRef(settings);
  cfg.current = settings;

  useEffect(() => {
    const run = async (reloadNow) => {
      const s = cfg.current;
      if (!s.autoSync || !s.syncToken || busy.current) return;
      if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
      busy.current = true;
      try {
        const r = await syncNow({ token: s.syncToken, gistId: s.syncGistId });
        setSettings((p) => ({ ...p, syncGistId: r.gistId, lastSyncAt: Date.now(), lastSyncError: '' }));
        if (r.localChanged) {
          if (reloadNow) reload();
          else pendingReload.current = true;
        }
      } catch (e) {
        setSettings((p) => ({ ...p, lastSyncError: e.message }));
      } finally {
        busy.current = false;
      }
    };
    run(true);
    const onVis = () => {
      if (document.visibilityState === 'hidden') run(false);
      else if (pendingReload.current) reload();
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
