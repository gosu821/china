import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import App from './App';
import { streak, lastSevenDays } from './lib/streak';

const words = [{ level: 1, lesson: 1, hanzi: '你好', pinyin: 'nǐ hǎo', meaning: 'Xin chào' }];
const nav = () => screen.getByRole('tablist');
const tab = (name) => fireEvent.click(within(nav()).getByRole('tab', { name: new RegExp(name) }));

beforeEach(() => {
  localStorage.clear();
  window.location.hash = '';
});

describe('shell like the English app', () => {
  it('opens on Hôm nay with four sections', () => {
    render(<App words={words} />);
    expect(within(nav()).getAllByRole('tab').map((t) => t.textContent.replace(/\d+$/, ''))).toEqual(['Hôm nay', 'Bài học', 'Nói với AI', 'Cài đặt']);
    expect(screen.getByRole('region', { name: 'Chuỗi ngày học' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^Bắt đầu:/ })).toBeInTheDocument();
  });

  it('lists the study areas under Bài học and goes into one and back', () => {
    render(<App words={words} />);
    tab('Bài học');
    for (const name of ['Sổ chữ', 'Từ vựng', 'Nghe', 'Đọc', 'Quiz']) expect(screen.getByRole('button', { name: new RegExp(`^${name}`) })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /^Sổ chữ/ }));
    expect(window.location.hash).toBe('#/bai/so-chu');
    fireEvent.click(screen.getByRole('button', { name: 'Quay lại Bài học' }));
    expect(screen.getByRole('button', { name: /^Quiz/ })).toBeInTheDocument();
  });

  it('ticks today tasks and counts the streak once the learner does something', async () => {
    localStorage.setItem('hnn:chat', JSON.stringify([{ role: 'user', hanzi: '你好', at: Date.now() }]));
    render(<App words={words} />);
    expect(screen.getByRole('button', { name: /Nói với AI.*Đã xong/ })).toBeInTheDocument();
    tab('Bài học');
    fireEvent.click(screen.getByRole('button', { name: /^Từ vựng/ }));
    fireEvent.click(await screen.findByRole('button', { name: /Lưu vào sổ/ }));
    tab('Hôm nay');
    expect(within(screen.getByRole('region', { name: 'Chuỗi ngày học' })).getByText('1 ngày')).toBeInTheDocument();
  });
});

describe('streak', () => {
  it('counts consecutive days ending today or yesterday', () => {
    expect(streak(['2026-01-01', '2026-01-02', '2026-01-03'], '2026-01-03')).toBe(3);
    expect(streak(['2026-01-01', '2026-01-02'], '2026-01-03')).toBe(2);
    expect(streak(['2026-01-01'], '2026-01-05')).toBe(0);
    expect(lastSevenDays('2026-01-03')).toHaveLength(7);
    expect(lastSevenDays('2026-01-03')[0]).toBe('2025-12-28');
  });
});
