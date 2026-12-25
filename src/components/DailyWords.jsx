import React, { useEffect, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { useApp } from '../state';
import { usePersistentState } from '../lib/usePersistentState';
import { pickDaily, localDay, DAILY_COUNT } from '../lib/learn';
import { buildTopicWordsMessages, normalizeTopicWords } from '../lib/prompt';
import { levelLabel } from '../lib/vocab';
import { speak } from '../lib/speech';
import SayIt from './SayIt';
import PinyinText from './PinyinText';

/** A few new words per day and level. The same ones stay until tomorrow. */
export default function DailyWords() {
  const { words, level, settings, notebook, saveWords, addEntries, askJson, aiReady, openWord } = useApp();
  const [daily, setDaily] = usePersistentState('daily', {});
  const [seen, setSeen] = usePersistentState('dailySeen', []);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);
  const today = localDay();
  const entry = daily[level]?.date === today ? daily[level] : null;
  const list = entry?.words || [];
  const useAi = aiReady && (level === 'free' || level > 4);

  const keep = (fresh) => {
    setDaily((d) => ({ ...d, [level]: { date: today, words: fresh } }));
    setSeen((s) => [...new Set([...s, ...fresh.map((w) => w.word)])]);
    addEntries(fresh);
  };

  useEffect(() => {
    if (entry || !words.length) return;
    const known = [...seen, ...notebook.map((n) => n.hanzi)];
    setError('');
    if (!useAi) {
      const fresh = pickDaily({ words, level, seen: known });
      if (fresh.length) keep(fresh);
      return;
    }
    askJson(buildTopicWordsMessages({ level, topic: 'Từ mới hữu ích trong đời sống hằng ngày', exclude: known, count: DAILY_COUNT }))
      .then(({ json }) => {
        const fresh = normalizeTopicWords(json, known).words.slice(0, DAILY_COUNT);
        if (fresh.length) keep(fresh);
        else setError('AI chưa đưa ra từ mới.');
      })
      .catch((e) => setError(e.message));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [level, today, words.length, retry]);

  const saveAll = () => saveWords(list.map((w) => ({ hanzi: w.word, pinyin: w.pinyin, meaning: w.vi, example: w.example, exampleVi: w.exampleVi, topic: levelLabel(level) })));
  const allSaved = list.every((w) => notebook.some((n) => n.hanzi === w.word));

  if (!list.length)
    return (
      <div className="text-center text-sm text-slate-500 py-8 space-y-2">
        <p>
          {error ||
            (useAi ? 'AI đang chọn từ mới...' : level !== 'free' && level > 4 ? `${levelLabel(level)} cần AI chọn từ. Bấm ⚙ để cài AI.` : 'Bạn đã học hết từ của cấp này.')}
        </p>
        {error && (
          <button type="button" onClick={() => setRetry((n) => n + 1)} className="text-brand-700 underline">
            Thử lại
          </button>
        )}
      </div>
    );

  return (
    <div className="space-y-3">
      <p className="text-xs text-slate-500">
        {list.length} từ mới ngày {today.split('-').reverse().join('/')} · {levelLabel(level)}. Mai có từ khác.
      </p>
      {list.map((w) => (
        <div key={w.word} className="bg-white rounded-2xl p-3 border-2 border-brand-200 space-y-2">
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => openWord(w.word)} className="text-3xl">
              {w.word}
            </button>
            <span className="flex-1 text-sm">
              <span className="block text-brand-600">{w.pinyin}</span>
              <span className="block text-slate-700">{w.vi}</span>
            </span>
            <button type="button" aria-label={`Nghe ${w.word}`} onClick={() => speak(w.word, { rate: settings.rate })} className="p-2 text-brand-600">
              <Volume2 className="w-4 h-4" />
            </button>
          </div>
          {w.example && (
            <div className="text-sm text-slate-700">
              <PinyinText text={w.example} />
              {w.exampleVi && <p className="text-xs text-slate-500">{w.exampleVi}</p>}
            </div>
          )}
          <SayIt target={w.word} size="text-lg" compact showTarget={false} />
        </div>
      ))}
      <button type="button" onClick={saveAll} disabled={allSaved} className="w-full py-2.5 rounded-xl bg-amber-500 disabled:bg-emerald-100 disabled:text-emerald-800 text-white text-sm font-bold">
        {allSaved ? 'Đã lưu vào sổ' : 'Lưu tất cả vào sổ'}
      </button>
    </div>
  );
}
