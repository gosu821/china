import React, { useEffect, useRef, useState } from 'react';
import { X, Volume2, BookmarkPlus, Check, PenLine, Play, Sparkles, RefreshCw } from 'lucide-react';
import { pinyin } from 'pinyin-pro';
import { useApp } from '../state';
import { speak } from '../lib/speech';
import SayIt from './SayIt';
import PinyinText from './PinyinText';

const HAN = /\p{Script=Han}/u;

function StrokeBox({ char, mode }) {
  const ref = useRef(null);
  const writerRef = useRef(null);
  useEffect(() => {
    if (import.meta.env.MODE === 'test' || !ref.current) return;
    let cancelled = false;
    ref.current.innerHTML = '';
    import('hanzi-writer').then(({ default: HanziWriter }) => {
      if (cancelled || !ref.current) return;
      const w = HanziWriter.create(ref.current, char, {
        width: 180,
        height: 180,
        padding: 8,
        strokeColor: '#b91c1c',
        radicalColor: '#0f172a',
        outlineColor: '#e2e8f0',
        drawingColor: '#0f172a',
        showOutline: true,
        delayBetweenStrokes: 220,
        onLoadCharDataError: () => ref.current && (ref.current.textContent = 'Không tải được nét chữ (cần mạng lần đầu)')
      });
      writerRef.current = w;
      if (mode === 'quiz') w.quiz({ showHintAfterMisses: 2 });
      else w.animateCharacter();
    });
    return () => {
      cancelled = true;
    };
  }, [char, mode]);
  return (
    <div className="flex flex-col items-center gap-1">
      <div
        ref={ref}
        className="w-[180px] h-[180px] bg-[linear-gradient(#f1f5f9_1px,transparent_1px),linear-gradient(90deg,#f1f5f9_1px,transparent_1px)] bg-[size:90px_90px] border border-slate-200 rounded-xl flex items-center justify-center text-xs text-slate-400"
      />
      {mode !== 'quiz' && (
        <button type="button" onClick={() => writerRef.current?.animateCharacter()} className="text-[11px] text-brand-700 flex items-center gap-1">
          <Play className="w-3 h-3" /> Xem lại nét
        </button>
      )}
    </div>
  );
}

export default function WordCard() {
  const { openedWord, openWord, notebook, saveWord, settings, askJson, addEntries, aiReady, level } = useApp();
  const [activeChar, setActiveChar] = useState(0);
  const [mode, setMode] = useState('animate');
  const [aiInfo, setAiInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');

  const text = openedWord?.text || openedWord?.hanzi || '';
  useEffect(() => {
    setActiveChar(0);
    setMode('animate');
    setAiInfo(null);
    setErr('');
  }, [text]);

  if (!openedWord) return null;
  const entry = openedWord.entry || (openedWord.meaning ? openedWord : null);
  const chars = Array.from(text).filter((c) => HAN.test(c));
  const py = entry?.pinyin || aiInfo?.pinyin || pinyin(text);
  const meaning = entry?.meaning || aiInfo?.vi || '';
  const example = aiInfo?.example || entry?.example?.hanzi || (typeof entry?.example === 'string' ? entry.example : '');
  const exampleVi = aiInfo?.exampleVi || entry?.example?.vi || '';
  const saved = notebook.some((n) => n.hanzi === text);

  const askAi = async () => {
    setLoading(true);
    setErr('');
    try {
      const { json } = await askJson([
        {
          role: 'system',
          content:
            'Bạn là từ điển Trung-Việt. Giải thích từ người học hỏi. Chỉ trả về JSON: {"pinyin":"<pinyin có dấu>","vi":"<nghĩa ngắn>","example":"<câu ví dụ ngắn, đơn giản>","exampleVi":"<nghĩa câu>","tip":"<mẹo nhớ chữ theo bộ thủ, 1 câu>"}'
        },
        { role: 'user', content: `Từ: ${text}. Trình độ người học: ${level === 'free' ? 'tự do' : `HSK ${level}`}.` }
      ]);
      if (!json) throw new Error('AI trả lời sai định dạng');
      setAiInfo(json);
      addEntries([{ word: text, pinyin: json.pinyin, vi: json.vi }]);
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-40 bg-slate-900/50 flex items-end sm:items-center justify-center" onClick={() => openWord(null)}>
      <div
        data-testid="word-card"
        role="dialog"
        aria-label={`Thẻ chữ ${text}`}
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl p-4 space-y-3 max-h-[92dvh] overflow-y-auto"
      >
        <div className="flex items-start justify-between">
          <div>
            <div className="text-4xl font-semibold text-slate-900" style={{ fontFamily: '"Noto Sans SC",sans-serif' }}>
              {text}
            </div>
            <div className="text-brand-600 text-sm">{py}</div>
          </div>
          <div className="flex gap-1">
            <button type="button" aria-label="Nghe" onClick={() => speak(text, { rate: settings.rate })} className="p-2 rounded-xl bg-brand-50 text-brand-600">
              <Volume2 className="w-5 h-5" />
            </button>
            <button type="button" aria-label="Đóng" onClick={() => openWord(null)} className="p-2 rounded-xl bg-slate-100 text-slate-600">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {meaning ? (
          <p className="text-base text-slate-800">{meaning}</p>
        ) : (
          <div className="text-sm text-slate-500 flex items-center gap-2">
            Chưa có nghĩa trong từ điển.
            {aiReady && (
              <button type="button" onClick={askAi} disabled={loading} className="text-amber-700 font-semibold flex items-center gap-1">
                {loading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />} Hỏi AI
              </button>
            )}
          </div>
        )}
        {aiInfo?.tip && <p className="text-xs bg-amber-50 border border-amber-200 rounded-lg px-2 py-1 text-amber-900">Mẹo: {aiInfo.tip}</p>}
        {err && <p className="text-xs text-brand-600">{err}</p>}
        {example && (
          <div className="bg-slate-50 rounded-xl p-2 text-sm">
            <PinyinText text={example} />
            {exampleVi && <p className="text-xs text-slate-500">{exampleVi}</p>}
          </div>
        )}

        {chars.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex gap-1">
                {chars.map((c, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveChar(i)}
                    className={`w-9 h-9 rounded-lg text-lg ${i === activeChar ? 'bg-brand-600 text-white' : 'bg-slate-100'}`}
                  >
                    {c}
                  </button>
                ))}
              </div>
              <div className="flex gap-1 text-xs">
                <button type="button" onClick={() => setMode('animate')} className={`px-2 py-1 rounded-lg ${mode === 'animate' ? 'bg-brand-800 text-white' : 'bg-slate-100'}`}>
                  Xem nét
                </button>
                <button type="button" onClick={() => setMode('quiz')} className={`px-2 py-1 rounded-lg flex items-center gap-1 ${mode === 'quiz' ? 'bg-brand-800 text-white' : 'bg-slate-100'}`}>
                  <PenLine className="w-3 h-3" /> Tập viết
                </button>
              </div>
            </div>
            <StrokeBox char={chars[activeChar] || chars[0]} mode={mode} />
            {mode === 'quiz' && <p className="text-[11px] text-center text-slate-500">Dùng ngón tay viết từng nét theo thứ tự. Sai 2 lần sẽ có gợi ý.</p>}
          </div>
        )}

        <div className="border-t border-slate-100 pt-3">
          <p className="text-xs font-semibold text-slate-600 mb-1">Nói thử từ này</p>
          <SayIt target={text} size="text-xl" compact />
        </div>

        <button
          type="button"
          disabled={saved}
          onClick={() => saveWord({ hanzi: text, pinyin: py, meaning, example, exampleVi })}
          className={`w-full py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 ${
            saved ? 'bg-emerald-50 text-emerald-700' : 'bg-brand-600 text-white'
          }`}
        >
          {saved ? <Check className="w-4 h-4" /> : <BookmarkPlus className="w-4 h-4" />} {saved ? 'Đã lưu trong sổ' : 'Lưu vào sổ'}
        </button>
      </div>
    </div>
  );
}
