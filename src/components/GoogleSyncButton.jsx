import React, { useEffect, useRef, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { useAuth } from './authContext';
import { loadGoogle, requestToken, savedToken } from '../lib/google';
import { driveSync } from '../lib/driveSync';

const reload = () => {
  if (import.meta.env.MODE !== 'test') window.location.reload();
};

/**
 * Syncs with Drive on open and on leave. Google tokens last about an hour and
 * can only be renewed from a tap, so then this shows a button.
 */
export default function GoogleSyncButton() {
  const auth = useAuth();
  const [stale, setStale] = useState(false);
  const pending = useRef(false);

  const run = async (token, reloadNow) => {
    try {
      const r = await driveSync({ token });
      if (r.localChanged) {
        if (reloadNow) reload();
        else pending.current = true;
      }
      setStale(false);
    } catch (e) {
      if (/401/.test(e.message)) setStale(true);
    }
  };

  useEffect(() => {
    if (!auth) return undefined;
    loadGoogle().catch(() => {});
    const check = (reloadNow) => {
      const t = savedToken();
      if (t) run(t, reloadNow);
      else setStale(true);
    };
    check(true);
    const onVis = () => {
      if (document.visibilityState === 'hidden') check(false);
      else if (pending.current) reload();
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!auth || !stale) return null;
  const renew = async () => {
    try {
      await run(await requestToken(auth.clientId), true);
    } catch {
      setStale(true);
    }
  };
  return (
    <button type="button" onClick={renew} className="flex items-center gap-1 text-[11px] font-semibold rounded-lg bg-white/15 px-2 py-1.5">
      <RefreshCw className="w-3 h-3" /> Đồng bộ
    </button>
  );
}
