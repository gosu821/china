import React, { useState } from 'react';
import { RefreshCw, CheckCircle2, Volume2, WifiOff } from 'lucide-react';
import { useApp } from '../state';
import { gradeTask, progress } from '../lib/homework';
import { speak } from '../lib/speech';
import Sentence from './Sentence';
import SayIt from './SayIt';

const TYPE_LABEL = {
  repeat: '🔁 Đọc to',
  translate: '🇻🇳→🇨🇳 Nói bằng tiếng Trung',
  answer: '💬 Trả lời bằng giọng nói'
};

function Task({ task, index, onScore }) {
  const { dict, newChars, settings, openWord } = useApp();
  const [reveal, setReveal] = useState(false);
  const hidden = task.type !== 'repeat' && !reveal;
  return (
    <div data-testid={`task-${task.type}`} className={`rounded-2xl p-3 border space-y-2 ${task.done ? 'bg-emerald-50/60 border-emerald-200' : 'bg-white border-slate-200'}`}>
      <div className="flex items-center justify-between text-[11px]">
        <span className="font-bold text-slate-700">
          {index + 1}. {TYPE_LABEL[task.type]}
        </span>
        {task.best != null && (
          <span className={`flex items-center gap-1 font-bold ${task.done ? 'text-emerald-700' : 'text-amber-600'}`}>
            {task.done && <CheckCircle2 className="w-3.5 h-3.5" />} {task.best} điểm
          </span>
        )}
      </div>

      {task.type === 'translate' && <p className="text-sm font-semibold text-slate-800">{task.prompt || task.vi}</p>}
      {task.type === 'answer' && (
        <div className="flex items-start gap-2 bg-slate-50 rounded-xl px-2 py-1">
          <div className="flex-1">
            <Sentence text={task.question} dict={dict} newChars={newChars(task.question)} pinyinMode={settings.pinyinMode} onTap={openWord} size="text-lg" />
          </div>
          <button type="button" aria-label="Nghe câu hỏi" onClick={() => speak(task.question, { rate: settings.rate })} className="p-1 text-brand-600">
            <Volume2 className="w-4 h-4" />
          </button>
        </div>
      )}
      {task.type === 'repeat' && task.prompt && <p className="text-[11px] text-slate-500">{task.prompt}</p>}

      <SayIt
        target={task.hanzi}
        hideTarget={hidden}
        size="text-xl"
        compact
        grade={(spoken) => gradeTask(task, spoken)}
        onScored={(r, spoken) => {
          onScore(task.id, r.score, spoken);
          if (task.type !== 'repeat') setReveal(true);
        }}
      />
      {hidden ? (
        <button type="button" onClick={() => setReveal(true)} className="text-[11px] text-slate-500 underline">
          {task.type === 'answer' ? 'Xem đáp án (câu mẫu)' : 'Xem đáp án'}
        </button>
      ) : (
        task.type !== 'translate' && task.vi && <p className="text-[11px] text-slate-500">{task.vi}</p>
      )}
    </div>
  );
}

export default function HomeworkPanel({ hw, assigning, error, online, onAssign, onScore }) {
  const { aiReady, setShowSettings } = useApp();
  const p = progress(hw);
  return (
    <div data-testid="homework" className="space-y-2.5">
      <div className="bg-white rounded-2xl p-3 border-2 border-brand-200 flex items-center gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold text-slate-900 truncate">{hw ? hw.title : 'Bài tập về nhà'}</p>
          <p className="text-[11px] text-slate-500">
            {hw ? `Xong ${p.done}/${p.total} bài · đạt từ 60 điểm là xong` : 'AI giao bài luyện nói theo buổi nói hôm nay và sổ chữ.'}
          </p>
          {hw && (
            <div className="h-1.5 bg-slate-100 rounded-full mt-1 overflow-hidden">
              <div className="h-full bg-emerald-500 transition-all" style={{ width: `${p.total ? (p.done / p.total) * 100 : 0}%` }} />
            </div>
          )}
        </div>
        <button
          type="button"
          onClick={onAssign}
          disabled={assigning || !online}
          className="shrink-0 px-3 py-2 rounded-xl bg-brand-600 disabled:bg-slate-300 text-white text-xs font-bold flex items-center gap-1"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${assigning ? 'animate-spin' : ''}`} /> Giao bài mới
        </button>
      </div>

      {!online && (
        <p className="text-xs bg-slate-100 text-slate-600 rounded-xl px-3 py-2 flex items-center gap-1.5">
          <WifiOff className="w-3.5 h-3.5" /> Đang offline. Có mạng là AI giao bài mới; bài cũ vẫn làm được.
        </p>
      )}
      {!aiReady && (
        <button type="button" onClick={() => setShowSettings(true)} className="w-full text-xs bg-amber-50 text-amber-800 border border-amber-200 rounded-xl px-3 py-2">
          Cần cài AI để được giao bài — bấm để mở ⚙
        </button>
      )}
      {error && <p className="text-xs text-red-600">{error}</p>}
      {assigning && <p className="text-xs text-slate-500">AI đang soạn bài tập cho bạn...</p>}
      {p.allDone && <p className="text-center text-sm text-emerald-700">🎉 Xong bài hôm nay! Mai có bài mới.</p>}

      {hw?.tasks.map((t, i) => (
        <Task key={t.id} task={t} index={i} onScore={onScore} />
      ))}
    </div>
  );
}
