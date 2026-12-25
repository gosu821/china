import React, { useState } from 'react';
import { Mic, Volume2 } from 'lucide-react';
import { useApp } from '../state';
import { useMic } from './useMic';
import { compareSpoken } from '../lib/scoring';
import { speak } from '../lib/speech';
import Sentence from './Sentence';
import PinyinText from './PinyinText';

/**
 * Show a Chinese target sentence, let the learner listen and read it aloud,
 * then color each char by pronunciation. onScored(result, spokenText) fires after each try.
 */
export default function SayIt({ target, onScored, size = 'text-2xl', compact = false, hideTarget = false, showTarget = true, grade }) {
  const { dict, newChars, settings, openWord } = useApp();
  const [result, setResult] = useState(null);
  const [heard, setHeard] = useState('');
  const mic = useMic((text) => {
    const r = grade ? grade(text) : compareSpoken(target, text);
    setHeard(text);
    setResult(r);
    onScored?.(r, text);
  });
  const statuses = result?.chars.filter((c) => c.status !== 'punct').map((c) => c.status);

  return (
    <div className="space-y-2">
      {hideTarget ? (
        <p className="text-2xl tracking-widest text-slate-300 select-none">{'？'.repeat(Math.min(Array.from(target).length, 8))}</p>
      ) : (
      showTarget && <Sentence
        text={target}
        dict={dict}
        newChars={newChars(target)}
        pinyinMode={settings.pinyinMode === 'none' ? 'none' : 'all'}
        statuses={statuses}
        onTap={openWord}
        size={size}
      />
      )}
      <div className={`flex gap-2 ${compact ? '' : 'pt-1'}`}>
        {!hideTarget && (
        <button
          type="button"
          onClick={() => speak(target, { rate: settings.rate })}
          className="flex-1 py-2 rounded-xl bg-brand-50 text-brand-700 text-xs font-semibold flex items-center justify-center gap-1"
        >
          <Volume2 className="w-4 h-4" /> Nghe mẫu
        </button>
        )}
        <button
          type="button"
          onClick={() => mic.toggle('zh-CN')}
          className={`flex-1 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1 ${
            mic.listening ? 'bg-red-600 text-white animate-pulse' : 'bg-brand-600 text-white'
          }`}
        >
          <Mic className="w-4 h-4" /> {mic.listening ? 'Đang nghe... (chạm để dừng)' : hideTarget ? 'Nói câu trả lời' : 'Đọc lại để chấm'}
        </button>
      </div>
      {mic.partial && <p className="text-xs text-slate-500">Đang nghe: {mic.partial}</p>}
      {mic.error && <p className="text-xs text-red-600">{mic.error}</p>}
      {result && (
        <div className="flex items-center justify-between text-xs bg-slate-50 rounded-lg px-2 py-1.5 border-2 border-brand-200">
          <span className="flex-1 min-w-0 flex items-end gap-1 text-slate-600">
            Bạn nói: {heard ? <PinyinText text={heard} className="text-base text-slate-900" pyClass="text-brand-600" /> : '(không nghe rõ)'}
          </span>
          <b className={result.score >= 80 ? 'text-emerald-700' : result.score >= 60 ? 'text-amber-600' : 'text-red-600'}>
            {result.score} điểm
          </b>
        </div>
      )}
    </div>
  );
}
