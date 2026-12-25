import React, { useEffect, useState } from 'react';
import { Download } from 'lucide-react';

const isIos = () => typeof navigator !== 'undefined' && /iphone|ipad|ipod/i.test(navigator.userAgent);
const isStandalone = () =>
  typeof window !== 'undefined' && (window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true);

/** "Cài app" button: uses the browser install prompt; on iPhone shows how to add to Home Screen. */
export default function InstallButton() {
  const [deferred, setDeferred] = useState(null);
  const [iosHint, setIosHint] = useState(false);
  const [installed, setInstalled] = useState(isStandalone());

  useEffect(() => {
    const onPrompt = (e) => {
      e.preventDefault();
      setDeferred(e);
    };
    const onInstalled = () => {
      setInstalled(true);
      setDeferred(null);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  if (installed) return null;
  const ios = isIos();
  if (!deferred && !ios) return null;

  const click = async () => {
    if (deferred) {
      await deferred.prompt();
      await deferred.userChoice?.catch(() => null);
      setDeferred(null);
    } else {
      setIosHint((v) => !v);
    }
  };

  return (
    <>
      <button type="button" onClick={click} aria-label="Cài app" className="px-2 py-1.5 rounded-lg bg-brand-600 text-white text-[11px] font-semibold flex items-center gap-1">
        <Download className="w-3.5 h-3.5" /> Cài app
      </button>
      {iosHint && (
        <div className="absolute right-2 top-full mt-1 w-60 bg-white text-slate-800 text-xs rounded-xl shadow-lg p-3 z-40">
          Trên iPhone: bấm nút <b>Chia sẻ</b> (ô vuông có mũi tên) ở Safari, rồi chọn <b>Thêm vào MH chính</b>. App sẽ chạy như ứng dụng thật, dùng được offline.
        </div>
      )}
    </>
  );
}
