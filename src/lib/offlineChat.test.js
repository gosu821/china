import { describe, it, expect } from 'vitest';
import { offlineReply, offlineTeach } from './offlineChat';

const say = (...lines) => lines.map((hanzi) => ({ role: 'user', hanzi }));

describe('built-in chat partner (no API)', () => {
  it('answers on the topic of what the learner said, with pinyin-free data the app can show', () => {
    const r = offlineReply(say('我喜欢吃米饭'));
    expect(r.topic).toBe('Ăn uống');
    expect(r.reply.hanzi).toBeTruthy();
    expect(r.reply.vi).toBeTruthy();
    expect(r.suggestions.length).toBeGreaterThan(0);
  });

  it('moves to another question when the learner stays on one topic', () => {
    const first = offlineReply(say('我吃饭')).reply.hanzi;
    const second = offlineReply(say('我吃饭', '我吃面条')).reply.hanzi;
    expect(second).not.toBe(first);
  });

  it('keeps the talk going for anything else', () => {
    expect(offlineReply(say('嗯嗯')).reply.hanzi).toBeTruthy();
  });

  it('finds a ready sentence for simple Vietnamese, ignoring case, marks and pronoun', () => {
    expect(offlineTeach('tôi muốn uống trà.').hanzi).toBe('我想喝茶。');
    expect(offlineTeach('Mình muốn uống trà').hanzi).toBe('我想喝茶。');
    expect(offlineTeach('hôm qua trời xanh lắm')).toBeNull();
  });
});
