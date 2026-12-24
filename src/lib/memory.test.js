import { describe, it, expect } from 'vitest';
import { buildMemoryMessages, normalizeMemory, shouldUpdateMemory, MEMORY_EVERY, MEMORY_MAX } from './memory';
import { buildChatMessages } from './prompt';

const history = [
  { role: 'ai', hanzi: '你做什么工作？' },
  { role: 'user', hanzi: '我是老师。' }
];

describe('buildMemoryMessages', () => {
  it('sends the old profile and recent chat to update it', () => {
    const msgs = buildMemoryMessages({ oldMemory: 'Tên An, sống ở Hà Nội.', history });
    const all = msgs.map((m) => m.content).join('\n');
    expect(all).toContain('Tên An, sống ở Hà Nội.');
    expect(all).toContain('我是老师。');
    expect(all).toContain('"memory"');
  });
});

describe('normalizeMemory', () => {
  it('returns trimmed memory text', () => {
    expect(normalizeMemory({ memory: '  Là giáo viên.  ' }, 'cũ')).toBe('Là giáo viên.');
  });
  it('keeps the old memory when the reply is bad', () => {
    expect(normalizeMemory(null, 'cũ')).toBe('cũ');
    expect(normalizeMemory({ memory: '' }, 'cũ')).toBe('cũ');
  });
  it('caps the length', () => {
    expect(normalizeMemory({ memory: 'a'.repeat(5000) }, '').length).toBe(MEMORY_MAX);
  });
});

describe('shouldUpdateMemory', () => {
  it('updates every N user messages', () => {
    expect(shouldUpdateMemory(MEMORY_EVERY - 1, 0)).toBe(false);
    expect(shouldUpdateMemory(MEMORY_EVERY, 0)).toBe(true);
    expect(shouldUpdateMemory(MEMORY_EVERY + 2, MEMORY_EVERY)).toBe(false);
    expect(shouldUpdateMemory(MEMORY_EVERY * 2, MEMORY_EVERY)).toBe(true);
  });
});

describe('chat prompt uses memory', () => {
  it('puts the learner profile into the system prompt', () => {
    const msgs = buildChatMessages({ level: 1, history, savedWords: [], memory: 'Là giáo viên, thích trà.' });
    expect(msgs[0].content).toContain('Là giáo viên, thích trà.');
  });
  it('says nothing about a profile when empty', () => {
    const msgs = buildChatMessages({ level: 1, history, savedWords: [], memory: '' });
    expect(msgs[0].content).not.toContain('Hồ sơ người học');
  });
});
