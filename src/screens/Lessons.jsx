import React from 'react';
import { ArrowRight } from 'lucide-react';
import { go } from '../lib/route';
import { STUDY } from './study';

export default function Lessons({ dueCount }) {
  return (
    <ul className="space-y-3">
      {STUDY.map(({ id, name, hint, icon: Icon }) => (
        <li key={id}>
          <button type="button" onClick={() => go(`bai/${id}`)} className="card w-full flex items-center gap-4 p-4 text-left">
            <span className="grid w-14 h-14 shrink-0 place-items-center rounded-2xl bg-brand-100 text-brand-700">
              <Icon className="w-7 h-7" />
            </span>
            <span className="flex-1 min-w-0">
              <span className="block font-display text-xl font-bold leading-tight">{name}</span>
              <span className="block text-sm text-slate-500">{id === 'so-chu' && dueCount ? `${dueCount} từ cần ôn` : hint}</span>
            </span>
            <ArrowRight className="w-5 h-5 text-slate-400" />
          </button>
        </li>
      ))}
    </ul>
  );
}
