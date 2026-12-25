import React, { useMemo } from 'react';
import { pinyin } from 'pinyin-pro';

const HAN = /\p{Script=Han}/u;

/** Chinese text with a tone-marked pinyin line above it (for non-tappable sentences). */
export default function PinyinText({ text, className = '', pyClass = 'text-brand-600', textClass = '' }) {
  const py = useMemo(() => (text && HAN.test(text) ? pinyin(text) : ''), [text]);
  if (!text) return null;
  return (
    <span className={`inline-flex flex-col ${className}`}>
      {py && (
        <span data-testid="pinyin-line" className={`text-[0.72em] leading-tight ${pyClass}`}>
          {py}
        </span>
      )}
      <span className={textClass} style={{ fontFamily: '"Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif' }}>
        {text}
      </span>
    </span>
  );
}
