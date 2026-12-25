import React, { useMemo } from 'react';
import { pinyin } from 'pinyin-pro';
import { segment } from '../lib/vocab';

const STATUS_CLASS = {
  ok: 'text-emerald-700',
  tone: 'text-amber-600 underline decoration-wavy',
  wrong: 'text-red-600 underline',
  missing: 'text-red-400 line-through'
};

/**
 * Chinese sentence with ruby pinyin. Each word is a button that opens the word card.
 * pinyinMode: 'all' | 'new' | 'none'
 * statuses: optional per-Han-char pronunciation result (ok | tone | wrong | missing)
 */
export default function Sentence({ text, dict, newChars = [], pinyinMode = 'all', statuses, onTap, size = 'text-xl' }) {
  const segs = useMemo(() => segment(text, dict), [text, dict]);
  const newSet = useMemo(() => new Set(newChars), [newChars]);
  const sylls = useMemo(() => {
    const han = Array.from(text || '').filter((c) => /\p{Script=Han}/u.test(c)).join('');
    return pinyin(han, { type: 'array' });
  }, [text]);

  let hanIdx = 0;
  return (
    <span className={`inline leading-[2.4] ${size}`} style={{ fontFamily: '"Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif' }}>
      {segs.map((seg, si) => {
        if (!seg.han) {
          return (
            <span key={si} className="text-slate-500">
              {seg.text}
            </span>
          );
        }
        const chars = Array.from(seg.text);
        const isNew = chars.some((c) => newSet.has(c));
        return (
          <button
            key={si}
            type="button"
            aria-label={seg.text}
            data-new={isNew ? 'true' : 'false'}
            onClick={() => onTap?.(seg)}
            className={`inline-flex rounded-md px-[1px] transition active:scale-95 ${
              isNew ? 'bg-amber-100 ring-1 ring-amber-300' : 'hover:bg-slate-100'
            }`}
          >
            {chars.map((c, ci) => {
              const py = sylls[hanIdx];
              const status = statuses?.[hanIdx];
              hanIdx++;
              const showPy = pinyinMode === 'all' || (pinyinMode === 'new' && newSet.has(c));
              return (
                <ruby key={ci} className="ruby-pos mx-[0.08em]">
                  <span data-status={status || undefined} className={status ? STATUS_CLASS[status] : ''}>
                    {c}
                  </span>
                  <rt className="text-[0.5em] text-brand-600 font-normal select-none">{showPy ? py : ''}</rt>
                </ruby>
              );
            })}
          </button>
        );
      })}
    </span>
  );
}
