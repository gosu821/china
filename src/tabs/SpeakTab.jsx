import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Send, Volume2, VolumeX, RefreshCw, Languages, BookmarkPlus, Check, X, Trash2, Tag, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { useApp, NO_AI_ERROR } from '../state';
import { usePersistentState } from '../lib/usePersistentState';
import { useMic } from '../components/useMic';
import { buildChatMessages, buildTeachMessages, buildTopicWordsMessages, normalizeChatReply, normalizeTeachReply, normalizeTopicWords } from '../lib/prompt';
import { speak } from '../lib/speech';
import { go } from '../lib/route';
import { TOPICS } from '../lib/talk';
import { Face, MicButton, Wave } from '../components/ui';
import Sentence from '../components/Sentence';
import SayIt from '../components/SayIt';
import PinyinText from '../components/PinyinText';
import HomeworkPanel from '../components/HomeworkPanel';
import { offlineReply, offlineTeach } from '../lib/offlineChat';
import { buildMemoryMessages, normalizeMemory, shouldUpdateMemory } from '../lib/memory';
import { buildHomeworkMessages, normalizeHomework, recordAttempt, progress, shouldAutoAssign } from '../lib/homework';

function useOnline() {
  const [online, setOnline] = useState(() => (typeof navigator === 'undefined' ? true : navigator.onLine !== false));
  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
    };
  }, []);
  return online;
}

const isToday = (ms) => ms && new Date(ms).toDateString() === new Date().toDateString();
const HOMEWORK_AFTER_TURNS = 4;

const GREETING = {
  role: 'ai',
  hanzi: '你好！我是小语。你今天怎么样？',
  vi: 'Xin chào! Mình là Tiểu Ngữ. Hôm nay bạn thế nào?',
  suggestions: [
    { hanzi: '我很好，谢谢！', vi: 'Mình khỏe, cảm ơn!' },
    { hanzi: '我有点儿累。', vi: 'Mình hơi mệt.' }
  ]
};

function TopicPack({ topic, pack, loading, error, onReload }) {
  const { dict, newChars, settings, openWord, saveWords, notebook } = useApp();
  const [open, setOpen] = useState(false);
  const savedSet = new Set(notebook.map((n) => n.hanzi));
  const words = pack || [];
  const toEntry = (w) => ({ hanzi: w.word, pinyin: w.pinyin, meaning: w.vi, example: w.example, exampleVi: w.exampleVi, topic });
  return (
    <div data-testid="topic-pack" className="bg-amber-50/70 border border-amber-200 rounded-2xl p-3 space-y-2">
      <div className="flex items-center justify-between">
        <button type="button" onClick={() => setOpen((o) => !o)} className="text-xs font-bold text-amber-900 flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5" /> Từ mới chủ đề: {topic} {words.length ? `(${words.length})` : ''}
          {open ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
        <div className="flex gap-1">
          <button type="button" onClick={onReload} aria-label="Thêm từ khác" className="p-1 rounded-lg bg-card text-amber-700">
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          </button>
          {words.length > 0 && (
            <button type="button" onClick={() => saveWords(words.map(toEntry))} className="text-[11px] px-2 py-1 rounded-lg bg-amber-600 text-white font-semibold">
              Lưu tất cả
            </button>
          )}
        </div>
      </div>
      {error && <p className="text-xs text-red-600">{error}</p>}
      {loading && !words.length && <p className="text-xs text-amber-800">AI đang soạn bộ từ...</p>}
      {!open && words.length > 0 && (
        <div className="flex gap-1.5 overflow-x-auto pb-0.5 -mx-1 px-1">
          {words.map((w) => (
            <button
              key={w.word}
              type="button"
              onClick={() => openWord({ text: w.word, entry: { hanzi: w.word, pinyin: w.pinyin, meaning: w.vi, example: w.example ? { hanzi: w.example, vi: w.exampleVi } : undefined } })}
              className={`shrink-0 bg-card rounded-lg px-2 py-0.5 text-left border ${savedSet.has(w.word) ? 'border-emerald-300' : 'border-amber-200'}`}
            >
              <span className="text-[10px] text-brand-600 block leading-tight">{w.pinyin}</span>
              <span className="text-sm" style={{ fontFamily: '"Noto Sans SC",sans-serif' }}>{w.word}</span>{' '}
              <span className="text-[10px] text-slate-500">{w.vi}</span>
            </button>
          ))}
        </div>
      )}
      {open && words.length > 0 && (
        <div className="grid grid-cols-1 gap-1.5 max-h-60 overflow-y-auto pr-1">
          {words.map((w) => (
            <div key={w.word} className="bg-card rounded-xl px-2.5 py-1.5 flex items-start gap-2">
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-2">
                  <Sentence text={w.word} dict={dict} newChars={newChars(w.word)} pinyinMode="all" onTap={openWord} size="text-lg" />
                  <span className="text-xs text-slate-600">{w.vi}</span>
                </div>
                {w.example && (
                  <p className="text-[11px] text-slate-500">
                    <PinyinText text={w.example} /> {settings.showVi && w.exampleVi ? `— ${w.exampleVi}` : ''}
                  </p>
                )}
              </div>
              <button type="button" aria-label={`Nghe ${w.word}`} onClick={() => speak(w.example || w.word, { rate: settings.rate })} className="p-1 text-brand-600">
                <Volume2 className="w-4 h-4" />
              </button>
              <button type="button" aria-label={`Lưu ${w.word}`} onClick={() => saveWords([toEntry(w)])} className="p-1 text-amber-700">
                {savedSet.has(w.word) ? <Check className="w-4 h-4 text-emerald-600" /> : <BookmarkPlus className="w-4 h-4" />}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function TeachCard({ teach, onSend, onClose }) {
  const { settings, openWord } = useApp();
  if (teach.loading) {
    return (
      <div data-testid="teach-card" className="bg-sky-50 border border-sky-200 rounded-2xl p-3 text-xs text-sky-800 flex items-center gap-2">
        <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Đang dạy bạn nói: “{teach.viText}”
      </div>
    );
  }
  const t = teach.data;
  return (
    <div data-testid="teach-card" className="bg-sky-50 border border-sky-200 rounded-2xl p-3 space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold text-sky-900">Việt → Trung. Bạn muốn nói: “{teach.viText}”</span>
        <button type="button" aria-label="Bỏ" onClick={onClose} className="p-1 text-slate-500">
          <X className="w-4 h-4" />
        </button>
      </div>
      <SayIt target={t.hanzi} />
      <p className="text-xs text-slate-600">{t.vi}</p>
      {t.words.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {t.words.map((w) => (
            <button
              key={w.word}
              type="button"
              onClick={() => openWord({ text: w.word, entry: { hanzi: w.word, pinyin: w.pinyin, meaning: w.vi } })}
              className="text-[11px] bg-card border border-sky-200 rounded-lg px-2 py-0.5"
            >
              <b style={{ fontFamily: '"Noto Sans SC",sans-serif' }}>{w.word}</b> {w.pinyin} · {w.vi}
            </button>
          ))}
        </div>
      )}
      {t.note && <p className="text-[11px] bg-card rounded-lg px-2 py-1 text-slate-700">Mẹo: {t.note}</p>}
      <p className="text-[11px] text-sky-800">Đọc lại để kiểm tra, thấy ổn thì bấm gửi.</p>
      <button type="button" onClick={() => onSend(t.hanzi)} className="w-full py-2 rounded-xl bg-sky-600 text-white text-xs font-bold">
        Gửi câu này
      </button>
      {settings.showVi === false && null}
    </div>
  );
}

function Message({ m, isLast, onSuggestion }) {
  const { dict, newChars, settings, openWord } = useApp();
  const [showVi, setShowVi] = useState(false);
  if (m.role === 'error') {
    return <div className="text-xs bg-brand-50 text-brand-700 border border-brand-200 rounded-xl px-3 py-2 mr-6">⚠ {m.text}</div>;
  }
  if (m.role === 'user') {
    const meaning = m.fromVi || m.vi;
    return (
      <div data-testid="user-msg" className="ml-8 bg-speak-100 border-2 border-speak-400 rounded-3xl rounded-br-md px-4 py-2.5">
        <Sentence text={m.hanzi} dict={dict} newChars={newChars(m.hanzi)} pinyinMode={settings.pinyinMode} onTap={openWord} size="text-lg" />
        {meaning &&
          (settings.showVi || showVi ? (
            <p className="text-xs text-slate-600">{m.fromVi ? `Việt: ${meaning}` : meaning}</p>
          ) : (
            <button type="button" onClick={() => setShowVi(true)} className="text-[11px] text-slate-400 underline">
              Xem nghĩa
            </button>
          ))}
      </div>
    );
  }
  return (
    <div className="mr-5 space-y-1.5">
      {m.canned && <p className="text-[11px] text-slate-500">AI miễn phí đang bận, đây là câu mẫu.</p>}
      {m.correction && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 space-y-1">
          <p className="text-[11px] font-bold text-amber-900">Câu của bạn nói tự nhiên hơn là:</p>
          <SayIt target={m.correction.hanzi} size="text-lg" compact />
          {m.correction.note && <p className="text-[11px] text-amber-900">{m.correction.note}</p>}
        </div>
      )}
      <div className="bg-card border-2 border-brand-200 rounded-3xl rounded-bl-md px-4 py-2.5">
        <div className="flex items-start gap-2">
          <div className="flex-1 min-w-0">
            <Sentence text={m.hanzi} dict={dict} newChars={newChars(m.hanzi)} pinyinMode={settings.pinyinMode} onTap={openWord} />
          </div>
          <button type="button" aria-label="Nghe câu" onClick={() => speak(m.hanzi, { rate: settings.rate })} className="p-1.5 rounded-lg bg-brand-50 text-brand-600 shrink-0">
            <Volume2 className="w-4 h-4" />
          </button>
        </div>
        {m.vi &&
          (settings.showVi || showVi ? (
            <p className="text-xs text-slate-500">{m.vi}</p>
          ) : (
            <button type="button" onClick={() => setShowVi(true)} className="text-[11px] text-slate-400 underline">
              Xem nghĩa
            </button>
          ))}
      </div>
      {isLast && m.suggestions?.length > 0 && (
        <div className="space-y-1">
          <p className="text-[11px] text-slate-400">Gợi ý trả lời (chạm để nói thử):</p>
          {m.suggestions.map((s, i) => (
            <button key={i} type="button" onClick={() => onSuggestion(s)} className="w-full text-left bg-slate-50 border-2 border-brand-200 rounded-xl px-3 py-1.5">
              <PinyinText text={s.hanzi} className="text-sm" />
              <span className="block text-[11px] text-slate-500">{s.vi}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function SpeakTab({ homework = false }) {
  const app = useApp();
  const { settings, level, savedWords, knownSample, askJson, addEntries, topicPacks, setTopicPacks, setShowSettings, aiReady, freeAi, askFreeJson, aiMemory, setAiMemory, memoryAt, setMemoryAt, newAiSession } = app;
  const [messages, setMessages] = usePersistentState('chat', [GREETING]);
  const [mode, setMode] = useState('zh'); // zh | vi
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [teach, setTeach] = useState(null);
  const [practice, setPractice] = useState(null); // suggestion being practiced
  const [topic, setTopic] = usePersistentState('topic', '');
  const [manualTopic, setManualTopic] = usePersistentState('manualTopic', '');
  const [packState, setPackState] = useState({ loading: false, error: '' });
  const [showTopics, setShowTopics] = useState(false);
  const [view, setView] = useState(homework ? 'homework' : 'chat'); // chat | homework
  const endRef = useRef(null);
  const msgsRef = useRef(messages);
  msgsRef.current = messages;
  const online = useOnline();
  const [hw, setHw] = usePersistentState('homework', null);
  const [hwState, setHwState] = useState({ assigning: false, error: '' });
  const hwBusy = useRef(false);

  const assignHomework = useCallback(async () => {
    if (hwBusy.current) return;
    hwBusy.current = true;
    setHwState({ assigning: true, error: '' });
    try {
      const { json } = await askJson(
        buildHomeworkMessages({ level, history: msgsRef.current, savedWords, topic: manualTopic || topic, count: 6 })
      );
      const next = normalizeHomework(json, Date.now());
      if (!next) throw new Error('AI soạn bài chưa đúng định dạng, bấm “Giao bài mới” để thử lại.');
      setHw(next);
      setHwState({ assigning: false, error: '' });
    } catch (e) {
      setHwState({ assigning: false, error: e.message });
    } finally {
      hwBusy.current = false;
    }
  }, [askJson, level, savedWords, manualTopic, topic, setHw]);

  const canAutoAssign = settings.autoHomework && aiReady && shouldAutoAssign({ homework: hw, online, now: Date.now() });

  useEffect(() => {
    if (view === 'homework' && canAutoAssign) assignHomework();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view]);

  // A role play picked on the list screen: open its new words here.
  useEffect(() => {
    if (!homework && manualTopic && aiReady && settings.autoTopicPack) loadPack(manualTopic);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    // Keep the start of the talk in view until there is something to scroll to.
    if (messages.length < 2 && !teach && !practice) return;
    endRef.current?.scrollIntoView?.({ behavior: 'smooth', block: 'end' });
  }, [messages, teach, loading, practice]);

  const pushError = (e) => {
    const text = e.message === NO_AI_ERROR ? NO_AI_ERROR : e.message.includes('Failed to fetch') ? 'Không kết nối được AI (kiểm tra mạng / Base URL).' : e.message;
    setMessages((prev) => [...prev, { role: 'error', text }]);
    if (e.message === NO_AI_ERROR) setShowSettings(true);
  };

  const loadPack = useCallback(
    async (t, { more = false } = {}) => {
      if (!t) return;
      if (!more && topicPacks[t]?.length) return;
      setPackState({ loading: true, error: '' });
      try {
        const exclude = [...savedWords, ...(topicPacks[t] || []).map((w) => w.word)];
        const { json } = await askJson(buildTopicWordsMessages({ level, topic: t, exclude, count: 12, history: msgsRef.current.filter((m) => m.hanzi) }));
        const pack = normalizeTopicWords(json, exclude);
        addEntries(pack.words);
        setTopicPacks((prev) => ({ ...prev, [t]: [...(more ? prev[t] || [] : []), ...pack.words] }));
        setPackState({ loading: false, error: '' });
      } catch (e) {
        setPackState({ loading: false, error: e.message });
      }
    },
    [askJson, level, savedWords, topicPacks, setTopicPacks, addEntries]
  );

  const sendChinese = async (text, extra = {}) => {
    const msg = text.trim();
    if (!msg || loading) return;
    const userMsg = { role: 'user', hanzi: msg, at: Date.now(), ...extra };
    const history = [...msgsRef.current.filter((m) => m.role !== 'error'), userMsg];
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setPractice(null);
    setLoading(true);
    try {
      let r;
      let canned = false;
      if (aiReady) {
        const { json, raw } = await askJson(
          buildChatMessages({ level, history, savedWords, knownSample, topic: manualTopic, memory: aiMemory })
        );
        r = normalizeChatReply(json, raw);
      } else if (freeAi) {
        try {
          // The learner profile stays on this device: the free service is a third party.
          const { json, raw } = await askFreeJson(buildChatMessages({ level, history: history.slice(-8), savedWords: [], knownSample, topic: manualTopic, memory: '' }));
          r = normalizeChatReply(json, raw);
          if (!r.reply.hanzi) throw new Error('empty');
        } catch {
          r = offlineReply(history);
          canned = true;
        }
      } else r = offlineReply(history);
      addEntries(r.newWords);
      setMessages((prev) => {
        const next = [...prev];
        const i = next.map((m) => m.role).lastIndexOf('user');
        if (i >= 0 && next[i].hanzi === msg && !next[i].vi && r.userVi) next[i] = { ...next[i], vi: r.userVi };
        return next;
      });
      setMessages((prev) => [...prev, { role: 'ai', hanzi: r.reply.hanzi, vi: r.reply.vi, correction: r.correction, suggestions: r.suggestions, newWords: r.newWords, canned }]);
      if (settings.autoSpeak) speak(r.reply.hanzi, { rate: settings.rate });
      const userCount = history.filter((m) => m.role === 'user').length;
      if (aiReady && shouldUpdateMemory(userCount, memoryAt)) {
        setMemoryAt(userCount);
        const full = [...history, { role: 'ai', hanzi: r.reply.hanzi }];
        askJson(buildMemoryMessages({ oldMemory: aiMemory, history: full }))
          .then(({ json }) => setAiMemory((old) => normalizeMemory(json, old)))
          .catch(() => {});
      }
      const todayTurns = history.filter((m) => m.role === 'user' && isToday(m.at)).length;
      if (todayTurns >= HOMEWORK_AFTER_TURNS && canAutoAssign) assignHomework();
      const t = manualTopic || r.topic;
      if (t && t !== topic) {
        setTopic(t);
        if (aiReady && settings.autoTopicPack) loadPack(t);
      }
    } catch (e) {
      pushError(e);
    } finally {
      setLoading(false);
    }
  };

  const askTeach = async (viText) => {
    const v = viText.trim();
    if (!v) return;
    setInput('');
    const missing = () => {
      setTeach(null);
      setInput(v);
      setMessages((prev) => [...prev, { role: 'error', text: freeAi ? 'AI miễn phí đang bận (khoảng 45 giây mới được 1 câu). Đợi chút rồi bấm gửi lại.' : 'Câu này chưa có trong mẫu sẵn. Thử câu ngắn hơn, hoặc cài AI trong mục Cài đặt để dịch mọi câu.' }]);
    };
    if (!aiReady) {
      const data = offlineTeach(v);
      if (data) return setTeach({ loading: false, viText: v, data });
      if (!freeAi) return missing();
    }
    setTeach({ loading: true, viText: v });
    try {
      const { json } = await (aiReady ? askJson : askFreeJson)(buildTeachMessages({ level, viText: v, history: msgsRef.current.filter((m) => m.hanzi) }));
      const data = normalizeTeachReply(json);
      if (!data) throw new Error('AI chưa dịch được câu này, thử nói cách khác.');
      addEntries(data.words);
      setTeach({ loading: false, viText: v, data });
    } catch (e) {
      if (!aiReady) return missing();
      setTeach(null);
      pushError(e);
    }
  };

  const submit = (e) => {
    e?.preventDefault();
    if (mode === 'vi') askTeach(input);
    else sendChinese(input);
  };

  // Never send straight from the mic: the learner checks the sentence first.
  const mic = useMic((text) => {
    if (text) setInput(text);
  });

  const reset = () => {
    setMessages([GREETING]);
    setMemoryAt(0);
    setTeach(null);
    setTopic('');
    newAiSession();
  };

  const pickTopic = (t) => {
    setManualTopic(t);
    setShowTopics(false);
    if (t) {
      setTopic(t);
      if (aiReady && settings.autoTopicPack) loadPack(t);
    }
  };

  const lastAiIdx = messages.map((m) => m.role).lastIndexOf('ai');

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-1">
        {[
          ['chat', 'Nói chuyện'],
          ['homework', `Bài tập về nhà${hw ? ` (${progress(hw).done}/${progress(hw).total})` : ''}`]
        ].map(([id, label]) => (
          <button key={id} type="button" onClick={() => setView(id)} className={`pill ${view === id ? 'pill-on' : ''}`}>
            {label}
          </button>
        ))}
      </div>

      {view === 'homework' ? (
        <HomeworkPanel
          hw={hw}
          online={online}
          assigning={hwState.assigning}
          error={hwState.error}
          onAssign={assignHomework}
          onScore={(id, score, spoken) => setHw((h) => (h ? recordAttempt(h, id, score, spoken) : h))}
        />
      ) : (
        <>
          <div className="flex items-center gap-2 text-xs">
            <button type="button" onClick={() => setShowTopics((s) => !s)} className="min-h-11 flex items-center gap-1 px-4 rounded-full bg-card border-2 border-brand-200 font-semibold text-slate-700">
              <Tag className="w-3.5 h-3.5" /> {manualTopic || topic || 'Chủ đề: tự do'}
            </button>
            <button
              type="button"
              aria-label="AI đọc to câu trả lời"
              aria-pressed={settings.autoSpeak}
              onClick={() => app.setSettings((p) => ({ ...p, autoSpeak: !settings.autoSpeak }))}
              className={`ml-auto grid w-11 h-11 place-items-center rounded-2xl ${settings.autoSpeak ? 'bg-brand-100 text-brand-700' : 'text-slate-500'}`}
            >
              {settings.autoSpeak ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            </button>
            <button type="button" onClick={reset} className="min-h-11 flex items-center gap-1 px-3 text-slate-500 font-semibold" aria-label="Cuộc trò chuyện mới">
              <Trash2 className="w-4 h-4" /> Mới
            </button>
          </div>
          {showTopics && (
            <div className="flex flex-wrap gap-1">
              <button type="button" onClick={() => pickTopic('')} className="text-[11px] px-2 py-1 rounded-lg bg-brand-600 text-white">
                Tự do (AI tự đoán)
              </button>
              {TOPICS.map((t) => (
                <button key={t} type="button" onClick={() => pickTopic(t)} className={`text-[11px] px-2 py-1 rounded-lg border ${manualTopic === t ? 'clay-brand' : 'bg-card'}`}>
                  {t}
                </button>
              ))}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  pickTopic(e.target.elements.t.value.trim());
                }}
              >
                <input name="t" placeholder="Chủ đề khác..." className="text-[11px] px-2 py-1 rounded-lg border w-28" />
              </form>
            </div>
          )}

          {topic && (packState.loading || packState.error || topicPacks[topic]) && (
            <TopicPack topic={topic} pack={topicPacks[topic]} loading={packState.loading} error={packState.error} onReload={() => loadPack(topic, { more: true })} />
          )}
          {aiReady && topic && !settings.autoTopicPack && !topicPacks[topic] && !packState.loading && (
            <button type="button" onClick={() => loadPack(topic)} className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-xl py-1.5">
              Mở từ mới chủ đề “{topic}”
            </button>
          )}

          {!aiReady && (
            <p className="text-xs bg-speak-100 text-speak-800 rounded-xl px-3 py-2">
              {freeAi
                ? 'AI miễn phí (Pollinations): câu bạn nói được gửi tới dịch vụ này. Khoảng 45 giây 1 câu, nhanh hơn thì dùng câu mẫu.'
                : 'Chế độ không cần API: trả lời theo mẫu sẵn, chưa sửa lỗi.'}{' '}
              <button type="button" onClick={() => go('cai-dat')} className="font-semibold underline">
                {freeAi ? 'Dùng AI riêng' : 'Cài AI'}
              </button>
            </p>
          )}

          <div data-testid="chat" className="space-y-3">
            {messages.map((m, i) => (
              <Message
                key={i}
                m={m}
                isLast={i === lastAiIdx}
                onSuggestion={(s) => {
                  setPractice(s);
                  speak(s.hanzi, { rate: settings.rate });
                }}
              />
            ))}
            {loading && (
              <div className="inline-flex items-center gap-2 text-xs bg-card border-2 border-brand-200 text-slate-600 rounded-3xl rounded-bl-md px-4 py-3">
                {[0, 1, 2].map((d) => (
                  <span key={d} aria-hidden className="dot w-2.5 h-2.5 rounded-full bg-brand-600" style={{ animationDelay: `${d * 0.13}s` }} />
                ))}
                <span>小语 đang trả lời...</span>
              </div>
            )}
          {practice && (
              <div className="bg-card border-2 border-brand-200 rounded-2xl p-3 space-y-1">
                <div className="flex justify-between text-[11px] text-slate-500">
                  <span>Nói thử câu gợi ý — {practice.vi}</span>
                  <button type="button" onClick={() => setPractice(null)} aria-label="Đóng gợi ý">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <SayIt target={practice.hanzi} />
                <button type="button" onClick={() => sendChinese(practice.hanzi)} className="w-full py-1.5 rounded-xl bg-slate-100 text-xs font-semibold">
                  Gửi câu này
                </button>
              </div>
            )}

            {teach && <TeachCard teach={teach} onClose={() => setTeach(null)} onSend={(h) => { const v = teach.viText; setTeach(null); sendChinese(h, { fromVi: v }); }} />}
            <div ref={endRef} className="scroll-mb-96" />
          </div>

          <div data-testid="talk-dock" className="card sticky z-20 p-3 space-y-3" style={{ bottom: 'calc(env(safe-area-inset-bottom) + 76px)' }}>
            <div className="flex gap-1 justify-center">
              <button type="button" onClick={() => setMode('zh')} className={`pill ${mode === 'zh' ? 'pill-on' : ''}`}>
                Nói Trung
              </button>
              <button type="button" onClick={() => setMode('vi')} className={`pill flex items-center gap-1 ${mode === 'vi' ? 'pill-on' : ''}`}>
                <Languages className="w-4 h-4" /> Nói Việt (chưa biết nói)
              </button>
            </div>
            {!mic.listening && input.trim() && (
              <div data-testid="heard" className="bg-card border border-brand-200 rounded-2xl px-3 py-2 flex items-start gap-2 shadow-sm">
                <div className="flex-1 min-w-0 max-h-32 overflow-y-auto">
                  <p className="text-[11px] text-slate-500">Kiểm tra câu rồi bấm gửi. Sai thì sửa trong ô hoặc nói lại.</p>
                  {mode === 'zh' ? (
                    <Sentence text={input} dict={app.dict} newChars={[]} pinyinMode="all" onTap={app.openWord} size="text-xl" />
                  ) : (
                    <p className="text-base text-slate-800">{input}</p>
                  )}
                </div>
                {mode === 'zh' && (
                  <button type="button" aria-label="Nghe câu của tôi" onClick={() => speak(input, { rate: settings.rate })} className="w-11 h-11 shrink-0 flex items-center justify-center rounded-xl text-brand-600">
                    <Volume2 className="w-5 h-5" />
                  </button>
                )}
                <button type="button" aria-label="Bỏ câu này" onClick={() => setInput('')} className="w-11 h-11 shrink-0 flex items-center justify-center rounded-xl text-slate-500">
                  <X className="w-5 h-5" />
                </button>
              </div>
            )}
            <div className="flex items-center justify-center gap-4">
              <Face state={mic.listening ? 'listen' : loading ? 'think' : 'idle'} />
              <MicButton on={mic.listening} label={mic.listening ? 'Dừng nghe' : 'Bấm để nói'} onClick={() => mic.toggle(mode === 'vi' ? 'vi-VN' : 'zh-CN')} />
              <span className="w-16">{mic.listening && <Wave />}</span>
            </div>
            <p role="status" className="text-center text-sm font-semibold text-slate-500">
              {mic.listening ? 'Đang nghe bạn. Nói xong thì bấm.' : loading ? 'AI đang nghĩ...' : input.trim() ? 'Kiểm tra rồi bấm gửi' : 'Bấm rồi nói'}
            </p>
            <form onSubmit={submit} className="flex items-center gap-2">
              <input
                value={mic.listening ? mic.partial : input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={mode === 'vi' ? 'Gõ hoặc nói tiếng Việt điều bạn muốn nói...' : 'Gõ hoặc nói tiếng Trung...'}
                enterKeyHint="send"
                className="min-w-0 flex-1 h-12 px-4 rounded-2xl border-2 border-brand-200 bg-brand-50 text-base focus:outline-none focus:border-brand-500"
              />
              <button type="submit" aria-label="Gửi" disabled={loading || !input.trim()} className="clay-brand grid h-12 w-12 shrink-0 place-items-center rounded-2xl">
                <Send className="w-5 h-5" />
              </button>
            </form>
            {mic.error && <p className="text-[11px] text-red-600">{mic.error}</p>}
          </div>
        </>
      )}
    </div>
  );
}
