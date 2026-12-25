import React, { useMemo, useState } from 'react';
import { Volume2, ChevronLeft, Mic } from 'lucide-react';
import { useApp } from '../state';
import { useHskBooks } from '../lib/useHskBooks';
import { dataLevel, normalizeText } from '../lib/hskText';
import { speak } from '../lib/speech';
import Sentence from '../components/Sentence';
import SayIt from '../components/SayIt';
import PinyinText from '../components/PinyinText';
import LevelNote from '../components/LevelNote';

export default function ReadTab() {
  const { level, dict, newChars, settings, openWord } = useApp();
  const books = useHskBooks();
  const lv = dataLevel(level);
  const [openIdx, setOpenIdx] = useState(null);
  const [practice, setPractice] = useState(null);
  const [showVi, setShowVi] = useState(false);
  const texts = useMemo(() => (books?.texts?.[String(lv)] || []).map(normalizeText), [books, lv]);

  if (!books) return <p className="text-center text-sm text-slate-400 py-10">Đang tải bài đọc...</p>;

  if (openIdx == null) {
    return (
      <div className="space-y-2">
        <LevelNote />
        <p className="text-xs text-slate-500">{texts.length} bài khóa HSK {lv}. Chạm để đọc, chạm chữ để học, bấm 🎤 để đọc to.</p>
        {texts.map((t, i) => (
          <button key={i} type="button" onClick={() => setOpenIdx(i)} className="w-full text-left bg-white rounded-xl border-2 border-brand-200 px-3 py-2">
            <span className="text-[10px] text-slate-400 block">Bài {t.lesson}</span>
            <span className="text-sm" style={{ fontFamily: '"Noto Sans SC",sans-serif' }}>
              {t.title}
            </span>
          </button>
        ))}
      </div>
    );
  }

  const t = texts[openIdx];
  return (
    <div data-testid="reader" className="space-y-3">
      <div className="flex items-center justify-between">
        <button type="button" onClick={() => { setOpenIdx(null); setPractice(null); }} className="text-xs text-slate-600 flex items-center">
          <ChevronLeft className="w-4 h-4" /> Danh sách
        </button>
        <div className="flex gap-2 text-xs">
          <label className="flex items-center gap-1">
            <input type="checkbox" checked={showVi} onChange={(e) => setShowVi(e.target.checked)} className="accent-brand-600" /> Nghĩa
          </label>
          <button type="button" onClick={() => speak(t.lines.map((l) => l.hanzi).join(''), { rate: settings.rate })} className="px-2 py-1 rounded-lg bg-brand-50 text-brand-700 flex items-center gap-1">
            <Volume2 className="w-3.5 h-3.5" /> Nghe cả bài
          </button>
        </div>
      </div>
      <div className="bg-white rounded-2xl p-3 border-2 border-brand-200 space-y-2">
        <h2 className="font-bold text-slate-900" style={{ fontFamily: '"Noto Sans SC",sans-serif' }}>
          {t.title}
        </h2>
        {t.setting && <PinyinText text={t.setting} className="text-xs text-slate-500" />}
        {t.lines.map((l, i) => (
          <div key={i} className="border-t border-slate-100 pt-2">
            <div className="flex items-start gap-2">
              {l.speaker && <span className="text-[11px] font-bold text-brand-700 shrink-0 mt-2" style={{ fontFamily: '"Noto Sans SC",sans-serif' }}>{l.speaker}</span>}
              <div className="flex-1 min-w-0">
                <Sentence text={l.hanzi} dict={dict} newChars={newChars(l.hanzi)} pinyinMode={settings.pinyinMode} onTap={openWord} size="text-lg" />
                {showVi && l.vi && <p className="text-xs text-slate-500">{l.vi}</p>}
              </div>
              <button type="button" aria-label="Nghe dòng" onClick={() => speak(l.hanzi, { rate: settings.rate })} className="p-1 text-brand-600">
                <Volume2 className="w-4 h-4" />
              </button>
              <button type="button" aria-label="Đọc dòng" onClick={() => setPractice(practice === i ? null : i)} className="p-1 text-slate-700">
                <Mic className="w-4 h-4" />
              </button>
            </div>
            {practice === i && (
              <div className="mt-2 bg-slate-50 rounded-xl p-2">
                <SayIt target={l.hanzi} size="text-lg" compact />
              </div>
            )}
          </div>
        ))}
        {showVi && t.vi && <p className="text-xs text-slate-500 border-t pt-2">{t.vi}</p>}
      </div>
    </div>
  );
}
