import { describe, it, expect } from 'vitest';
import { LEVELS, levelLabel, vocabUpTo, buildDict, segment, newCharsIn } from './vocab';

const words = [
  { level: 1, lesson: 1, hanzi: '你好', pinyin: 'nǐ hǎo', meaning: 'Xin chào' },
  { level: 1, lesson: 2, hanzi: '你', pinyin: 'nǐ', meaning: 'Bạn' },
  { level: 1, lesson: 3, hanzi: '吃', pinyin: 'chī', meaning: 'Ăn' },
  { level: 2, lesson: 1, hanzi: '早饭', pinyin: 'zǎofàn', meaning: 'Bữa sáng' },
  { level: 3, lesson: 1, hanzi: '饭', pinyin: 'fàn', meaning: 'Cơm' }
];

describe('levels', () => {
  it('offers HSK 1 to 9 plus free mode', () => {
    expect(LEVELS).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 'free']);
  });
  it('labels levels in Vietnamese', () => {
    expect(levelLabel(2)).toBe('HSK 2');
    expect(levelLabel('free')).toBe('Tự do');
  });
});

describe('vocabUpTo', () => {
  it('returns words of the level and below', () => {
    expect(vocabUpTo(words, 2).map((w) => w.hanzi)).toEqual(['你好', '你', '吃', '早饭']);
  });
  it('returns all words in free mode', () => {
    expect(vocabUpTo(words, 'free')).toHaveLength(5);
  });
});

describe('segment', () => {
  const dict = buildDict(words);
  it('splits text into longest known words', () => {
    expect(segment('你好吃早饭', dict).map((s) => s.text)).toEqual(['你好', '吃', '早饭']);
  });
  it('keeps unknown chars as single segments and marks them', () => {
    const segs = segment('我吃', dict);
    expect(segs.map((s) => s.text)).toEqual(['我', '吃']);
    expect(segs[0].entry).toBeNull();
    expect(segs[1].entry.meaning).toBe('Ăn');
  });
  it('keeps punctuation as its own segment', () => {
    expect(segment('你好！', dict).map((s) => s.text)).toEqual(['你好', '！']);
  });
  it('lets extra words (from AI) win over single chars', () => {
    const d = buildDict(words, [{ word: '我们', pinyin: 'wǒmen', vi: 'Chúng tôi' }]);
    const segs = segment('我们吃', d);
    expect(segs[0].text).toBe('我们');
    expect(segs[0].entry.meaning).toBe('Chúng tôi');
  });
});

describe('newCharsIn', () => {
  it('finds chars not in vocab up to level and not saved', () => {
    expect(newCharsIn('你吃早饭了', words, 1, [])).toEqual(['早', '饭', '了']);
  });
  it('skips chars the learner saved', () => {
    expect(newCharsIn('你吃早饭了', words, 1, ['早饭'])).toEqual(['了']);
  });
});
