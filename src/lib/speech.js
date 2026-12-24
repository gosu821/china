import { transcribe } from './aiClient';

const normLang = (l) => String(l || '').replace('_', '-').toLowerCase();

const isNatural = (voice) => /natural|online|google|neural/i.test(voice.name) || voice.localService === false;

export function pickVoice(voices, lang = 'zh-CN') {
  const want = normLang(lang);
  const base = want.split('-')[0];
  const exact = voices.filter((v) => normLang(v.lang) === want);
  if (exact.length) return exact.find(isNatural) || exact[0];
  const loose = voices.filter((v) => normLang(v.lang).startsWith(base));
  if (!loose.length) return null;
  // Avoid Cantonese (zh-HK) as a Mandarin fallback when another exists.
  return loose.find((v) => !/hk|yue/.test(normLang(v.lang))) || loose[0];
}

export function chooseSttEngine({ hasBrowserStt, hasRecorder, sttModel, prefer = 'auto' }) {
  const whisperOk = hasRecorder && !!sttModel;
  if (prefer === 'whisper' && whisperOk) return 'whisper';
  if (hasBrowserStt) return 'browser';
  if (whisperOk) return 'whisper';
  return 'none';
}

// ---------------- Browser glue (not unit-tested) ----------------

const synth = () => (typeof window !== 'undefined' ? window.speechSynthesis : null);
let audioEl = null;

export function stopSpeaking() {
  synth()?.cancel();
  if (audioEl) {
    audioEl.pause();
    audioEl = null;
  }
}

export function speak(text, { rate = 0.9, lang = 'zh-CN' } = {}) {
  if (!text) return;
  stopSpeaking();
  const s = synth();
  const voice = s ? pickVoice(s.getVoices() || [], lang) : null;
  if (s && voice) {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = voice.lang;
    u.voice = voice;
    u.rate = rate;
    s.speak(u);
    return;
  }
  // No Chinese voice installed: use the server TTS proxy (api/tts.js on Vercel).
  const fallback = () => {
    if (!s) return;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.rate = rate;
    s.speak(u);
  };
  try {
    audioEl = new Audio(`./api/tts?q=${encodeURIComponent(text.slice(0, 200))}`);
    audioEl.playbackRate = rate;
    const p = audioEl.play();
    if (p && p.catch) p.catch(fallback);
  } catch {
    fallback();
  }
}

// Warm up voice list (Chrome loads voices async).
if (typeof window !== 'undefined' && window.speechSynthesis) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}

export const browserSttAvailable = () =>
  typeof window !== 'undefined' && !!(window.SpeechRecognition || window.webkitSpeechRecognition);

export const recorderAvailable = () =>
  typeof window !== 'undefined' && !!window.MediaRecorder && !!navigator.mediaDevices?.getUserMedia;

/**
 * Start listening. Returns { stop } — call stop() to end and get onFinal.
 * engine: 'browser' | 'whisper'
 */
export function startListening({ engine, lang = 'zh-CN', ai, onPartial, onFinal, onError, holdMs = 0, maxMs = 90000 }) {
  if (engine === 'browser') {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const long = holdMs > 0;
    let committed = ''; // text from earlier sessions (long listen restarts the recognizer)
    let latest = '';
    let done = false;
    let stopping = false;
    let rec = null;
    let lastHeard = Date.now();
    const began = Date.now();
    let timer = null;

    const finish = () => {
      if (done) return;
      done = true;
      clearInterval(timer);
      onFinal?.(committed + latest);
    };

    const open = () => {
      rec = new SR();
      rec.lang = lang;
      rec.continuous = long;
      rec.interimResults = true;
      latest = '';
      rec.onresult = (e) => {
        let t = '';
        for (let i = 0; i < e.results.length; i++) t += e.results[i][0].transcript;
        latest = t;
        lastHeard = Date.now();
        onPartial?.(committed + t);
      };
      rec.onerror = (e) => {
        if (e.error === 'no-speech' || e.error === 'aborted') return;
        done = true;
        clearInterval(timer);
        onError?.(new Error(e.error === 'not-allowed' ? 'Chưa cho phép micro' : `Lỗi micro: ${e.error}`));
      };
      rec.onend = () => {
        if (done) return;
        const now = Date.now();
        if (long && !stopping && now - lastHeard < holdMs && now - began < maxMs) {
          // browser cut off after a pause: keep what we have and listen again
          committed += latest;
          try {
            open();
            return;
          } catch {
            /* fall through to finish */
          }
        }
        finish();
      };
      rec.start();
    };

    open();
    if (long) {
      timer = setInterval(() => {
        const now = Date.now();
        if (now - lastHeard >= holdMs || now - began >= maxMs) {
          stopping = true;
          try {
            rec.stop();
          } catch {
            finish();
          }
        }
      }, 250);
    }
    return {
      stop: () => {
        stopping = true;
        try {
          rec.stop();
        } catch {
          finish();
        }
      }
    };
  }

  // Whisper via MediaRecorder
  let recorder = null;
  let stream = null;
  const chunks = [];
  let stopped = false;
  navigator.mediaDevices
    .getUserMedia({ audio: true })
    .then((s) => {
      stream = s;
      recorder = new MediaRecorder(s);
      recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data);
      recorder.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        try {
          const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' });
          onPartial?.('Đang nhận dạng...');
          const text = await transcribe({
            baseUrl: ai.sttBaseUrl || ai.baseUrl,
            apiKey: ai.sttApiKey || ai.apiKey,
            model: ai.sttModel,
            blob,
            language: lang.split('-')[0]
          });
          onFinal?.(text);
        } catch (err) {
          onError?.(err);
        }
      };
      recorder.start();
      if (stopped) recorder.stop();
    })
    .catch(() => onError?.(new Error('Chưa cho phép micro')));
  return {
    stop: () => {
      stopped = true;
      if (recorder && recorder.state === 'recording') recorder.stop();
    }
  };
}
