import { markDay } from '../lib/streak';
import React, { useMemo, useState } from 'react';
import { Volume2, Trash2 } from 'lucide-react';
import { useApp } from '../state';
import { dueCards, review } from '../lib/srs';
import { speak } from '../lib/speech';
import SayIt from '../components/SayIt';
import PinyinText from '../components/PinyinText';

export default function NotebookTab() {
  const { notebook, setNotebook, settings, openWord, deleteWord } = useApp();
  const [reviewing, setReviewing] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [filter, setFilter] = useState('');
  const now = Date.now();
  const due = useMemo(() => dueCards(notebook, now), [notebook, now]);
  const current = reviewing ? due[0] : null;

  const grade = (good) => {
    setNotebook((nb) => nb.map((c) => (c.hanzi === current.hanzi ? review(c, good, Date.now()) : c)));
    markDay();
    setRevealed(false);
  };

  const topics = useMemo(() => Array.from(new Set(notebook.map((n) => n.topic).filter(Boolean))), [notebook]);
  const list = notebook.filter((n) => !filter || n.topic === filter).slice().reverse();

  return (
    <div className="space-y-3">
      <div className="bg-white rounded-2xl p-4 border-2 border-brand-200 shadow-sm flex items-center justify-between">
        <div>
          <p className="text-sm font-bold text-slate-900">{due.length} từ cần ôn</p>
          <p className="text-xs text-slate-500">Tổng {notebook.length} từ trong sổ</p>
        </div>
        {!reviewing && due.length > 0 && (
          <button type="button" onClick={() => setReviewing(true)} className="px-4 py-2 rounded-xl clay-brand text-sm font-bold">
            Bắt đầu ôn
          </button>
        )}
        {reviewing && (
          <button type="button" onClick={() => setReviewing(false)} className="px-3 py-2 rounded-xl bg-slate-100 text-xs">
            Dừng
          </button>
        )}
      </div>

      {reviewing && !current && <p className="text-center text-sm text-emerald-700 py-6">🎉 Ôn xong hôm nay!</p>}

      {current && (
        <div className="bg-white rounded-2xl p-4 border-2 border-brand-200 shadow-sm space-y-3 text-center">
          <p className="text-xs text-slate-500">Nhìn chữ, nói to từ này rồi xem nghĩa</p>
          <SayIt target={current.hanzi} size="text-4xl" />
          {current.example && <PinyinText text={current.example} className="text-sm text-slate-600" />}
          {!revealed ? (
            <button type="button" onClick={() => setRevealed(true)} className="w-full py-2 rounded-xl bg-brand-800 text-white text-sm">
              Xem nghĩa
            </button>
          ) : (
            <>
              <p className="text-brand-600 text-sm">{current.pinyin}</p>
              <p className="text-lg text-slate-900">{current.meaning}</p>
              {current.exampleVi && <p className="text-xs text-slate-500">{current.exampleVi}</p>}
              <div className="grid grid-cols-2 gap-2">
                <button type="button" onClick={() => grade(false)} className="py-2 rounded-xl bg-slate-100 text-slate-700 text-sm font-semibold">
                  Quên
                </button>
                <button type="button" onClick={() => grade(true)} className="py-2 rounded-xl bg-emerald-600 text-white text-sm font-semibold">
                  Nhớ
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {!reviewing && (
        <>
          {topics.length > 0 && (
            <div className="flex flex-wrap gap-1">
              <button type="button" onClick={() => setFilter('')} className={`text-[11px] px-2 py-1 rounded-lg ${!filter ? 'bg-brand-800 text-white' : 'bg-white border'}`}>
                Tất cả
              </button>
              {topics.map((t) => (
                <button key={t} type="button" onClick={() => setFilter(t)} className={`text-[11px] px-2 py-1 rounded-lg ${filter === t ? 'bg-brand-800 text-white' : 'bg-white border'}`}>
                  {t}
                </button>
              ))}
            </div>
          )}
          {notebook.length === 0 && (
            <p className="text-sm text-slate-500 text-center py-6">
              Sổ trống. Khi nói chuyện, chạm vào chữ rồi bấm “Lưu vào sổ”, hoặc “Lưu tất cả” ở bộ từ chủ đề.
            </p>
          )}
          <div className="space-y-1.5">
            {list.map((n) => (
              <div key={n.hanzi} className="bg-white rounded-xl border-2 border-brand-200 px-3 py-2 flex items-center gap-2">
                <button type="button" onClick={() => openWord({ text: n.hanzi, entry: n })} className="flex-1 text-left min-w-0">
                  <span className="text-lg" style={{ fontFamily: '"Noto Sans SC",sans-serif' }}>
                    {n.hanzi}
                  </span>{' '}
                  <span className="text-xs text-brand-600">{n.pinyin}</span>
                  <span className="block text-xs text-slate-500 truncate">{n.meaning}</span>
                </button>
                <span className="text-[10px] text-slate-400">ô {n.box}</span>
                <button type="button" aria-label={`Nghe ${n.hanzi}`} onClick={() => speak(n.hanzi, { rate: settings.rate })} className="p-1 text-brand-600">
                  <Volume2 className="w-4 h-4" />
                </button>
                <button type="button" aria-label={`Xoá ${n.hanzi}`} onClick={() => deleteWord(n.hanzi)} className="p-1 text-slate-400">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
