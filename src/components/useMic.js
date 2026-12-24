import { useRef, useState, useCallback, useEffect } from 'react';
import { useApp } from '../state';
import { browserSttAvailable, recorderAvailable, chooseSttEngine, startListening, stopSpeaking } from '../lib/speech';

/** Mic hook: start(lang) -> listens, calls onFinal(text). Tap again to stop. */
export function useMic(onFinal) {
  const { settings } = useApp();
  const [listening, setListening] = useState(false);
  const [partial, setPartial] = useState('');
  const [error, setError] = useState('');
  const ctrl = useRef(null);
  const cb = useRef(onFinal);
  cb.current = onFinal;

  useEffect(() => () => ctrl.current?.stop(), []);

  const toggle = useCallback(
    (lang = 'zh-CN') => {
      if (listening) {
        ctrl.current?.stop();
        return;
      }
      const engine = chooseSttEngine({
        hasBrowserStt: browserSttAvailable(),
        hasRecorder: recorderAvailable(),
        sttModel: settings.sttModel,
        prefer: settings.sttPrefer
      });
      if (engine === 'none') {
        setError('Trình duyệt không nhận giọng nói. Dùng Chrome/Edge, hoặc nhập model Whisper trong ⚙.');
        return;
      }
      stopSpeaking();
      setError('');
      setPartial('');
      setListening(true);
      ctrl.current = startListening({
        engine,
        lang,
        ai: settings,
        holdMs: settings.longListen ? Math.max(1, Number(settings.silenceSec) || 4) * 1000 : 0,
        onPartial: setPartial,
        onFinal: (t) => {
          setListening(false);
          setPartial('');
          cb.current?.(t || '');
        },
        onError: (e) => {
          setListening(false);
          setError(e.message);
        }
      });
    },
    [listening, settings]
  );

  return { listening, partial, error, toggle };
}
