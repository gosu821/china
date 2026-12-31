import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { usePersistentState } from './lib/usePersistentState';
import { chatCompletion, parseAiJson, PRESETS, FREE_AI, newSessionId } from './lib/aiClient';
import { buildDict, newCharsIn, vocabUpTo } from './lib/vocab';
import { addWord } from './lib/srs';

const Ctx = createContext(null);

export const DEFAULT_SETTINGS = {
  preset: 'groq',
  baseUrl: PRESETS[0].baseUrl,
  apiKey: '',
  model: PRESETS[0].model,
  sttPrefer: 'auto',
  sttModel: PRESETS[0].sttModel,
  sttBaseUrl: '',
  sttApiKey: '',
  pinyinMode: 'all',
  showVi: true,
  rate: 0.9,
  autoSpeak: true,
  longListen: false,
  silenceSec: 4,
  autoTopicPack: true,
  freeAi: true,
  autoHomework: true
};

export const NO_AI_ERROR = 'Chưa cài AI. Bấm ⚙ để nhập Base URL, API Key và model.';

// Key is required unless the endpoint is local (Ollama, LM Studio) or a custom keyless proxy.
export const isAiConfigured = (s) =>
  !!s.baseUrl &&
  !!s.model &&
  (!!s.apiKey?.trim() || s.preset === 'custom' || /\/\/(localhost|127\.0\.0\.1|192\.168\.|10\.)/.test(s.baseUrl));

async function loadWords() {
  const m = await import('./data/hskData.js');
  const out = [];
  for (const lv of [1, 2, 3, 4]) {
    for (const w of m.parseRawVocab(m[`HSK${lv}_RAW_VOCAB`])) out.push({ ...w, level: lv });
  }
  return out;
}

export function AppProvider({ children, ai, words: wordsOverride }) {
  const [settingsRaw, setSettings] = usePersistentState('settings', DEFAULT_SETTINGS);
  const settings = useMemo(() => {
    const s = { ...DEFAULT_SETTINGS, ...settingsRaw };
    // v2: pinyin shown on every Chinese sentence by default (old default was "new chars only").
    if (!settingsRaw?.pinyinV2) {
      s.pinyinMode = 'all';
      s.pinyinV2 = true;
    }
    return s;
  }, [settingsRaw]);
  useEffect(() => {
    // The old Gist sync is gone: do not keep its GitHub token around.
    if (settingsRaw?.syncToken !== undefined)
      setSettings(({ syncToken, syncGistId, autoSync, lastSyncAt, lastSyncError, ...rest }) => rest);
    if (!settingsRaw?.pinyinV2) setSettings((p) => ({ ...p, pinyinMode: 'all', pinyinV2: true }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const initialSessionId = useMemo(newSessionId, []);
  const [aiSessionId, setAiSessionId] = usePersistentState('aiSessionId', initialSessionId);
  const newAiSession = useCallback(() => setAiSessionId(newSessionId()), [setAiSessionId]);
  const [level, setLevel] = usePersistentState('level', 1);
  const [notebook, setNotebook] = usePersistentState('notebook', []);
  const [extraEntries, setExtraEntries] = usePersistentState('extraEntries', []);
  const [topicPacks, setTopicPacks] = usePersistentState('topicPacks', {});
  const [aiMemory, setAiMemory] = usePersistentState('aiMemory', '');
  const deleteWord = useCallback((hanzi) => setNotebook((nb) => nb.filter((x) => x.hanzi !== hanzi)), [setNotebook]);
  const [memoryAt, setMemoryAt] = usePersistentState('memoryAt', 0);
  const [words, setWords] = useState(wordsOverride || []);
  const [openedWord, setOpenedWord] = useState(null);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    if (wordsOverride) return;
    let alive = true;
    loadWords().then((w) => alive && setWords(w));
    return () => {
      alive = false;
    };
  }, [wordsOverride]);

  const dict = useMemo(
    () =>
      buildDict(words, [
        ...extraEntries,
        ...notebook.map((n) => ({ word: n.hanzi, pinyin: n.pinyin, vi: n.meaning }))
      ]),
    [words, extraEntries, notebook]
  );

  const savedWords = useMemo(() => notebook.map((n) => n.hanzi), [notebook]);

  const newChars = useCallback((text) => newCharsIn(text, words, level, savedWords), [words, level, savedWords]);

  const knownSample = useMemo(() => {
    const pool = vocabUpTo(words, level);
    return pool.slice(-60).map((w) => w.hanzi);
  }, [words, level]);

  const addEntries = useCallback(
    (list) => {
      const clean = (list || []).filter((e) => e && e.word);
      if (!clean.length) return;
      setExtraEntries((prev) => {
        const map = new Map(prev.map((e) => [e.word, e]));
        for (const e of clean) map.set(e.word, { word: e.word, pinyin: e.pinyin || '', vi: e.vi || '' });
        return Array.from(map.values()).slice(-1500);
      });
    },
    [setExtraEntries]
  );

  const saveWord = useCallback((entry) => setNotebook((nb) => addWord(nb, entry)), [setNotebook]);
  const saveWords = useCallback(
    (list) => setNotebook((nb) => list.reduce((acc, e) => addWord(acc, e), nb)),
    [setNotebook]
  );

  const aiReady = !!ai || isAiConfigured(settings);

  const callAi = useCallback(
    async (messages) => {
      if (ai) return ai(messages);
      if (!isAiConfigured(settings)) throw new Error(NO_AI_ERROR);
      return chatCompletion({
        baseUrl: settings.baseUrl,
        apiKey: settings.apiKey,
        model: settings.model,
        sessionId: aiSessionId,
        messages
      });
    },
    [ai, settings, aiSessionId]
  );

  const askJson = useCallback(async (messages) => {
    const raw = await callAi(messages);
    return { json: parseAiJson(raw), raw };
  }, [callAi]);

  // No own AI yet: chat through the public service instead.
  const freeAi = !aiReady && settings.freeAi !== false;
  const askFreeJson = useCallback(async (messages) => {
    const raw = await chatCompletion({ ...FREE_AI, messages });
    return { json: parseAiJson(raw), raw };
  }, []);

  const value = {
    freeAi,
    askFreeJson,
    settings,
    setSettings,
    aiSessionId,
    newAiSession,
    level,
    setLevel,
    notebook,
    setNotebook,
    saveWord,
    saveWords,
    words,
    dict,
    newChars,
    savedWords,
    knownSample,
    addEntries,
    topicPacks,
    setTopicPacks,
    aiMemory,
    setAiMemory,
    deleteWord,
    memoryAt,
    setMemoryAt,
    callAi,
    askJson,
    aiReady,
    openedWord,
    openWord: setOpenedWord,
    showSettings,
    setShowSettings
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useApp = () => useContext(Ctx);
