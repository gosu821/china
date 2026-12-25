import React, { useMemo, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { useApp } from '../state';
import { syllableGroups } from '../lib/learn';
import { levelLabel } from '../lib/vocab';
import { speak } from '../lib/speech';
import SayIt from './SayIt';

const TONES = [
  ['mā', '妈', 'Thanh 1: cao, đều'],
  ['má', '麻', 'Thanh 2: đi lên'],
  ['mǎ', '马', 'Thanh 3: xuống rồi lên'],
  ['mà', '骂', 'Thanh 4: đi xuống mạnh']
];

export default function PhonicsPanel() {
  const { words, level, settings } = useApp();
  const groups = useMemo(() => syllableGroups(words, level), [words, level]);
  const [pick, setPick] = useState('');
  const current = groups.flatMap((g) => g.syllables).find((s) => s.syllable === pick);
  const say = (t) => speak(t, { rate: settings.rate });

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-4 gap-2">
        {TONES.map(([py, han, note]) => (
          <button key={py} type="button" onClick={() => say(han)} className="bg-white border border-slate-200 rounded-xl p-2 text-center">
            <span className="block text-xl text-brand-600">{py}</span>
            <span className="block text-[10px] text-slate-500 leading-tight">{note}</span>
          </button>
        ))}
      </div>
      <p className="text-xs text-slate-500">
        {level === 'free' || level > 4 ? 'Mọi âm trong giáo trình HSK 1–4.' : `Các âm trong ${levelLabel(level)}.`} Chạm một âm để nghe và xem từ.
      </p>

      {current && (
        <div data-testid="syllable-detail" className="bg-amber-50 border border-amber-200 rounded-2xl p-3 space-y-2">
          <p className="text-lg font-bold text-brand-700">{current.syllable}</p>
          {current.examples.map((e) => (
            <div key={e.hanzi} className="flex items-center gap-2 bg-white rounded-xl p-2">
              <span className="text-2xl">{e.hanzi}</span>
              <span className="flex-1 text-xs text-slate-600">
                <span className="text-brand-600">{e.pinyin}</span> · {e.meaning}
              </span>
              <button type="button" aria-label={`Nghe ${e.hanzi}`} onClick={() => say(e.hanzi)} className="p-2 text-brand-600">
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          ))}
          <SayIt key={current.syllable} target={current.examples[0].hanzi} size="text-lg" compact showTarget={false} />
        </div>
      )}

      {groups.map((g) => (
        <div key={g.initial} className="flex gap-2">
          <span className="w-7 shrink-0 pt-1.5 text-sm font-bold text-slate-400">{g.initial || '∅'}</span>
          <div className="flex flex-wrap gap-1.5">
            {g.syllables.map((s) => (
              <button
                key={s.syllable}
                type="button"
                onClick={() => {
                  setPick(s.syllable);
                  say(s.examples[0].hanzi);
                }}
                className={`px-2.5 py-1.5 rounded-lg border text-sm ${s.syllable === pick ? 'bg-brand-600 text-white border-brand-600' : 'bg-white border-slate-200'}`}
              >
                {s.syllable}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
