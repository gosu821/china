import { describe, it, expect } from 'vitest';
import { addWord, review, dueCards, DAY } from './srs';

const NOW = 1_000_000_000_000;

describe('addWord', () => {
  it('adds a new card due now in box 0', () => {
    const book = addWord([], { hanzi: '早饭', pinyin: 'zǎofàn', meaning: 'Bữa sáng', example: '我吃了早饭' }, NOW);
    expect(book).toHaveLength(1);
    expect(book[0]).toMatchObject({ hanzi: '早饭', box: 0, due: NOW, addedAt: NOW, example: '我吃了早饭' });
  });

  it('does not duplicate an existing word', () => {
    const once = addWord([], { hanzi: '早饭' }, NOW);
    const twice = addWord(once, { hanzi: '早饭' }, NOW + 5);
    expect(twice).toHaveLength(1);
    expect(twice).toBe(once);
  });
});

describe('review', () => {
  const card = { hanzi: '早饭', box: 0, due: NOW };

  it('moves up a box and pushes due date on a good answer', () => {
    const c1 = review(card, true, NOW);
    expect(c1.box).toBe(1);
    expect(c1.due).toBe(NOW + 1 * DAY);
    const c2 = review(c1, true, NOW);
    expect(c2.box).toBe(2);
    expect(c2.due).toBe(NOW + 3 * DAY);
  });

  it('resets to box 0 and asks again in 10 minutes on a bad answer', () => {
    const c = review({ ...card, box: 4 }, false, NOW);
    expect(c.box).toBe(0);
    expect(c.due).toBe(NOW + 10 * 60 * 1000);
  });

  it('caps at the last box', () => {
    let c = card;
    for (let i = 0; i < 20; i++) c = review(c, true, NOW);
    expect(c.box).toBe(6);
  });
});

describe('dueCards', () => {
  it('returns cards whose due time has passed, oldest first', () => {
    const book = [
      { hanzi: 'a', due: NOW + 1 },
      { hanzi: 'b', due: NOW - 10 },
      { hanzi: 'c', due: NOW - 100 }
    ];
    expect(dueCards(book, NOW).map((c) => c.hanzi)).toEqual(['c', 'b']);
  });
});

describe('updatedAt for sync', () => {
  it('stamps new and reviewed cards with the time they changed', () => {
    const [c] = addWord([], { hanzi: '茶' }, NOW);
    expect(c.updatedAt).toBe(NOW);
    expect(review(c, true, NOW + 5).updatedAt).toBe(NOW + 5);
    expect(review(c, false, NOW + 7).updatedAt).toBe(NOW + 7);
  });
});
