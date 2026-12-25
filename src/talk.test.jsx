import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import App from './App';

const words = [{ level: 1, lesson: 1, hanzi: '你好', pinyin: 'nǐ hǎo', meaning: 'Xin chào' }];

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem('hnn:settings', JSON.stringify({ freeAi: false }));
  window.location.hash = '#/noi';
});

describe('Talk section, like the English app', () => {
  it('first asks how you want to talk', () => {
    render(<App words={words} />);
    expect(screen.getByRole('button', { name: /^Nói tự do/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^Bài tập về nhà/ })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Đóng vai/ })).toBeInTheDocument();
    expect(screen.queryByTestId('chat')).toBeNull();
  });

  it('opens a role play on the chosen topic, with a big talk button, and goes back', () => {
    render(<App words={words} />);
    fireEvent.click(screen.getByRole('button', { name: 'Ăn uống' }));
    expect(window.location.hash).toBe('#/noi/chat');
    expect(screen.getByTestId('chat')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Ăn uống/ })).toBeInTheDocument();
    const dock = screen.getByTestId('talk-dock');
    expect(within(dock).getByRole('button', { name: 'Bấm để nói' })).toHaveClass('mic-big');
    expect(within(dock).getByRole('status')).toHaveTextContent('Bấm rồi nói');
    fireEvent.click(screen.getByRole('button', { name: 'Quay lại' }));
    expect(screen.getByRole('button', { name: /^Nói tự do/ })).toBeInTheDocument();
  });

  it('can turn the reading voice off from the conversation', () => {
    window.location.hash = '#/noi/chat';
    render(<App words={words} />);
    fireEvent.click(screen.getByRole('button', { name: 'AI đọc to câu trả lời' }));
    expect(JSON.parse(localStorage.getItem('hnn:settings')).autoSpeak).toBe(false);
  });

  it('goes straight to homework from the list', () => {
    render(<App words={words} />);
    fireEvent.click(screen.getByRole('button', { name: /^Bài tập về nhà/ }));
    expect(screen.queryByTestId('chat')).toBeNull();
  });
});
