import React, { useState } from 'react';
import { Cloud, RefreshCw } from 'lucide-react';
import { useApp } from '../state';
import { syncNow } from '../lib/gistSync';

const TOKEN_URL = 'https://github.com/settings/tokens/new?scopes=gist&description=Han%20Ngu%20Noi%20sync';

export default function SyncSection({ draft, set }) {
  const { setSettings } = useApp();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);

  const run = async () => {
    setBusy(true);
    setMsg(null);
    try {
      const r = await syncNow({ token: draft.syncToken.trim(), gistId: draft.syncGistId });
      const patch = { syncToken: draft.syncToken.trim(), syncGistId: r.gistId, lastSyncAt: Date.now(), lastSyncError: '' };
      Object.entries(patch).forEach(([k, v]) => set(k, v));
      setSettings((p) => ({ ...p, ...patch }));
      setMsg({ ok: true, text: r.localChanged ? 'Đã đồng bộ. Có dữ liệu mới từ máy khác, app sẽ tải lại...' : 'Đã đồng bộ. Dữ liệu hai bên đã khớp.' });
      if (r.localChanged && import.meta.env.MODE !== 'test') setTimeout(() => window.location.reload(), 900);
    } catch (e) {
      setMsg({ ok: false, text: e.message.includes('Failed to fetch') ? 'Không kết nối được GitHub (kiểm tra mạng).' : e.message });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-2">
      <h3 className="text-xs font-bold text-slate-800 flex items-center gap-1">
        <Cloud className="w-3.5 h-3.5" /> Đồng bộ qua GitHub Gist
      </h3>
      <p className="text-[11px] text-slate-500">
        Lưu sổ chữ, từ chủ đề, bài tập, Quiz, hồ sơ AI vào 1 gist riêng tư trên GitHub của bạn. Máy khác nhập cùng token là có dữ liệu. Chat và API key
        không được đồng bộ.
      </p>
      <label htmlFor="syncToken" className="block text-xs font-semibold text-slate-700">
        GitHub token
      </label>
      <input
        id="syncToken"
        type="password"
        autoComplete="off"
        value={draft.syncToken}
        onChange={(e) => set('syncToken', e.target.value)}
        placeholder="ghp_..."
        className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 text-sm"
      />
      <p className="text-[11px] text-slate-400">
        <a href={TOKEN_URL} target="_blank" rel="noreferrer" className="text-red-700 underline">
          Tạo token
        </a>{' '}
        → chỉ tích quyền <b>gist</b> → Generate → copy dán vào đây.
      </p>
      <label className="flex items-center gap-2 text-sm text-slate-700">
        <input type="checkbox" checked={!!draft.autoSync} onChange={(e) => set('autoSync', e.target.checked)} className="w-4 h-4 accent-red-600" /> Tự đồng bộ khi mở app và khi rời app
      </label>
      <button
        type="button"
        onClick={run}
        disabled={busy || !draft.syncToken.trim()}
        className="w-full py-2 rounded-xl bg-slate-800 disabled:bg-slate-300 text-white text-xs font-semibold flex items-center justify-center gap-1"
      >
        <RefreshCw className={`w-3.5 h-3.5 ${busy ? 'animate-spin' : ''}`} /> Đồng bộ ngay
      </button>
      {msg && <p className={`text-xs ${msg.ok ? 'text-emerald-700' : 'text-red-600'}`}>{msg.text}</p>}
      {!msg && draft.lastSyncAt > 0 && <p className="text-[11px] text-slate-400">Lần cuối: {new Date(draft.lastSyncAt).toLocaleString('vi-VN')}</p>}
      {!msg && draft.lastSyncError && <p className="text-[11px] text-red-600">Lỗi lần trước: {draft.lastSyncError}</p>}
    </div>
  );
}
