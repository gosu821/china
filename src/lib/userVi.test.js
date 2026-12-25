import { describe, it, expect } from 'vitest';
import { normalizeChatReply } from './prompt';

describe('meaning of the learner sentence', () => {
  const reply = { hanzi: '好。', vi: 'Được.' };
  it('is dropped when the model answers it in Chinese', () => {
    expect(normalizeChatReply({ userVi: '我看了电影', reply }).userVi).toBe('');
  });
  it('is kept when it is Vietnamese', () => {
    expect(normalizeChatReply({ userVi: 'Tôi đã xem phim 《盗墓笔记》', reply }).userVi).toBe('Tôi đã xem phim 《盗墓笔记》');
  });
});
