import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Sentence from './Sentence';
import { buildDict } from '../lib/vocab';

const dict = buildDict([
  { level: 1, hanzi: '你好', pinyin: 'nǐ hǎo', meaning: 'Xin chào' },
  { level: 3, hanzi: '早饭', pinyin: 'zǎofàn', meaning: 'Bữa sáng' }
]);

describe('Sentence', () => {
  it('shows pinyin above every char in "all" mode', () => {
    render(<Sentence text="你好" dict={dict} newChars={[]} pinyinMode="all" />);
    expect(screen.getByText('nǐ')).toBeInTheDocument();
    expect(screen.getByText('hǎo')).toBeInTheDocument();
  });

  it('shows pinyin only above new chars in "new" mode', () => {
    render(<Sentence text="你好早饭" dict={dict} newChars={['早', '饭']} pinyinMode="new" />);
    expect(screen.queryByText('nǐ')).toBeNull();
    expect(screen.getByText('zǎo')).toBeInTheDocument();
  });

  it('hides all pinyin in "none" mode', () => {
    render(<Sentence text="早饭" dict={dict} newChars={['早', '饭']} pinyinMode="none" />);
    expect(screen.queryByText('zǎo')).toBeNull();
  });

  it('marks new chars so they stand out', () => {
    render(<Sentence text="你好早饭" dict={dict} newChars={['早', '饭']} pinyinMode="all" />);
    const word = screen.getByRole('button', { name: /早饭/ });
    expect(word).toHaveAttribute('data-new', 'true');
    expect(screen.getByRole('button', { name: /你好/ })).toHaveAttribute('data-new', 'false');
  });

  it('calls onTap with the word and its dictionary entry', () => {
    const onTap = vi.fn();
    render(<Sentence text="你好早饭" dict={dict} newChars={[]} pinyinMode="all" onTap={onTap} />);
    fireEvent.click(screen.getByRole('button', { name: /早饭/ }));
    expect(onTap).toHaveBeenCalledWith(expect.objectContaining({ text: '早饭', entry: expect.objectContaining({ meaning: 'Bữa sáng' }) }));
  });

  it('colors chars by pronunciation status when given', () => {
    const statuses = ['ok', 'tone'];
    render(<Sentence text="早饭" dict={dict} newChars={[]} pinyinMode="all" statuses={statuses} />);
    expect(screen.getByText('早')).toHaveAttribute('data-status', 'ok');
    expect(screen.getByText('饭')).toHaveAttribute('data-status', 'tone');
  });
});
