import React, { useEffect, useState } from 'react';
import { GOOGLE_CLIENT_ID } from '../config';
import { currentUser, signIn, signOut } from '../lib/accounts';
import { loadGoogle, requestToken, fetchProfile } from '../lib/google';
import { driveSync } from '../lib/driveSync';
import { AuthContext } from './authContext';

/** When a Google client ID is configured, the app needs a Google sign-in. */
export default function AuthGate({ clientId = GOOGLE_CLIENT_ID, children }) {
  const [user, setUser] = useState(currentUser);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!clientId) return;
    // Load early so the popup opens straight from the click (popup blockers).
    loadGoogle().then(
      () => setReady(true),
      (e) => setError(e.message)
    );
  }, [clientId]);

  if (!clientId) return children;

  const login = async () => {
    setBusy(true);
    setError('');
    try {
      const token = await requestToken(clientId);
      const profile = await fetchProfile(token);
      signIn(profile);
      try {
        await driveSync({ token }); // bring their data before the app reads storage
      } catch {
        /* offline or Drive error: the app retries later */
      }
      setUser(currentUser());
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  if (!user)
    return (
      <div className="min-h-[100dvh] flex flex-col items-center justify-center gap-4 p-6 bg-slate-50 text-center">
        <h1 className="text-2xl font-bold text-red-700">汉语说 · Hán Ngữ Nói</h1>
        <p className="text-sm text-slate-600 max-w-xs">
          Đăng nhập bằng Google để giữ sổ chữ, bài tập và tiến độ của bạn. Dữ liệu lưu trong Google Drive của chính bạn.
        </p>
        <button type="button" onClick={login} disabled={!ready || busy} className="px-5 py-3 rounded-xl bg-red-600 disabled:bg-slate-300 text-white font-bold">
          {busy ? 'Đang đăng nhập...' : 'Đăng nhập bằng Google'}
        </button>
        {error && <p className="text-sm text-red-600 max-w-xs">{error}</p>}
      </div>
    );

  const logout = () => {
    signOut();
    setUser(null);
  };
  return (
    <AuthContext.Provider key={user.sub} value={{ user, clientId, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
