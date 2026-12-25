import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import App from '../App';

const words = [
  { level: 1, lesson: 1, hanzi: '你好', pinyin: 'nǐ hǎo', meaning: 'Xin chào', example: { hanzi: '你好！', vi: 'Chào bạn!' } },
  { level: 1, lesson: 2, hanzi: '吃', pinyin: 'chī', meaning: 'Ăn', example: { hanzi: '我吃饭。', vi: 'Tôi ăn cơm.' } },
  { level: 1, lesson: 2, hanzi: '饭', pinyin: 'fàn', meaning: 'Cơm', example: { hanzi: '吃饭了吗？', vi: 'Ăn cơm chưa?' } },
  { level: 1, lesson: 3, hanzi: '茶', pinyin: 'chá', meaning: 'Trà', example: { hanzi: '我喝茶。', vi: 'Tôi uống trà.' } }
];
const hanziOf = (el) => Array.from(el.textContent).filter((c) => /\p{Script=Han}/u.test(c)).join('');

beforeEach(() => {
  localStorage.clear();
  window.location.hash = '';
});

const open = (name) => {
  fireEvent.click(screen.getByRole('tab', { name: /Bài học/ }));
  fireEvent.click(screen.getByRole('button', { name: new RegExp(`^${name}`) }));
};

describe('Vocab tab', () => {
  it('shows flashcards of the level and moves to the next word', async () => {
    render(<App words={words} />);
    open('Từ vựng');
    const card = await screen.findByTestId('flashcard');
    expect(within(card).getByText('Xin chào')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Từ tiếp/ }));
    expect(within(screen.getByTestId('flashcard')).getByText('Ăn')).toBeInTheDocument();
  });

  it('filters by lesson', async () => {
    render(<App words={words} />);
    open('Từ vựng');
    fireEvent.change(await screen.findByLabelText('Bài'), { target: { value: '3' } });
    expect(within(screen.getByTestId('flashcard')).getByText('Trà')).toBeInTheDocument();
  });
});

describe('Listen tab', () => {
  it('plays a sentence, checks the chosen meaning, then shows it to shadow', async () => {
    render(<App words={words} />);
    open('Nghe');
    const box = await screen.findByTestId('listen');
    const options = within(box).getAllByRole('button', { name: /^Đáp án/ });
    expect(options.length).toBe(4);
    const right = options.find((b) => b.dataset.correct === 'true');
    fireEvent.click(right);
    expect(within(box).getByText(/Đúng rồi/)).toBeInTheDocument();
    expect(within(box).getByRole('button', { name: /Đọc lại để chấm/ })).toBeInTheDocument();
  });
});

describe('Read tab', () => {
  it('lists HSK texts and opens one with its lines', async () => {
    render(<App words={words} />);
    open('Đọc');
    fireEvent.click(await screen.findByRole('button', { name: /课文1: AI小语，你好！/ }));
    const reader = await screen.findByTestId('reader');
    expect(hanziOf(reader)).toContain('王老师你好');
  });
});

describe('Quiz tab', () => {
  it('asks fill-in-the-blank questions and counts correct answers', async () => {
    render(<App words={words} />);
    open('Quiz');
    const quiz = await screen.findByTestId('quiz');
    const right = within(quiz)
      .getAllByRole('button', { name: /^Chọn/ })
      .find((b) => b.dataset.correct === 'true');
    fireEvent.click(right);
    expect(within(quiz).getByText(/Đúng/)).toBeInTheDocument();
    expect(within(quiz).getByText(/Điểm: 1/)).toBeInTheDocument();
  });
});

describe('Quiz progress', () => {
  it('keeps score and answers after the app reloads', async () => {
    const first = render(<App words={words} />);
    open('Quiz');
    let quiz = await screen.findByTestId('quiz');
    const right = within(quiz).getAllByRole('button', { name: /^Chọn/ }).find((b) => b.dataset.correct === 'true');
    fireEvent.click(right);
    first.unmount();

    render(<App words={words} />);
    open('Quiz');
    quiz = await screen.findByTestId('quiz');
    expect(within(quiz).getByText(/Điểm: 1/)).toBeInTheDocument();
    expect(within(quiz).getByText(/Đúng/)).toBeInTheDocument();
  });

  it('can restart the quiz from zero', async () => {
    render(<App words={words} />);
    open('Quiz');
    const quiz = await screen.findByTestId('quiz');
    fireEvent.click(within(quiz).getAllByRole('button', { name: /^Chọn/ }).find((b) => b.dataset.correct === 'true'));
    fireEvent.click(within(quiz).getByRole('button', { name: /Làm lại/ }));
    expect(within(quiz).getByText(/Điểm: 0/)).toBeInTheDocument();
  });
});

describe('Pinyin in quiz', () => {
  it('shows pinyin for the quiz sentence', async () => {
    render(<App words={words} />);
    open('Quiz');
    const quiz = await screen.findByTestId('quiz');
    expect(within(quiz).getByTestId('pinyin-line').textContent).toMatch(/[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/);
  });
});

describe('Pinyin table', () => {
  it('lists syllables of the level and shows example words when tapped', async () => {
    render(<App words={words} />);
    open('Từ vựng');
    fireEvent.click(await screen.findByRole('button', { name: 'Phiên âm' }));
    fireEvent.click(screen.getByRole('button', { name: 'cha' }));
    const detail = screen.getByTestId('syllable-detail');
    expect(within(detail).getByText('茶')).toBeInTheDocument();
    expect(within(detail).getByText(/Trà/)).toBeInTheDocument();
  });
});

describe('Daily words', () => {
  it('shows new words for today and keeps the same ones after a reload', async () => {
    const first = render(<App words={words} />);
    open('Từ vựng');
    fireEvent.click(await screen.findByRole('button', { name: 'Mới hôm nay' }));
    expect(screen.getByText('你好')).toBeInTheDocument();
    first.unmount();
    render(<App words={words} />);
    open('Từ vựng');
    fireEvent.click(await screen.findByRole('button', { name: 'Mới hôm nay' }));
    expect(screen.getByText('你好')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Lưu tất cả/ }));
    expect(JSON.parse(localStorage.getItem('hnn:notebook'))).toHaveLength(4);
  });

  it('asks the AI for new words above the local levels', async () => {
    localStorage.setItem('hnn:level', '7');
    const ai = async () => JSON.stringify({ words: [{ word: '环境', pinyin: 'huánjìng', vi: 'môi trường' }] });
    render(<App words={words} ai={ai} />);
    open('Từ vựng');
    fireEvent.click(await screen.findByRole('button', { name: 'Mới hôm nay' }));
    expect(await screen.findByText('环境')).toBeInTheDocument();
  });
});
