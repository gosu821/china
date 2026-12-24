import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { pickVoice, chooseSttEngine, startListening } from './speech';

const v = (name, lang, localService = true) => ({ name, lang, localService });

describe('pickVoice', () => {
  it('prefers natural/online zh-CN voices', () => {
    const voices = [v('Ting-Ting', 'zh-CN'), v('Microsoft Xiaoxiao Online (Natural)', 'zh-CN', false), v('Alex', 'en-US')];
    expect(pickVoice(voices, 'zh-CN').name).toBe('Microsoft Xiaoxiao Online (Natural)');
  });
  it('accepts zh_CN style lang codes', () => {
    expect(pickVoice([v('A', 'en-US'), v('B', 'zh_CN')], 'zh-CN').name).toBe('B');
  });
  it('falls back to any zh voice (but not Cantonese first)', () => {
    expect(pickVoice([v('HK', 'zh-HK'), v('TW', 'zh-TW')], 'zh-CN').name).toBe('TW');
  });
  it('returns null when no voice matches', () => {
    expect(pickVoice([v('Alex', 'en-US')], 'zh-CN')).toBeNull();
  });
});

describe('chooseSttEngine', () => {
  it('uses browser recognition when available', () => {
    expect(chooseSttEngine({ hasBrowserStt: true, hasRecorder: true, sttModel: 'whisper-1', prefer: 'auto' })).toBe('browser');
  });
  it('uses whisper when browser recognition is missing and a model is set', () => {
    expect(chooseSttEngine({ hasBrowserStt: false, hasRecorder: true, sttModel: 'whisper-1', prefer: 'auto' })).toBe('whisper');
  });
  it('uses whisper when user prefers it', () => {
    expect(chooseSttEngine({ hasBrowserStt: true, hasRecorder: true, sttModel: 'whisper-1', prefer: 'whisper' })).toBe('whisper');
  });
  it('returns none when nothing works', () => {
    expect(chooseSttEngine({ hasBrowserStt: false, hasRecorder: true, sttModel: '', prefer: 'auto' })).toBe('none');
  });
});

describe('startListening long listen', () => {
  let recs;
  class FakeSR {
    constructor() {
      recs.push(this);
      this.started = 0;
    }
    start() {
      this.started++;
    }
    stop() {
      this.onend?.();
    }
    say(text, isFinal = true) {
      const r = [{ transcript: text }];
      r.isFinal = isFinal;
      this.onresult?.({ resultIndex: 0, results: [r] });
    }
  }
  beforeEach(() => {
    recs = [];
    vi.useFakeTimers();
    window.SpeechRecognition = FakeSR;
  });
  afterEach(() => {
    vi.useRealTimers();
    delete window.SpeechRecognition;
  });

  it('stops after the first pause by default', () => {
    const onFinal = vi.fn();
    startListening({ engine: 'browser', onFinal });
    expect(recs[0].continuous).toBe(false);
    recs[0].say('我吃饭');
    recs[0].onend();
    expect(onFinal).toHaveBeenCalledWith('我吃饭');
  });

  it('keeps listening through short pauses when long listen is on', () => {
    const onFinal = vi.fn();
    const onPartial = vi.fn();
    startListening({ engine: 'browser', onFinal, onPartial, holdMs: 4000 });
    expect(recs[0].continuous).toBe(true);
    recs[0].say('我今天');
    vi.advanceTimersByTime(1500);
    recs[0].onend(); // browser ended on its own after a pause
    expect(onFinal).not.toHaveBeenCalled();
    expect(recs.length + recs[0].started).toBeGreaterThan(2); // restarted
    const cur = recs.at(-1);
    cur.say('吃面条');
    expect(onPartial).toHaveBeenLastCalledWith('我今天吃面条');
  });

  it('ends with the whole text after the silence time', () => {
    const onFinal = vi.fn();
    startListening({ engine: 'browser', onFinal, holdMs: 4000 });
    recs[0].say('我今天');
    recs[0].onend();
    recs.at(-1).say('吃面条');
    vi.advanceTimersByTime(4500);
    expect(onFinal).toHaveBeenCalledTimes(1);
    expect(onFinal).toHaveBeenCalledWith('我今天吃面条');
  });

  it('ends at once when the learner taps stop', () => {
    const onFinal = vi.fn();
    const c = startListening({ engine: 'browser', onFinal, holdMs: 4000 });
    recs[0].say('你好');
    c.stop();
    expect(onFinal).toHaveBeenCalledWith('你好');
  });
});
