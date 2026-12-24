import { describe, it, expect } from 'vitest';
import { pickVoice, chooseSttEngine } from './speech';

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
