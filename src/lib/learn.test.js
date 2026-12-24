import { describe, it, expect } from 'vitest';
import { pickDaily, syllableGroups, DAILY_COUNT, localDay } from './learn';

const words = [
  ...Array.from({ length: 12 }, (_, i) => ({ level: 1, lesson: i + 1, hanzi: '一二三四五六七八九十百千'[i], pinyin: 'x', meaning: 'm' })),
  { level: 2, lesson: 1, hanzi: '妈妈', pinyin: 'māma', meaning: 'mẹ' },
  { level: 2, lesson: 1, hanzi: '爱', pinyin: 'ài', meaning: 'yêu' }
];

describe('pickDaily', () => {
  it('gives the next unseen words of the level, in lesson order', () => {
    const first = pickDaily({ words, level: 1 });
    expect(first.map((w) => w.word)).toEqual(['一', '二', '三', '四', '五']);
    const next = pickDaily({ words, level: 1, seen: first.map((w) => w.word) });
    expect(next.map((w) => w.word)).toEqual(['六', '七', '八', '九', '十']);
    expect(first).toHaveLength(DAILY_COUNT);
    expect(first[0]).toMatchObject({ vi: 'm', pinyin: 'x' });
  });
  it('uses every level in free mode and the top local level above HSK 4', () => {
    expect(pickDaily({ words, level: 'free', seen: '一二三四五六七八九十百千'.split('') }).map((w) => w.word)).toEqual(['妈妈', '爱']);
    expect(pickDaily({ words, level: 7 })).toEqual([]);
  });
  it('formats the local day', () => {
    expect(localDay(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05');
  });
});

describe('syllableGroups', () => {
  it('groups the syllables of a level by initial, with example words', () => {
    const groups = syllableGroups(words, 2);
    const m = groups.find((g) => g.initial === 'm');
    expect(m.syllables.map((s) => s.syllable)).toEqual(['ma']);
    expect(m.syllables[0].examples[0]).toMatchObject({ hanzi: '妈妈', meaning: 'mẹ' });
    expect(groups.find((g) => g.initial === '').syllables[0].syllable).toBe('ai');
    expect(groups.some((g) => g.initial === 'y')).toBe(false); // level 1 words are not mixed in
  });
  it('covers all local levels for free mode and HSK 5-9', () => {
    const all = (lv) => syllableGroups(words, lv).flatMap((g) => g.syllables.map((s) => s.syllable));
    expect(all('free')).toContain('yi');
    expect(all(8)).toContain('ma');
  });
});
