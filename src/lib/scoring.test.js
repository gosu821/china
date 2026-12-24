import { describe, it, expect } from 'vitest';
import { compareSpoken } from './scoring';

const statuses = (r) => r.chars.filter((c) => c.status !== 'punct').map((c) => c.status);

describe('compareSpoken', () => {
  it('gives 100 when spoken text matches exactly', () => {
    const r = compareSpoken('你好', '你好');
    expect(r.score).toBe(100);
    expect(statuses(r)).toEqual(['ok', 'ok']);
  });

  it('accepts homophones with the same tone as correct', () => {
    // 在 zài vs 再 zài — recognizer often swaps them
    const r = compareSpoken('再见', '在见');
    expect(statuses(r)).toEqual(['ok', 'ok']);
    expect(r.score).toBe(100);
  });

  it('marks a char with same syllable but different tone as tone error', () => {
    // 早 zǎo vs 造 zào
    const r = compareSpoken('我吃了早饭', '我吃了造饭');
    expect(statuses(r)).toEqual(['ok', 'ok', 'ok', 'tone', 'ok']);
    expect(r.score).toBeLessThan(100);
    expect(r.score).toBeGreaterThan(80);
  });

  it('marks a missing char as missing', () => {
    const r = compareSpoken('我吃了早饭', '我吃早饭');
    expect(statuses(r)).toEqual(['ok', 'ok', 'missing', 'ok', 'ok']);
  });

  it('marks a totally different char as wrong', () => {
    const r = compareSpoken('你好', '你要');
    expect(statuses(r)).toEqual(['ok', 'wrong']);
    expect(r.score).toBe(50);
  });

  it('keeps punctuation for display but ignores it in score', () => {
    const r = compareSpoken('你好吗？', '你好吗');
    expect(r.chars.map((c) => c.char).join('')).toBe('你好吗？');
    expect(r.chars[3].status).toBe('punct');
    expect(r.score).toBe(100);
  });

  it('gives each char its tone-marked pinyin', () => {
    const r = compareSpoken('早饭', '早饭');
    expect(r.chars.map((c) => c.pinyin)).toEqual(['zǎo', 'fàn']);
  });

  it('returns 0 for empty spoken text', () => {
    const r = compareSpoken('你好', '');
    expect(r.score).toBe(0);
    expect(statuses(r)).toEqual(['missing', 'missing']);
  });
});
