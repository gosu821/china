// Data written by earlier releases must still be there after an update.
// If this fails, the change would wipe learners' data: convert it instead of renaming or dropping keys.
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

const saved = {
  level: 2,
  notebook: [{ hanzi: '米饭', pinyin: 'mǐfàn', meaning: 'cơm', box: 3, due: 9e15, addedAt: 1, updatedAt: 1 }],
  chat: [{ role: 'user', hanzi: '我吃米饭', at: 1 }],
  settings: { apiKey: 'sk-mine', model: 'my-model', pinyinMode: 'none', pinyinV2: true },
  'quiz:2': { idx: 3, answers: { 0: 'x' } },
  aiMemory: 'Tên An.',
  topic: 'Ăn uống'
};

describe('data survives an app update', () => {
  it('keeps everything an earlier release stored', () => {
    for (const [k, v] of Object.entries(saved)) localStorage.setItem(`hnn:${k}`, JSON.stringify(v));
    render(<App words={[{ level: 1, hanzi: '我', pinyin: 'wǒ', meaning: 'tôi' }]} />);
    const read = (k) => JSON.parse(localStorage.getItem(`hnn:${k}`));
    for (const [k, v] of Object.entries(saved)) {
      if (k === 'settings') expect(read(k)).toMatchObject(v);
      else expect(read(k)).toEqual(v);
    }
    fireEvent.click(screen.getByRole('tab', { name: /Bài học/ }));
    fireEvent.click(screen.getByRole('button', { name: /^Sổ chữ/ }));
    expect(screen.getByText('米饭')).toBeInTheDocument();
  });
});
