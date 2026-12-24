import React from 'react';
import { useAuth } from './authContext';

export default function AccountSection() {
  const auth = useAuth();
  if (!auth) return null;
  return (
    <div className="space-y-2">
      <h3 className="text-xs font-bold text-slate-800">👤 Tài khoản Google</h3>
      <p className="text-xs text-slate-600">
        {auth.user.name} · {auth.user.email}
      </p>
      <button type="button" onClick={auth.logout} className="w-full py-2 rounded-xl bg-slate-100 text-xs font-semibold">
        Đăng xuất
      </button>
    </div>
  );
}
