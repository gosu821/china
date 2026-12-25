import React, { useEffect, useMemo, lazy, Suspense } from 'react';
import { House, BookOpen, MessageCircle, Settings2, ArrowLeft } from 'lucide-react';
import { AppProvider, useApp } from './state';
import { LEVELS, levelLabel } from './lib/vocab';
import { dueCards } from './lib/srs';
import { go, useRoute } from './lib/route';
import { localDate, markDay, readJson } from './lib/streak';
import SpeakTab from './tabs/SpeakTab';
import NotebookTab from './tabs/NotebookTab';
import WordCard from './components/WordCard';
import SettingsModal from './components/SettingsModal';
import InstallButton from './components/InstallButton';
import Today from './screens/Today';
import Lessons from './screens/Lessons';
import TalkPicker from './screens/TalkPicker';
import { STUDY } from './screens/study';

const VocabTab = lazy(() => import('./tabs/VocabTab'));
const ListenTab = lazy(() => import('./tabs/ListenTab'));
const ReadTab = lazy(() => import('./tabs/ReadTab'));
const QuizTab = lazy(() => import('./tabs/QuizTab'));

const STUDY_SCREENS = { 'so-chu': NotebookTab, 'tu-vung': VocabTab, nghe: ListenTab, doc: ReadTab, quiz: QuizTab };

const NAV = [
  { id: '', label: 'Hôm nay', icon: House },
  { id: 'bai', label: 'Bài học', icon: BookOpen },
  { id: 'noi', label: 'Nói với AI', icon: MessageCircle },
  { id: 'cai-dat', label: 'Cài đặt', icon: Settings2 }
];

function Shell() {
  const { level, setLevel, notebook, showSettings, openedWord, aiReady } = useApp();
  const [first = '', second] = useRoute();
  const root = NAV.some((n) => n.id === first) ? first : '';
  const study = root === 'bai' ? STUDY.find((x) => x.id === second) : undefined;
  const Study = study && STUDY_SCREENS[study.id];
  const talking = root === 'noi' && (second === 'chat' || second === 'bai-tap');
  const back = study ? { label: 'Quay lại Bài học', to: 'bai' } : talking ? { label: 'Quay lại', to: 'noi' } : null;
  const dueCount = useMemo(() => dueCards(notebook, Date.now()).length, [notebook]);
  const title = study?.name || { '': 'Hán Ngữ Nói', bai: 'Bài học', noi: 'Nói với AI', 'cai-dat': 'Cài đặt' }[root];

  // Saving a word today counts as studying today.
  useEffect(() => {
    const today = localDate();
    if (notebook.some((c) => c.addedAt && localDate(c.addedAt) === today)) markDay();
  }, [notebook]);
  // So does saying something to the AI (the chat is saved by the Speak screen).
  useEffect(() => {
    const today = localDate();
    if (readJson('hnn:chat', []).some((m) => m.role === 'user' && m.at && localDate(m.at) === today)) markDay();
  }, [first, second]);
  useEffect(() => {
    if (typeof window.scrollTo === 'function' && !navigator.userAgent.includes('jsdom')) window.scrollTo(0, 0);
  }, [first, second]);

  return (
    <div className="min-h-[100dvh] max-w-md mx-auto flex flex-col bg-brand-50">
      <header className="relative px-4 pt-[calc(env(safe-area-inset-top)+12px)] pb-1 flex items-center gap-2 min-h-[68px]">
        {back && (
          <button type="button" aria-label={back.label} onClick={() => go(back.to)} className="-ml-2 w-11 h-11 shrink-0 grid place-items-center rounded-2xl">
            <ArrowLeft className="w-6 h-6" />
          </button>
        )}
        <div className="flex-1 min-w-0">
          <h1 className="font-bold text-2xl leading-tight">{title}</h1>
          {root === '' && <p className="text-xs text-slate-500">{aiReady ? 'Nói chuyện để học tiếng Trung' : 'Học ngay, không cần nhập API'}</p>}
        </div>
        <InstallButton />
        {root !== 'cai-dat' && (
          <select
            id="level"
            aria-label="Cấp độ"
            value={String(level)}
            onChange={(e) => setLevel(e.target.value === 'free' ? 'free' : Number(e.target.value))}
            className="h-11 bg-card text-brand-800 text-xs font-semibold rounded-full px-3 border-2 border-brand-200"
          >
            {LEVELS.map((l) => (
              <option key={l} value={String(l)} className="text-slate-900">
                {levelLabel(l)}
              </option>
            ))}
          </select>
        )}
      </header>

      <main key={`${root}/${study?.id || second || ''}`} className="screen flex-1 p-4 pt-2 pb-[5.5rem]">
        <Suspense fallback={<p className="text-center text-sm text-slate-400 py-10">Đang tải...</p>}>
          {root === '' && <Today />}
          {root === 'noi' && !talking && <TalkPicker />}
          {talking && <SpeakTab homework={second === 'bai-tap'} />}
          {root === 'bai' && !study && <Lessons dueCount={dueCount} />}
          {Study && <Study />}
          {root === 'cai-dat' && <SettingsModal page />}
        </Suspense>
      </main>

      <nav role="tablist" aria-label="Chính" className="fixed bottom-0 inset-x-0 z-30 max-w-md mx-auto bg-card border-t-2 border-brand-200 grid grid-cols-4 pb-[env(safe-area-inset-bottom)]">
        {NAV.map(({ id, label, icon: Icon }) => {
          const active = root === id;
          return (
            <button
              key={id}
              role="tab"
              aria-selected={active}
              type="button"
              onClick={() => go(id)}
              className={`relative min-h-16 flex flex-col items-center justify-center gap-0.5 text-xs font-semibold ${active ? 'text-brand-700' : 'text-slate-500'}`}
            >
              <span className={`grid h-8 w-14 place-items-center rounded-full ${active ? 'bg-brand-100' : ''}`}>
                <Icon className="w-[22px] h-[22px]" />
              </span>
              {label}
              {id === 'bai' && dueCount > 0 && (
                <span className="absolute top-1 right-4 min-w-[16px] h-4 px-1 rounded-full bg-red-600 text-white text-[10px] leading-4">{dueCount}</span>
              )}
            </button>
          );
        })}
      </nav>

      {openedWord && <WordCard />}
      {showSettings && root !== 'cai-dat' && <SettingsModal />}
    </div>
  );
}

export default function App({ ai, words }) {
  return (
    <AppProvider ai={ai} words={words}>
      <Shell />
    </AppProvider>
  );
}
