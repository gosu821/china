import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Volume2, Turtle } from 'lucide-react';
import { useApp } from '../state';
import { dataLevel } from '../lib/hskText';
import { speak } from '../lib/speech';
import SayIt from '../components/SayIt';
import LevelNote from '../components/LevelNote';

const shuffle = (arr) => arr.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);

export default function ListenTab() {
  const { words, level, settings } = useApp();
  const lv = dataLevel(level);
  const pool = useMemo(() => words.filter((w) => w.level <= lv && w.example?.hanzi && w.example?.vi), [words, lv]);
  const [q, setQ] = useState(null);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState({ right: 0, total: 0 });

  const next = useCallback(() => {
    if (pool.length < 2) return;
    const item = pool[Math.floor(Math.random() * pool.length)];
    const others = shuffle(pool.filter((w) => w.example.vi !== item.example.vi)).slice(0, 3);
    setQ({ item, options: shuffle([item, ...others]).map((w) => ({ vi: w.example.vi, correct: w === item })) });
    setPicked(null);
  }, [pool]);

  useEffect(() => {
    if (!q) next();
  }, [q, next]);

  if (!q) return <p className="text-center text-sm text-slate-400 py-10">Đang tải bài nghe...</p>;
  const sentence = q.item.example.hanzi;

  const choose = (i) => {
    if (picked != null) return;
    setPicked(i);
    setScore((s) => ({ right: s.right + (q.options[i].correct ? 1 : 0), total: s.total + 1 }));
  };

  return (
    <div data-testid="listen" className="space-y-3">
      <LevelNote />
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-3">
        <div className="flex justify-between text-xs text-slate-500">
          <span>Nghe câu, chọn nghĩa đúng</span>
          <span>
            Đúng {score.right}/{score.total}
          </span>
        </div>
        <div className="flex gap-2 justify-center">
          <button type="button" onClick={() => speak(sentence, { rate: settings.rate })} className="w-16 h-16 rounded-full bg-brand-600 text-white flex items-center justify-center" aria-label="Phát câu">
            <Volume2 className="w-7 h-7" />
          </button>
          <button type="button" onClick={() => speak(sentence, { rate: 0.6 })} className="w-12 h-12 self-end rounded-full bg-brand-50 text-brand-600 flex items-center justify-center" aria-label="Phát chậm">
            <Turtle className="w-5 h-5" />
          </button>
        </div>
        <div className="space-y-1.5">
          {q.options.map((o, i) => {
            const state = picked == null ? '' : o.correct ? 'bg-emerald-50 border-emerald-400' : i === picked ? 'bg-brand-50 border-brand-400' : 'opacity-60';
            return (
              <button
                key={i}
                type="button"
                aria-label={`Đáp án ${i + 1}: ${o.vi}`}
                data-correct={o.correct ? 'true' : 'false'}
                onClick={() => choose(i)}
                className={`w-full text-left text-sm px-3 py-2 rounded-xl border border-slate-200 ${state}`}
              >
                {o.vi}
              </button>
            );
          })}
        </div>
        {picked != null && (
          <div className="space-y-2 border-t border-slate-100 pt-3">
            <p className={`text-sm font-bold ${q.options[picked].correct ? 'text-emerald-700' : 'text-brand-600'}`}>
              {q.options[picked].correct ? '✓ Đúng rồi!' : '✗ Chưa đúng.'} Giờ nói theo câu này:
            </p>
            <SayIt target={sentence} size="text-xl" />
            <button type="button" onClick={next} className="w-full py-2 rounded-xl bg-brand-600 text-white text-sm font-semibold">
              Câu tiếp →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
