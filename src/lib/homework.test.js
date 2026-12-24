import { describe, it, expect } from 'vitest';
import { buildHomeworkMessages, normalizeHomework, gradeTask, recordAttempt, progress, shouldAutoAssign } from './homework';

const NOW = new Date('2026-12-24T10:00:00').getTime();
const history = [
  { role: 'ai', hanzi: '你吃什么了？' },
  { role: 'user', hanzi: '我吃米饭了。' }
];

describe('buildHomeworkMessages', () => {
  it('asks for speaking tasks from the recent chat, saved words and level', () => {
    const msgs = buildHomeworkMessages({ level: 2, history, savedWords: ['米饭'], topic: 'Ăn uống', count: 6 });
    const all = msgs.map((m) => m.content).join('\n');
    expect(all).toContain('HSK 2');
    expect(all).toContain('米饭');
    expect(all).toContain('我吃米饭了。');
    expect(all).toContain('Ăn uống');
    expect(all).toContain('6');
    expect(all).toMatch(/repeat/);
    expect(all).toMatch(/translate/);
    expect(all).toMatch(/answer/);
  });
});

describe('normalizeHomework', () => {
  it('keeps valid tasks, gives them ids and empty progress', () => {
    const hw = normalizeHomework(
      {
        title: 'Ăn uống',
        tasks: [
          { type: 'repeat', prompt: 'Đọc to', hanzi: '我吃米饭。', vi: 'Tôi ăn cơm.' },
          { type: 'translate', prompt: 'Tôi thích mì', hanzi: '我喜欢面条。', vi: 'Tôi thích mì' },
          { type: 'answer', prompt: 'Trả lời', question: '你喜欢吃什么？', hanzi: '我喜欢吃饺子。', vi: 'Tôi thích ăn sủi cảo.' },
          { type: 'dance', hanzi: '跳' },
          { type: 'repeat', prompt: 'no hanzi' }
        ]
      },
      NOW
    );
    expect(hw.title).toBe('Ăn uống');
    expect(hw.createdAt).toBe(NOW);
    expect(hw.tasks.map((t) => t.type)).toEqual(['repeat', 'translate', 'answer']);
    expect(hw.tasks[2].question).toBe('你喜欢吃什么？');
    expect(new Set(hw.tasks.map((t) => t.id)).size).toBe(3);
    expect(hw.tasks.every((t) => t.best === null && t.done === false)).toBe(true);
  });
  it('returns null when there are no valid tasks', () => {
    expect(normalizeHomework({ tasks: [] }, NOW)).toBeNull();
    expect(normalizeHomework(null, NOW)).toBeNull();
  });
});

describe('gradeTask', () => {
  it('scores repeat tasks by pronunciation against the target', () => {
    expect(gradeTask({ type: 'repeat', hanzi: '你好' }, '你好').score).toBe(100);
    expect(gradeTask({ type: 'repeat', hanzi: '你好' }, '你要').score).toBe(50);
  });
  it('scores translate tasks against the reference sentence', () => {
    expect(gradeTask({ type: 'translate', hanzi: '我喜欢面条' }, '我喜欢面条').score).toBe(100);
  });
  it('gives an answer task at least 60 when the learner says a real sentence', () => {
    const r = gradeTask({ type: 'answer', hanzi: '我喜欢吃饺子。' }, '我喜欢吃米饭');
    expect(r.score).toBeGreaterThanOrEqual(60);
  });
  it('gives an answer task low score for too-short replies', () => {
    expect(gradeTask({ type: 'answer', hanzi: '我喜欢吃饺子。' }, '嗯').score).toBeLessThan(60);
  });
});

describe('recordAttempt and progress', () => {
  const hw = normalizeHomework(
    {
      title: 't',
      tasks: [
        { type: 'repeat', hanzi: '你好' },
        { type: 'repeat', hanzi: '再见' }
      ]
    },
    NOW
  );
  it('keeps the best score and marks done from 60', () => {
    const id = hw.tasks[0].id;
    let h = recordAttempt(hw, id, 40, '你');
    expect(h.tasks[0]).toMatchObject({ best: 40, done: false, lastSpoken: '你' });
    h = recordAttempt(h, id, 90, '你好');
    h = recordAttempt(h, id, 70, '你好');
    expect(h.tasks[0]).toMatchObject({ best: 90, done: true });
    expect(progress(h)).toEqual({ done: 1, total: 2, allDone: false });
  });
});

describe('shouldAutoAssign', () => {
  it('assigns when online and there is no homework', () => {
    expect(shouldAutoAssign({ homework: null, online: true, now: NOW })).toBe(true);
  });
  it('never assigns offline', () => {
    expect(shouldAutoAssign({ homework: null, online: false, now: NOW })).toBe(false);
  });
  it('keeps today\'s homework', () => {
    expect(shouldAutoAssign({ homework: { createdAt: NOW - 3600_000, tasks: [] }, online: true, now: NOW })).toBe(false);
  });
  it('assigns new homework on a new day', () => {
    expect(shouldAutoAssign({ homework: { createdAt: NOW - 26 * 3600_000, tasks: [] }, online: true, now: NOW })).toBe(true);
  });
});
