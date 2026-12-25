import React, { useMemo, useState } from 'react';
import { Volume2, BookmarkPlus, Check } from 'lucide-react';
import { useApp } from '../state';
import { dataLevel } from '../lib/hskText';
import { speak } from '../lib/speech';
import Sentence from '../components/Sentence';
import SayIt from '../components/SayIt';
import LevelNote from '../components/LevelNote';
import PhonicsPanel from '../components/PhonicsPanel';
import DailyWords from '../components/DailyWords';

const VIEWS = [
  ['cards', 'Thẻ từ'],
  ['daily', 'Mới hôm nay'],
  ['pinyin', 'Phiên âm']
];

function Cards() {
  const { words, level, dict, newChars, settings, openWord, saveWord, notebook } = useApp();
  const lv = dataLevel(level);
  const [lesson, setLesson] = useState(0);
  // The position belongs to one level + lesson; another selection starts at card 1.
  const pick = `${lv}:${lesson}`;
  const [pos, setPos] = useState({ pick, i: 0 });
  const idx = pos.pick === pick ? pos.i : 0;
  const setIdx = (next) => setPos((p) => ({ pick, i: next(p.pick === pick ? p.i : 0) }));
  const [showMeaning, setShowMeaning] = useState(true);
  const levelWords = useMemo(() => words.filter((w) => w.level === lv), [words, lv]);
  const lessons = useMemo(() => Array.from(new Set(levelWords.map((w) => w.lesson))).sort((a, b) => a - b), [levelWords]);
  const list = useMemo(() => levelWords.filter((w) => !lesson || w.lesson === lesson), [levelWords, lesson]);

  if (!words.length) return <p className="text-center text-sm text-slate-400 py-10">Đang tải từ vựng...</p>;
  const w = list[idx % Math.max(list.length, 1)];
  if (!w) return null;
  const saved = notebook.some((n) => n.hanzi === w.hanzi);

  return (
    <div className="space-y-3">
      <LevelNote />
      <div className="flex items-center gap-2">
        <label htmlFor="lesson" className="text-xs font-semibold text-slate-600">
          Bài
        </label>
        <select id="lesson" value={lesson} onChange={(e) => setLesson(Number(e.target.value))} className="flex-1 h-9 rounded-xl border border-slate-200 bg-white text-sm px-2">
          <option value={0}>Tất cả bài HSK {lv} ({levelWords.length} từ)</option>
          {lessons.map((l) => (
            <option key={l} value={l}>
              Bài {l}
            </option>
          ))}
        </select>
        <label className="text-[11px] flex items-center gap-1 text-slate-600">
          <input type="checkbox" checked={showMeaning} onChange={(e) => setShowMeaning(e.target.checked)} className="accent-brand-600" /> Nghĩa
        </label>
      </div>

      <div data-testid="flashcard" className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-3">
        <div className="flex justify-between text-[11px] text-slate-400">
          <span>
            HSK {w.level} · Bài {w.lesson}
          </span>
          <span>
            {(idx % list.length) + 1}/{list.length}
          </span>
        </div>
        <div className="text-center space-y-1">
          <Sentence text={w.hanzi} dict={dict} newChars={[]} pinyinMode="none" onTap={openWord} size="text-5xl" />
          <p className="text-brand-600">{w.pinyin}</p>
          {showMeaning && <p className="text-lg text-slate-800">{w.meaning}</p>}
        </div>
        <SayIt target={w.hanzi} size="text-xl" compact showTarget={false} />
        {w.example?.hanzi && (
          <div className="bg-slate-50 rounded-xl p-2.5 space-y-1">
            <div className="flex items-start gap-2">
              <div className="flex-1">
                <Sentence text={w.example.hanzi} dict={dict} newChars={newChars(w.example.hanzi)} pinyinMode={settings.pinyinMode} onTap={openWord} size="text-lg" />
              </div>
              <button type="button" aria-label="Nghe câu ví dụ" onClick={() => speak(w.example.hanzi, { rate: settings.rate })} className="p-1 text-brand-600">
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
            {showMeaning && <p className="text-xs text-slate-500">{w.example.vi}</p>}
          </div>
        )}
        <button
          type="button"
          disabled={saved}
          onClick={() => saveWord({ hanzi: w.hanzi, pinyin: w.pinyin, meaning: w.meaning, example: w.example?.hanzi, exampleVi: w.example?.vi, topic: `HSK ${w.level}` })}
          className={`w-full py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1 ${saved ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-100 text-amber-800'}`}
        >
          {saved ? <Check className="w-4 h-4" /> : <BookmarkPlus className="w-4 h-4" />} {saved ? 'Đã có trong sổ' : 'Lưu vào sổ'}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button type="button" onClick={() => setIdx((i) => (i > 0 ? i - 1 : list.length - 1))} className="py-2.5 rounded-xl bg-slate-100 text-sm font-semibold">
          ← Từ trước
        </button>
        <button type="button" onClick={() => setIdx((i) => i + 1)} className="py-2.5 rounded-xl bg-brand-600 text-white text-sm font-semibold">
          Từ tiếp →
        </button>
      </div>
    </div>
  );
}

export default function VocabTab() {
  const [view, setView] = useState('cards');
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-1 bg-brand-100 p-1 rounded-xl">
        {VIEWS.map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={view === id}
            onClick={() => setView(id)}
            className={`py-1.5 rounded-lg text-xs font-bold ${view === id ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-500'}`}
          >
            {label}
          </button>
        ))}
      </div>
      {view === 'cards' && <Cards />}
      {view === 'daily' && <DailyWords />}
      {view === 'pinyin' && <PhonicsPanel />}
    </div>
  );
}
