import React, { useState } from 'react';
import { Download, Upload, Copy } from 'lucide-react';
import { exportBackup, importBackup } from '../lib/backup';

const reloadSoon = () => {
  if (import.meta.env.MODE === 'test') return;
  setTimeout(() => window.location.reload(), 800);
};

export default function BackupSection() {
  const [text, setText] = useState('');
  const [msg, setMsg] = useState(null); // {ok, text}

  const restore = (raw) => {
    try {
      const n = importBackup(raw);
      setMsg({ ok: true, text: `Đã khôi phục ${n} mục. App sẽ tải lại...` });
      reloadSoon();
    } catch (e) {
      setMsg({ ok: false, text: e.message });
    }
  };

  const download = () => {
    const blob = new Blob([exportBackup()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `han-ngu-noi-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(exportBackup());
      setMsg({ ok: true, text: 'Đã copy. Dán vào máy khác ở ô bên dưới rồi bấm Khôi phục.' });
    } catch {
      setMsg({ ok: false, text: 'Không copy được, hãy dùng nút Tải file.' });
    }
  };

  const fromFile = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    f.text().then(restore);
  };

  return (
    <div className="space-y-2">
      <h3 className="text-xs font-bold text-slate-800">💾 Sao lưu / chuyển sang máy khác</h3>
      <p className="text-[11px] text-slate-400">Gồm sổ chữ, bài tập, chat, hồ sơ AI, cài đặt. Không bao giờ chứa API key.</p>
      <div className="grid grid-cols-2 gap-2">
        <button type="button" onClick={copy} className="py-2 rounded-xl bg-slate-100 text-xs font-semibold flex items-center justify-center gap-1">
          <Copy className="w-3.5 h-3.5" /> Copy sao lưu
        </button>
        <button type="button" onClick={download} className="py-2 rounded-xl bg-slate-100 text-xs font-semibold flex items-center justify-center gap-1">
          <Download className="w-3.5 h-3.5" /> Tải file
        </button>
      </div>
      <label htmlFor="backupText" className="block text-xs font-semibold text-slate-700">
        Dán dữ liệu sao lưu
      </label>
      <textarea id="backupText" rows={2} value={text} onChange={(e) => setText(e.target.value)} className="w-full px-3 py-2 rounded-xl border-2 border-brand-200 bg-slate-50 text-xs" />
      <div className="grid grid-cols-2 gap-2">
        <button type="button" onClick={() => restore(text)} disabled={!text.trim()} className="py-2 rounded-xl bg-brand-600 disabled:bg-slate-300 text-white text-xs font-semibold">
          Khôi phục
        </button>
        <label className="py-2 rounded-xl bg-slate-100 text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer">
          <Upload className="w-3.5 h-3.5" /> Mở file
          <input type="file" accept="application/json,.json" onChange={fromFile} className="hidden" />
        </label>
      </div>
      {msg && <p className={`text-xs ${msg.ok ? 'text-emerald-700' : 'text-red-600'}`}>{msg.text}</p>}
    </div>
  );
}
