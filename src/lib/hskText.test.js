import { describe, it, expect } from 'vitest';
import { normalizeText, fillBlank, dataLevel } from './hskText';

describe('normalizeText', () => {
  it('splits "speaker：line" strings', () => {
    const t = normalizeText({ lesson: 1, title: '课文1', lines: ['王一飞：你好！', '小语：王老师，你好！'] });
    expect(t.title).toBe('课文1');
    expect(t.lines).toEqual([
      { speaker: '王一飞', hanzi: '你好！', vi: '' },
      { speaker: '小语', hanzi: '王老师，你好！', vi: '' }
    ]);
  });
  it('keeps object lines with translation', () => {
    const t = normalizeText({ lesson: 2, text_no: 2, type: 'dialogue', setting: '在北京', lines: [{ speaker: 'A', hanzi: '好', vi: 'Tốt' }] });
    expect(t.title).toBe('Bài 2 · Đoạn 2');
    expect(t.setting).toBe('在北京');
    expect(t.lines[0]).toEqual({ speaker: 'A', hanzi: '好', vi: 'Tốt' });
  });
  it('turns a passage into sentence lines, first line carrying the translation', () => {
    const t = normalizeText({ lesson: 1, text_no: 4, type: 'passage', hanzi: '我到了。你好吗？', vi: 'Tôi đến rồi. Bạn khỏe không?' });
    expect(t.lines.map((l) => l.hanzi)).toEqual(['我到了。', '你好吗？']);
    expect(t.lines.every((l) => l.speaker === '')).toBe(true);
    expect(t.vi).toBe('Tôi đến rồi. Bạn khỏe không?');
  });
});

describe('fillBlank', () => {
  it('puts the answer into the blank', () => {
    expect(fillBlank('你工作忙____？', '吗')).toBe('你工作忙吗？');
  });
});

describe('dataLevel', () => {
  it('caps data level at 4 (only HSK 1-4 data exists)', () => {
    expect(dataLevel(2)).toBe(2);
    expect(dataLevel(7)).toBe(4);
    expect(dataLevel('free')).toBe(4);
  });
});
