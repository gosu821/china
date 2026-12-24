import React from 'react';
import { useApp } from '../state';
import { dataLevel } from '../lib/hskText';
import { levelLabel } from '../lib/vocab';

export default function LevelNote() {
  const { level } = useApp();
  if (dataLevel(level) === level) return null;
  return (
    <p className="text-[11px] bg-slate-100 text-slate-600 rounded-lg px-2 py-1">
      Giáo trình có sẵn HSK 1–4. Đang ở {levelLabel(level)} nên tab này dùng HSK 4. Luyện cấp cao hơn ở tab Nói với AI.
    </p>
  );
}
