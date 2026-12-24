import React, { useMemo, useState, lazy, Suspense } from 'react';
import { Mic, BookMarked, Layers, Headphones, BookOpen, ClipboardCheck, Settings } from 'lucide-react';
import { AppProvider, useApp } from './state';
import { LEVELS, levelLabel } from './lib/vocab';
import { dueCards } from './lib/srs';
import SpeakTab from './tabs/SpeakTab';
import NotebookTab from './tabs/NotebookTab';
import WordCard from './components/WordCard';
import SettingsModal from './components/SettingsModal';
import InstallButton from './components/InstallButton';
import GoogleSyncButton from './components/GoogleSyncButton';
import { useAutoSync } from './components/useAutoSync';

const VocabTab = lazy(() => import('./tabs/VocabTab'));
const ListenTab = lazy(() => import('./tabs/ListenTab'));
const ReadTab = lazy(() => import('./tabs/ReadTab'));
const QuizTab = lazy(() => import('./tabs/QuizTab'));

const TABS = [
  { id: 'speak', label: 'Nói', icon: Mic },
  { id: 'notebook', label: 'Sổ chữ', icon: BookMarked },
  { id: 'vocab', label: 'Từ vựng', icon: Layers },
  { id: 'listen', label: 'Nghe', icon: Headphones },
  { id: 'read', label: 'Đọc', icon: BookOpen },
  { id: 'quiz', label: 'Quiz', icon: ClipboardCheck }
];

function Shell() {
  const { level, setLevel, notebook, showSettings, setShowSettings, openedWord, aiReady } = useApp();
  const [tab, setTab] = useState('speak');
  useAutoSync();
  const dueCount = useMemo(() => dueCards(notebook, Date.now()).length, [notebook]);

  return (
    <div className="min-h-[100dvh] max-w-md mx-auto flex flex-col bg-slate-50">
      <header className="sticky top-0 z-30 bg-gradient-to-r from-red-700 to-red-600 text-white px-3 py-2.5 flex items-center gap-2 shadow">
        <div className="flex-1">
          <h1 className="font-bold leading-tight">汉语说 · Hán Ngữ Nói</h1>
          <p className="text-[10px] text-red-100">{aiReady ? 'Nói chuyện để học — học ngay khi nói' : 'Chưa cài AI — bấm ⚙'}</p>
        </div>
        <InstallButton />
        <GoogleSyncButton />
        <label className="sr-only" htmlFor="level">
          Cấp độ
        </label>
        <select
          id="level"
          aria-label="Cấp độ"
          value={String(level)}
          onChange={(e) => setLevel(e.target.value === 'free' ? 'free' : Number(e.target.value))}
          className="bg-white/15 text-white text-xs font-semibold rounded-lg px-2 py-1.5 border border-white/30"
        >
          {LEVELS.map((l) => (
            <option key={l} value={String(l)} className="text-slate-900">
              {levelLabel(l)}
            </option>
          ))}
        </select>
        <button type="button" aria-label="Cài đặt AI" onClick={() => setShowSettings(true)} className="p-2 rounded-lg bg-white/15">
          <Settings className="w-4 h-4" />
        </button>
      </header>

      <main className="flex-1 p-3 pb-[4.5rem]">
        <Suspense fallback={<p className="text-center text-sm text-slate-400 py-10">Đang tải...</p>}>
          {tab === 'speak' && <SpeakTab />}
          {tab === 'notebook' && <NotebookTab />}
          {tab === 'vocab' && <VocabTab />}
          {tab === 'listen' && <ListenTab />}
          {tab === 'read' && <ReadTab />}
          {tab === 'quiz' && <QuizTab />}
        </Suspense>
      </main>

      <nav role="tablist" className="fixed bottom-0 inset-x-0 z-30 max-w-md mx-auto bg-white border-t border-slate-200 grid grid-cols-6 pb-[env(safe-area-inset-bottom)]">
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={active}
              type="button"
              onClick={() => setTab(t.id)}
              className={`relative py-2 flex flex-col items-center gap-0.5 text-[10px] font-semibold ${active ? 'text-red-700' : 'text-slate-500'}`}
            >
              <Icon className={`w-5 h-5 ${t.id === 'speak' && !active ? 'text-red-500' : ''}`} />
              {t.label}
              {t.id === 'notebook' && dueCount > 0 && (
                <span className="absolute top-1 right-2 min-w-[16px] h-4 px-1 rounded-full bg-red-600 text-white text-[9px] leading-4">{dueCount}</span>
              )}
            </button>
          );
        })}
      </nav>

      {openedWord && <WordCard />}
      {showSettings && <SettingsModal />}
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
