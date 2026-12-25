import React from 'react';
import { ArrowRight, Check, Flame } from 'lucide-react';
import { useApp } from '../state';
import { dueCards } from '../lib/srs';
import { go } from '../lib/route';
import { lastSevenDays, localDate, readDays, readJson, streak } from '../lib/streak';

const WEEKDAY = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

/** What to do today, ticked from what the learner has really done. */
function todayTasks(notebook, today) {
  const chatted = readJson('hnn:chat', []).some((m) => m.role === 'user' && m.at && localDate(m.at) === today);
  const tasks = [
    { id: 'words', name: 'Từ mới hôm nay', hint: 'Lưu ít nhất 1 từ vào sổ', path: 'bai/tu-vung', done: notebook.some((c) => c.addedAt && localDate(c.addedAt) === today) },
    { id: 'talk', name: 'Nói với AI', hint: 'Nói một câu, sai cũng được', path: 'noi', done: chatted, speak: true }
  ];
  if (notebook.length) {
    const due = dueCards(notebook, Date.now()).length;
    tasks.push({ id: 'review', name: 'Ôn sổ chữ', hint: due ? `${due} từ cần ôn` : 'Không còn từ nào chờ ôn', path: 'bai/so-chu', done: !due });
  }
  return tasks;
}

export default function Today() {
  const { notebook } = useApp();
  const today = localDate();
  const days = readDays();
  const n = streak(days, today);
  const tasks = todayTasks(notebook, today);
  const doneCount = tasks.filter((t) => t.done).length;
  const next = tasks.find((t) => !t.done);
  const target = next || tasks.find((t) => t.id === 'talk');

  return (
    <div className="space-y-5">
      <section aria-label="Chuỗi ngày học" className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Flame className={`w-9 h-9 ${n ? 'fill-speak-400 text-speak-700' : 'text-slate-400'}`} />
          <div>
            <p className="font-display text-2xl font-bold leading-none">{n} ngày</p>
            <p className="text-xs text-slate-500">{n ? 'liên tiếp' : 'Học để bắt đầu'}</p>
          </div>
        </div>
        <ol className="flex gap-1.5">
          {lastSevenDays(today).map((d) => {
            const did = days.includes(d);
            const [y, m, day] = d.split('-').map(Number);
            return (
              <li key={d} className={`flex flex-col items-center gap-1 text-xs ${d === today ? 'font-semibold' : 'text-slate-500'}`}>
                <span className={`w-5 h-5 rounded-full border-2 ${did ? 'border-speak-400 bg-speak-400' : d === today ? 'border-speak-400' : 'border-brand-200'}`} />
                <span>{WEEKDAY[new Date(y, m - 1, day).getDay()]}</span>
                <span className="sr-only">{did ? 'có học' : 'chưa học'}</span>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="card p-5">
        <p className="text-sm font-semibold text-brand-700">
          Đã xong {doneCount}/{tasks.length}
        </p>
        <h2 className="text-3xl font-bold leading-tight">Việc hôm nay</h2>
        <div className="mt-3 flex gap-1.5" aria-hidden>
          {tasks.map((t, i) => (
            <span key={t.id} className={`h-2.5 flex-1 rounded-full ${i < doneCount ? 'bg-go-600' : 'bg-brand-100'}`} />
          ))}
        </div>

        <ul className="mt-2 divide-y-2 divide-brand-100">
          {tasks.map((t) => (
            <li key={t.id}>
              <button type="button" onClick={() => go(t.path)} className="w-full min-h-16 flex items-center gap-3 py-2 text-left rounded-xl">
                <span className={`grid w-7 h-7 shrink-0 place-items-center rounded-full border-2 ${t.done ? 'bg-go-600 border-go-600 text-white' : 'border-brand-200'}`}>
                  {t.done && <Check className="w-4 h-4" />}
                </span>
                <span className="flex-1">
                  <span className="block font-semibold">{t.name}</span>
                  <span className="block text-sm text-slate-500">{t.hint}</span>
                </span>
                {t.done && <span className="sr-only">Đã xong</span>}
                <ArrowRight className="w-5 h-5 text-slate-400" />
              </button>
            </li>
          ))}
        </ul>

        {!next && <p className="mt-3 font-semibold text-go-700">Hôm nay xong rồi. Còn sức thì nói thêm.</p>}
        <button type="button" onClick={() => go(target.path)} className={`mt-3 w-full min-h-14 rounded-2xl text-lg font-semibold ${target.speak ? 'clay-speak' : 'clay-brand'}`}>
          {next ? `${doneCount ? 'Học tiếp' : 'Bắt đầu'}: ${next.name.toLowerCase()}` : 'Nói thêm với AI'}
        </button>
      </section>
    </div>
  );
}
