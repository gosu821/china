import React, { useMemo, useState } from 'react';
import { useApp } from '../state';
import { useHskBooks } from '../lib/useHskBooks';
import { dataLevel, fillBlank } from '../lib/hskText';
import SayIt from '../components/SayIt';
import LevelNote from '../components/LevelNote';

export default function QuizTab() {
  const { level } = useApp();
  const books = useHskBooks();
  const lv = dataLevel(level);
  const items = useMemo(() => (books?.exercises?.[String(lv)] || []).filter((e) => e.type === 'fill_blank' && e.q.includes('__')), [books, lv]);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);

  if (!books) return <p className="text-center text-sm text-slate-400 py-10">Đang tải bài tập...</p>;
  const it = items[idx % Math.max(items.length, 1)];
  if (!it) return <p className="text-sm text-slate-500">Chưa có bài tập cho cấp này.</p>;
  const full = fillBlank(it.q, it.answer);

  const choose = (o) => {
    if (picked) return;
    setPicked(o);
    if (o === it.answer) setScore((s) => s + 1);
  };

  return (
    <div data-testid="quiz" className="space-y-3">
      <LevelNote />
      <div className="flex justify-between text-xs text-slate-500">
        <span>
          Câu {(idx % items.length) + 1}/{items.length} · Bài {it.lesson}
        </span>
        <span className="font-bold text-emerald-700">Điểm: {score}</span>
      </div>
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-3">
        <p className="text-xl leading-relaxed" style={{ fontFamily: '"Noto Sans SC",sans-serif' }}>
          {it.q.replace(/_{2,}/, picked ? `【${picked}】` : '（ ？ ）')}
        </p>
        <div className="grid grid-cols-2 gap-2">
          {it.options.map((o) => {
            const state = !picked ? 'bg-slate-50' : o === it.answer ? 'bg-emerald-100 border-emerald-400' : o === picked ? 'bg-red-100 border-red-400' : 'opacity-50';
            return (
              <button
                key={o}
                type="button"
                aria-label={`Chọn ${o}`}
                data-correct={o === it.answer ? 'true' : 'false'}
                onClick={() => choose(o)}
                className={`py-2 rounded-xl border border-slate-200 text-lg ${state}`}
                style={{ fontFamily: '"Noto Sans SC",sans-serif' }}
              >
                {o}
              </button>
            );
          })}
        </div>
        {picked && (
          <div className="space-y-2 border-t border-slate-100 pt-3">
            <p className={`text-sm font-bold ${picked === it.answer ? 'text-emerald-700' : 'text-red-600'}`}>
              {picked === it.answer ? '✓ Đúng!' : `✗ Đáp án: ${it.answer}`} Đọc to cả câu:
            </p>
            <SayIt target={full} size="text-lg" />
            <button type="button" onClick={() => { setIdx((i) => i + 1); setPicked(null); }} className="w-full py-2 rounded-xl bg-red-600 text-white text-sm font-semibold">
              Câu tiếp →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
