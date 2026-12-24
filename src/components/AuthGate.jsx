import React, { useState } from 'react';
import { API_URL } from '../config';
import { currentUser, sessionToken, signIn, signOut } from '../lib/accounts';
import { authRequest, cloudSync, endSession } from '../lib/cloudSync';
import { AuthContext } from './authContext';

const input = 'w-full h-11 px-3 rounded-xl border border-slate-300 bg-white text-base';

/** When an account server is configured, the app needs a user name and password. */
export default function AuthGate({ apiUrl = API_URL, children }) {
  const [user, setUser] = useState(currentUser);
  const [creating, setCreating] = useState(false);
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  if (!apiUrl) return children;

  const logout = () => {
    endSession({ apiUrl, token: sessionToken() }).catch(() => {});
    signOut();
    setPassword('');
    setUser(null);
  };

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const r = await authRequest(creating ? 'register' : 'login', { name: name.trim(), password }, { apiUrl });
      signIn(r.user, r.token);
      try {
        await cloudSync({ token: r.token, apiUrl }); // bring their data before the app reads storage
      } catch {
        /* the app retries later */
      }
      setUser(currentUser());
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  if (!user)
    return (
      <div className="min-h-[100dvh] flex flex-col items-center justify-center gap-3 p-6 bg-slate-50 text-center">
        <h1 className="text-2xl font-bold text-red-700">汉语说 · Hán Ngữ Nói</h1>
        <p className="text-sm text-slate-600 max-w-xs">
          {creating ? 'Tạo tài khoản để giữ sổ chữ, bài tập và tiến độ của bạn. Hãy nhớ mật khẩu: không lấy lại được.' : 'Đăng nhập để học tiếp.'}
        </p>
        <form onSubmit={submit} className="w-full max-w-xs space-y-2 text-left">
          <label className="block text-xs font-semibold text-slate-700">
            Tên người dùng
            <input className={input} value={name} onChange={(e) => setName(e.target.value)} autoComplete="username" autoCapitalize="none" required />
          </label>
          <label className="block text-xs font-semibold text-slate-700">
            Mật khẩu
            <input
              type="password"
              className={input}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={creating ? 'new-password' : 'current-password'}
              minLength={6}
              required
            />
          </label>
          <button type="submit" disabled={busy} className="w-full py-3 rounded-xl bg-red-600 disabled:bg-slate-300 text-white font-bold">
            {busy ? 'Đang xử lý...' : creating ? 'Tạo tài khoản' : 'Đăng nhập'}
          </button>
        </form>
        <button type="button" onClick={() => { setCreating(!creating); setError(''); }} className="text-sm text-red-700 underline">
          {creating ? 'Đã có tài khoản? Đăng nhập' : 'Tạo tài khoản mới'}
        </button>
        {error && <p className="text-sm text-red-600 max-w-xs">{error}</p>}
      </div>
    );

  return (
    <AuthContext.Provider key={user.id} value={{ user, apiUrl, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
