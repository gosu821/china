import React from 'react';
import { ClipboardList, Coffee, MessageCircle } from 'lucide-react';
import { go } from '../lib/route';
import { TOPICS } from '../lib/talk';

const remember = (key, value) => localStorage.setItem(`hnn:${key}`, JSON.stringify(value));

/** "How do you want to talk?" — free chat, homework, or a role play. */
export default function TalkPicker() {
  const talk = (topic) => {
    remember('manualTopic', topic);
    remember('topic', topic);
    go('noi/chat');
  };
  const item = 'card flex w-full items-center gap-4 p-4 text-left';
  const badge = 'grid w-14 h-14 shrink-0 place-items-center rounded-2xl bg-speak-100 text-speak-800';
  return (
    <>
      <div className="space-y-3">
        <button type="button" className={item} onClick={() => talk('')}>
          <span className={badge}>
            <MessageCircle />
          </span>
          <span>
            <span className="block font-display text-xl font-bold">Nói tự do</span>
            <span className="block text-sm text-slate-500">Chuyện trong ngày, sở thích, gì cũng được</span>
          </span>
        </button>
        <button type="button" className={item} onClick={() => go('noi/bai-tap')}>
          <span className={badge}>
            <ClipboardList />
          </span>
          <span>
            <span className="block font-display text-xl font-bold">Bài tập về nhà</span>
            <span className="block text-sm text-slate-500">AI giao bài nói theo điều bạn đang học</span>
          </span>
        </button>
      </div>
      <h2 className="mb-3 mt-7 flex items-center gap-2 text-xl font-bold">
        <Coffee className="w-5 h-5 text-speak-800" /> Đóng vai
      </h2>
      <div className="grid grid-cols-2 gap-3">
        {TOPICS.map((t) => (
          <button key={t} type="button" onClick={() => talk(t)} className="card min-h-20 p-4 text-left font-semibold">
            {t}
          </button>
        ))}
      </div>
    </>
  );
}
