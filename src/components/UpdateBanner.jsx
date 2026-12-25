import React from 'react';

export default function UpdateBanner({ show, onReload }) {
  if (!show) return null;
  return (
    <div role="alert" className="fixed top-0 inset-x-0 z-[60] max-w-md mx-auto bg-slate-900 text-white px-3 py-2.5 flex items-center gap-2 shadow-lg">
      <p className="flex-1 text-sm">Có bản cập nhật mới. Bạn cần tải lại trang.</p>
      <button type="button" onClick={onReload} className="px-3 py-1.5 rounded-lg bg-brand-600 text-sm font-bold">
        Tải lại
      </button>
    </div>
  );
}
