import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor, within, act } from '@testing-library/react';
import App from './App';

const words = [
  { level: 1, lesson: 1, hanzi: '你好', pinyin: 'nǐ hǎo', meaning: 'Xin chào', example: { hanzi: '你好！', vi: 'Chào!' } },
  { level: 1, lesson: 2, hanzi: '吃', pinyin: 'chī', meaning: 'Ăn', example: { hanzi: '我吃饭。', vi: 'Tôi ăn cơm.' } },
  { level: 1, lesson: 2, hanzi: '饭', pinyin: 'fàn', meaning: 'Cơm', example: { hanzi: '吃饭。', vi: 'Ăn cơm.' } }
];

const hanziOf = (el) => Array.from(el.textContent).filter((c) => /\p{Script=Han}/u.test(c)).join('');

const chatJson = {
  topic: 'Ăn uống',
  userVi: 'Tôi ăn cơm.',
  reply: { hanzi: '你吃什么了？', vi: 'Bạn ăn gì rồi?' },
  correction: { hanzi: '我吃饭了。', vi: 'Tôi ăn cơm rồi.', note: 'Thêm 了 để nói việc đã xong.' },
  newWords: [{ word: '什么', pinyin: 'shénme', vi: 'cái gì' }],
  suggestions: [{ hanzi: '我吃了米饭。', vi: 'Tôi ăn cơm rồi.' }]
};
const teachJson = { hanzi: '我想喝奶茶', vi: 'Tôi muốn uống trà sữa', words: [{ word: '奶茶', pinyin: 'nǎichá', vi: 'trà sữa' }], note: '' };
const topicJson = {
  topic: 'Ăn uống',
  words: [
    { word: '米饭', pinyin: 'mǐfàn', vi: 'cơm', example: '我要米饭。', exampleVi: 'Tôi muốn cơm.' },
    { word: '面条', pinyin: 'miàntiáo', vi: 'mì', example: '我喜欢面条。', exampleVi: 'Tôi thích mì.' }
  ]
};

const homeworkJson = {
  title: 'Luyện nói về ăn uống',
  tasks: [
    { type: 'repeat', prompt: 'Đọc to câu này', hanzi: '我喜欢吃米饭。', vi: 'Tôi thích ăn cơm.' },
    { type: 'translate', prompt: 'Tôi muốn một bát mì', hanzi: '我要一碗面条。', vi: 'Tôi muốn một bát mì' },
    { type: 'answer', prompt: 'Trả lời câu hỏi', question: '你早饭吃什么？', hanzi: '我早饭吃包子。', vi: 'Bữa sáng tôi ăn bánh bao.' }
  ]
};

const fakeAi = () =>
  vi.fn(async (messages) => {
    const sys = messages[0].content;
    if (sys.includes('hồ sơ ngắn')) return JSON.stringify({ memory: 'Là giáo viên, thích trà.' });
    if (sys.includes('giao bài tập về nhà')) return JSON.stringify(homeworkJson);
    if (sys.includes('chưa biết nói')) return JSON.stringify(teachJson);
    if (sys.includes('Soạn')) return '```json\n' + JSON.stringify(topicJson) + '\n```';
    return JSON.stringify(chatJson);
  });

beforeEach(() => localStorage.clear());

const sendText = (text) => {
  fireEvent.change(screen.getByPlaceholderText(/Gõ/), { target: { value: text } });
  fireEvent.click(screen.getByRole('button', { name: 'Gửi' }));
};

beforeEach(() => {
  window.location.hash = '#/noi/chat';
});
const openStudy = (name) => {
  fireEvent.click(screen.getByRole('tab', { name: /Bài học/ }));
  fireEvent.click(screen.getByRole('button', { name: new RegExp(`^${name}`) }));
};

describe('Speak tab', () => {
  it('opens on the speak tab with a greeting', () => {
    render(<App ai={fakeAi()} words={words} />);
    expect(screen.getByRole('tab', { name: /Nói/, selected: true })).toBeInTheDocument();
    expect(screen.getByTestId('chat')).toBeInTheDocument();
  });

  it('sends a Chinese message and shows the AI reply with translation and correction', async () => {
    const ai = fakeAi();
    render(<App ai={ai} words={words} />);
    sendText('我吃饭');
    const chat = screen.getByTestId('chat');
    await waitFor(() => expect(screen.getByText('Bạn ăn gì rồi?')).toBeInTheDocument());
    expect(hanziOf(chat)).toContain('我吃饭');
    expect(hanziOf(chat)).toContain('你吃什么了');
    expect(screen.getByText(/Thêm 了 để nói việc đã xong/)).toBeInTheDocument();
    const lastCall = ai.mock.calls[0][0];
    expect(lastCall.at(-1)).toEqual({ role: 'user', content: '我吃饭' });
  });

  it('Vietnamese mode: teaches the sentence, then sends it into the chat', async () => {
    const ai = fakeAi();
    render(<App ai={ai} words={words} />);
    fireEvent.click(screen.getByRole('button', { name: /Nói Việt/ }));
    sendText('Tôi muốn uống trà sữa');
    const card = await screen.findByTestId('teach-card');
    expect(hanziOf(card).startsWith('我想喝奶茶')).toBe(true);
    expect(within(card).getByText('Tôi muốn uống trà sữa')).toBeInTheDocument();
    fireEvent.click(within(card).getByRole('button', { name: /Gửi câu này/ }));
    await waitFor(() => expect(screen.queryByTestId('teach-card')).toBeNull());
    await waitFor(() => expect(screen.getByText('Bạn ăn gì rồi?')).toBeInTheDocument());
    const chatCall = ai.mock.calls.find((c) => !c[0][0].content.includes('chưa biết nói'));
    expect(chatCall[0].at(-1)).toEqual({ role: 'user', content: '我想喝奶茶' });
  });

  it('opens a topic word pack when the AI detects a topic, and saves all to the notebook', async () => {
    render(<App ai={fakeAi()} words={words} />);
    sendText('我吃饭');
    const pack = await screen.findByTestId('topic-pack');
    expect(within(pack).getByText(/Ăn uống/)).toBeInTheDocument();
    await waitFor(() => expect(hanziOf(pack)).toContain('米饭'));
    expect(hanziOf(pack)).toContain('面条');
    fireEvent.click(within(pack).getByRole('button', { name: /Lưu tất cả/ }));
    expect(screen.getByRole('tab', { name: /Bài học/ })).toHaveTextContent('2');
  });

  it('chats with the built-in partner when no API is set up', async () => {
    localStorage.setItem('hnn:settings', JSON.stringify({ freeAi: false }));
    render(<App words={words} />);
    expect(screen.getByText(/Chế độ không cần API/)).toBeInTheDocument();
    sendText('我喜欢喝茶');
    const chat = screen.getByTestId('chat');
    await waitFor(() => expect(hanziOf(chat)).toContain('你喜欢喝什么'));
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(screen.queryByText(/Chưa cài AI/)).toBeNull();
  });

  it('teaches a known Vietnamese sentence without an API', async () => {
    localStorage.setItem('hnn:settings', JSON.stringify({ freeAi: false }));
    render(<App words={words} />);
    fireEvent.click(screen.getByRole('button', { name: /Nói Việt/ }));
    sendText('Tôi muốn uống trà');
    const card = await screen.findByTestId('teach-card');
    expect(hanziOf(card).startsWith('我想喝茶')).toBe(true);
  });

  it('says so when a Vietnamese sentence needs the AI', async () => {
    localStorage.setItem('hnn:settings', JSON.stringify({ freeAi: false }));
    render(<App words={words} />);
    fireEvent.click(screen.getByRole('button', { name: /Nói Việt/ }));
    sendText('Con mèo nhà hàng xóm trèo cây');
    expect(await screen.findByText(/Câu này chưa có trong mẫu sẵn/)).toBeInTheDocument();
  });

  it('opens the word card when tapping a word in the reply, and can save it', async () => {
    render(<App ai={fakeAi()} words={words} />);
    sendText('我吃饭');
    await screen.findByText('Bạn ăn gì rồi?');
    const chat = screen.getByTestId('chat');
    fireEvent.click(within(chat).getAllByRole('button', { name: '什么' })[0]);
    const card = await screen.findByTestId('word-card');
    expect(within(card).getByText('cái gì')).toBeInTheDocument();
    fireEvent.click(within(card).getByRole('button', { name: /Lưu vào sổ/ }));
    expect(screen.getByRole('tab', { name: /Bài học/ })).toHaveTextContent('1');
  });
});

describe('HSK level', () => {
  it('lets the user pick HSK 1-9 or free mode and sends it to the AI', async () => {
    const ai = fakeAi();
    render(<App ai={ai} words={words} />);
    fireEvent.change(screen.getByLabelText('Cấp độ'), { target: { value: 'free' } });
    sendText('你好');
    await waitFor(() => expect(ai).toHaveBeenCalled());
    expect(ai.mock.calls[0][0][0].content).toMatch(/không giới hạn/);
  });
});

describe('Settings', () => {
  it('fills base URL and model from a preset and keeps a custom API key', async () => {
    render(<App words={words} />);
    fireEvent.click(screen.getByRole('tab', { name: /Cài đặt/ }));
    const dlg = screen.getByRole('main');
    fireEvent.change(within(dlg).getByLabelText('Nhà cung cấp'), { target: { value: 'openai' } });
    expect(within(dlg).getByLabelText('Base URL')).toHaveValue('https://api.openai.com/v1');
    fireEvent.change(within(dlg).getByLabelText('Base URL'), { target: { value: 'https://my-agent.example/v1' } });
    fireEvent.change(within(dlg).getByLabelText('API Key'), { target: { value: 'sk-test' } });
    fireEvent.change(within(dlg).getByLabelText('Model'), { target: { value: 'my-agent' } });
    fireEvent.click(within(dlg).getByRole('button', { name: 'Lưu' }));
    const saved = JSON.parse(localStorage.getItem('hnn:settings'));
    expect(saved.baseUrl).toBe('https://my-agent.example/v1');
    expect(saved.apiKey).toBe('sk-test');
    expect(saved.model).toBe('my-agent');
  });

  it('fills Command Code base URL and picks a model from the fetched list', async () => {
    const fetchMock = vi.fn(async () => ({
      ok: true,
      status: 200,
      json: async () => ({
        data: [
          { id: 'claude-sonnet-4-6', name: 'Claude Sonnet 4.6', supported_endpoints: ['/messages'] },
          { id: 'deepseek/deepseek-v4-flash', name: 'DeepSeek V4 Flash', supported_endpoints: ['/chat/completions'] }
        ]
      })
    }));
    const origFetch = globalThis.fetch;
    globalThis.fetch = fetchMock;
    try {
      render(<App words={words} />);
      fireEvent.click(screen.getByRole('tab', { name: /Cài đặt/ }));
      const dlg = screen.getByRole('main');
      fireEvent.change(within(dlg).getByLabelText('Nhà cung cấp'), { target: { value: 'commandcode' } });
      expect(within(dlg).getByLabelText('Base URL')).toHaveValue('https://api.commandcode.ai/provider/v1');
      fireEvent.click(within(dlg).getByRole('button', { name: /Tải danh sách model/ }));
      const picker = await within(dlg).findByLabelText('Chọn model từ danh sách');
      fireEvent.change(within(dlg).getByLabelText('Lọc model'), { target: { value: 'claude' } });
      expect(Array.from(picker.options).map((o) => o.value).filter(Boolean)).toEqual(['claude-sonnet-4-6']);
      fireEvent.change(picker, { target: { value: 'claude-sonnet-4-6' } });
      expect(within(dlg).getByLabelText('Model')).toHaveValue('claude-sonnet-4-6');
    } finally {
      globalThis.fetch = origFetch;
    }
  });
});

describe('Notebook', () => {
  it('reviews due words: remembered moves the word out of today', async () => {
    localStorage.setItem(
      'hnn:notebook',
      JSON.stringify([{ hanzi: '米饭', pinyin: 'mǐfàn', meaning: 'cơm', box: 0, due: 0, addedAt: 0 }])
    );
    render(<App ai={fakeAi()} words={words} />);
    openStudy('Sổ chữ');
    expect(screen.getByText(/1 từ cần ôn/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Bắt đầu ôn/ }));
    fireEvent.click(screen.getByRole('button', { name: /Xem nghĩa/ }));
    expect(screen.getByText('cơm')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Nhớ/ }));
    expect(screen.getByText(/0 từ cần ôn/)).toBeInTheDocument();
  });
});

describe('Homework', () => {
  it('assigns speaking homework when opened online with none for today', async () => {
    const ai = fakeAi();
    render(<App ai={ai} words={words} />);
    fireEvent.click(screen.getByRole('button', { name: /Bài tập về nhà/ }));
    const panel = await screen.findByTestId('homework');
    await waitFor(() => expect(within(panel).getByText('Luyện nói về ăn uống')).toBeInTheDocument());
    expect(within(panel).getByText(/0\/3/)).toBeInTheDocument();
    expect(ai.mock.calls[0][0][0].content).toContain('giao bài tập về nhà');
  });

  it('hides the answer of a translate task until asked', async () => {
    render(<App ai={fakeAi()} words={words} />);
    fireEvent.click(screen.getByRole('button', { name: /Bài tập về nhà/ }));
    const panel = await screen.findByTestId('homework');
    const task = await within(panel).findByTestId('task-translate');
    expect(within(task).getByText('Tôi muốn một bát mì')).toBeInTheDocument();
    expect(hanziOf(task)).not.toContain('我要一碗面条');
    fireEvent.click(within(task).getByRole('button', { name: /Xem đáp án/ }));
    expect(hanziOf(task)).toContain('我要一碗面条');
  });

  it('shows the question for answer tasks', async () => {
    render(<App ai={fakeAi()} words={words} />);
    fireEvent.click(screen.getByRole('button', { name: /Bài tập về nhà/ }));
    const task = await screen.findByTestId('task-answer');
    expect(hanziOf(task)).toContain('你早饭吃什么');
    expect(hanziOf(task)).not.toContain('我早饭吃包子');
  });

  it('auto-assigns in the background after 4 messages today', async () => {
    const ai = fakeAi();
    render(<App ai={ai} words={words} />);
    for (const t of ['你好', '我吃饭', '我喜欢米饭', '谢谢']) {
      sendText(t);
      await waitFor(() => expect(screen.getByRole('button', { name: 'Gửi' })).toBeInTheDocument());
      await waitFor(() => expect(screen.queryByText(/đang trả lời/)).toBeNull());
    }
    await waitFor(() => expect(ai.mock.calls.some((c) => c[0][0].content.includes('giao bài tập về nhà'))).toBe(true));
    await waitFor(() => expect(screen.getByRole('button', { name: /Bài tập về nhà/ })).toHaveTextContent('0/3'));
  });

  it('does not assign when offline and says so', async () => {
    const spy = vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(false);
    const ai = fakeAi();
    render(<App ai={ai} words={words} />);
    fireEvent.click(screen.getByRole('button', { name: /Bài tập về nhà/ }));
    expect(await screen.findByText(/Đang offline/)).toBeInTheDocument();
    expect(ai).not.toHaveBeenCalled();
    spy.mockRestore();
  });
});

describe('AI memory', () => {
  const chatOnce = async (t) => {
    sendText(t);
    await waitFor(() => expect(screen.queryByText(/đang trả lời/)).toBeNull());
  };

  it('updates the learner profile every 6 messages and uses it in later chats', async () => {
    const ai = fakeAi();
    render(<App ai={ai} words={words} />);
    for (const t of ['一', '二', '三', '四', '五', '六']) await chatOnce(t);
    await waitFor(() => expect(JSON.parse(localStorage.getItem('hnn:aiMemory'))).toBe('Là giáo viên, thích trà.'));
    await chatOnce('七');
    const chatCalls = ai.mock.calls.filter((c) => c[0][0].content.includes('小语'));
    expect(chatCalls.at(-1)[0][0].content).toContain('Là giáo viên, thích trà.');
  });

  it('starts counting again after a new conversation', async () => {
    localStorage.setItem('hnn:memoryAt', JSON.stringify(6));
    const ai = fakeAi();
    render(<App ai={ai} words={words} />);
    fireEvent.click(screen.getByRole('button', { name: 'Cuộc trò chuyện mới' }));
    for (const t of ['一', '二', '三', '四', '五', '六']) await chatOnce(t);
    await waitFor(() => expect(ai.mock.calls.some((c) => c[0][0].content.includes('hồ sơ ngắn'))).toBe(true));
  });

  it('lets the learner see and edit the profile in settings', () => {
    localStorage.setItem('hnn:aiMemory', JSON.stringify('Tên An.'));
    render(<App words={words} />);
    fireEvent.click(screen.getByRole('tab', { name: /Cài đặt/ }));
    const box = screen.getByLabelText('AI nhớ về bạn');
    expect(box).toHaveValue('Tên An.');
    fireEvent.change(box, { target: { value: 'Tên Bình.' } });
    fireEvent.click(screen.getByRole('button', { name: 'Lưu' }));
    expect(JSON.parse(localStorage.getItem('hnn:aiMemory'))).toBe('Tên Bình.');
  });
});

describe('Backup', () => {
  it('restores pasted backup text from settings', () => {
    render(<App words={words} />);
    fireEvent.click(screen.getByRole('tab', { name: /Cài đặt/ }));
    const text = JSON.stringify({ app: 'han-ngu-noi', version: 1, data: { notebook: [{ hanzi: '面条', box: 0, due: 0 }] } });
    fireEvent.change(screen.getByLabelText('Dán dữ liệu sao lưu'), { target: { value: text } });
    fireEvent.click(screen.getByRole('button', { name: 'Khôi phục' }));
    expect(JSON.parse(localStorage.getItem('hnn:notebook'))[0].hanzi).toBe('面条');
    expect(screen.getByText(/Đã khôi phục/)).toBeInTheDocument();
  });

  it('shows an error for bad backup text', () => {
    render(<App words={words} />);
    fireEvent.click(screen.getByRole('tab', { name: /Cài đặt/ }));
    fireEvent.change(screen.getByLabelText('Dán dữ liệu sao lưu'), { target: { value: 'abc' } });
    fireEvent.click(screen.getByRole('button', { name: 'Khôi phục' }));
    expect(screen.getByText(/không hợp lệ/)).toBeInTheDocument();
  });

  it('copies a backup without API keys', async () => {
    localStorage.setItem('hnn:settings', JSON.stringify({ apiKey: 'sk-secret', model: 'm' }));
    const writes = [];
    Object.assign(navigator, { clipboard: { writeText: async (t) => writes.push(t) } });
    render(<App words={words} />);
    fireEvent.click(screen.getByRole('tab', { name: /Cài đặt/ }));
    fireEvent.click(screen.getByRole('button', { name: /Copy sao lưu/ }));
    await waitFor(() => expect(writes).toHaveLength(1));
    expect(writes[0]).toContain('han-ngu-noi');
    expect(writes[0]).not.toContain('sk-secret');
  });
});

describe('Install app', () => {
  it('shows an install button when the browser offers install, and calls the prompt', async () => {
    render(<App words={words} />);
    expect(screen.queryByRole('button', { name: /Cài app/ })).toBeNull();
    const prompt = vi.fn(async () => {});
    const ev = new Event('beforeinstallprompt');
    ev.prompt = prompt;
    ev.userChoice = Promise.resolve({ outcome: 'accepted' });
    await act(async () => window.dispatchEvent(ev));
    fireEvent.click(screen.getByRole('button', { name: /Cài app/ }));
    expect(prompt).toHaveBeenCalled();
    await waitFor(() => expect(screen.queryByRole('button', { name: /Cài app/ })).toBeNull());
  });
});

describe('No sync, data stays on the device', () => {
  it('has no sync or account section in settings', () => {
    render(<App words={words} />);
    fireEvent.click(screen.getByRole('tab', { name: /Cài đặt/ }));
    expect(screen.queryByText(/Đồng bộ|GitHub|Đăng xuất/)).not.toBeInTheDocument();
  });

  it('erases a GitHub token saved by the old sync', () => {
    localStorage.setItem('hnn:settings', JSON.stringify({ syncToken: 'ghp_old', syncGistId: 'g1', apiKey: 'k' }));
    render(<App words={words} />);
    const saved = localStorage.getItem('hnn:settings');
    expect(saved).not.toContain('ghp_old');
    expect(JSON.parse(saved).apiKey).toBe('k');
  });
});

describe('Pinyin on every Chinese sentence', () => {
  it('shows pinyin over every char of the AI reply by default, known chars too', async () => {
    render(<App ai={fakeAi()} words={words} />);
    sendText('我吃饭');
    await screen.findByText('Bạn ăn gì rồi?');
    const chat = screen.getByTestId('chat');
    // 你 and 吃 are known HSK 1 words: still get pinyin
    expect(within(chat).getAllByText('nǐ').length).toBeGreaterThan(0);
    expect(within(chat).getAllByText('chī').length).toBeGreaterThan(0);
  });

  it('shows pinyin over each char of the learner message, like the AI reply', async () => {
    render(<App ai={fakeAi()} words={words} />);
    sendText('我吃饭');
    await screen.findByText('Bạn ăn gì rồi?');
    const mine = screen.getAllByTestId('user-msg').at(-1);
    expect(within(mine).getByText('wǒ')).toBeInTheDocument();
    expect(within(mine).getByText('chī')).toBeInTheDocument();
    expect(within(mine).getByText('fàn')).toBeInTheDocument();
  });

  it('shows the Vietnamese meaning of the learner message from the AI reply', async () => {
    render(<App ai={fakeAi()} words={words} />);
    sendText('我吃饭');
    await screen.findByText('Bạn ăn gì rồi?');
    const mine = screen.getAllByTestId('user-msg').at(-1);
    expect(within(mine).getByText('Tôi ăn cơm.')).toBeInTheDocument();
  });

  it('lets the learner tap words in their own message to open the word card', async () => {
    render(<App ai={fakeAi()} words={words} />);
    sendText('我吃饭');
    await screen.findByText('Bạn ăn gì rồi?');
    const mine = screen.getAllByTestId('user-msg').at(-1);
    fireEvent.click(within(mine).getByRole('button', { name: '吃' }));
    expect(within(await screen.findByTestId('word-card')).getByText('Ăn')).toBeInTheDocument();
  });

  it('uses the Vietnamese the learner typed as the meaning in Vietnamese mode', async () => {
    render(<App ai={fakeAi()} words={words} />);
    fireEvent.click(screen.getByRole('button', { name: /Nói Việt/ }));
    sendText('Tôi muốn uống trà sữa');
    const card = await screen.findByTestId('teach-card');
    fireEvent.click(within(card).getByRole('button', { name: /Gửi câu này/ }));
    await screen.findByText('Bạn ăn gì rồi?');
    const mine = screen.getAllByTestId('user-msg').at(-1);
    expect(within(mine).getByText(/Tôi muốn uống trà sữa/)).toBeInTheDocument();
  });

  it('shows pinyin on reply suggestions', async () => {
    render(<App ai={fakeAi()} words={words} />);
    sendText('我吃饭');
    await screen.findByText('Bạn ăn gì rồi?');
    expect(within(screen.getByTestId('chat')).getByText('wǒ chī le mǐ fàn 。')).toBeInTheDocument();
  });

  it('turns on pinyin for everything for learners who still had the old default', () => {
    localStorage.setItem('hnn:settings', JSON.stringify({ pinyinMode: 'new' }));
    render(<App words={words} />);
    fireEvent.click(screen.getByRole('tab', { name: /Cài đặt/ }));
    expect(screen.getByLabelText('Pinyin')).toHaveValue('all');
  });

  it('keeps the learner choice after the switch', () => {
    localStorage.setItem('hnn:settings', JSON.stringify({ pinyinMode: 'none', pinyinV2: true }));
    render(<App words={words} />);
    fireEvent.click(screen.getByRole('tab', { name: /Cài đặt/ }));
    expect(screen.getByLabelText('Pinyin')).toHaveValue('none');
  });
});

describe('Long listen option', () => {
  it('has a long listen switch with a silence time in settings, off by default', () => {
    render(<App words={words} />);
    fireEvent.click(screen.getByRole('tab', { name: /Cài đặt/ }));
    const box = screen.getByLabelText(/Nghe lâu hơn/);
    expect(box).not.toBeChecked();
    fireEvent.click(box);
    const sec = screen.getByLabelText(/Chờ im lặng/);
    expect(sec).toHaveValue('4');
    fireEvent.change(sec, { target: { value: '8' } });
    fireEvent.click(screen.getByRole('button', { name: 'Lưu' }));
    const saved = JSON.parse(localStorage.getItem('hnn:settings'));
    expect(saved.longListen).toBe(true);
    expect(saved.silenceSec).toBe(8);
  });
});

describe('Check what you said before sending', () => {
  let rec;
  beforeEach(() => {
    window.SpeechRecognition = class {
      start() {
        rec = this;
      }
      stop() {
        this.onend?.();
      }
    };
  });
  afterEach(() => delete window.SpeechRecognition);

  const speakInto = (button, text) => {
    fireEvent.click(screen.getByRole('button', { name: button }));
    act(() => {
      rec.onresult({ results: [[{ transcript: text }]] });
      rec.onend();
    });
  };

  it('does not send what the mic heard; shows it with pinyin until the learner sends', async () => {
    const ai = fakeAi();
    render(<App ai={ai} words={words} />);
    speakInto('Bấm để nói', '我吃饭');
    expect(ai).not.toHaveBeenCalled();
    const box = screen.getByTestId('heard');
    expect(within(box).getByText('wǒ')).toBeInTheDocument();
    expect(within(box).getByText('fàn')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Gửi' }));
    await screen.findByText('Bạn ăn gì rồi?');
    expect(screen.queryByTestId('heard')).not.toBeInTheDocument();
  });

  it('lets the learner throw the sentence away', () => {
    render(<App ai={fakeAi()} words={words} />);
    speakInto('Bấm để nói', '我吃饭');
    fireEvent.click(screen.getByRole('button', { name: 'Bỏ câu này' }));
    expect(screen.queryByTestId('heard')).not.toBeInTheDocument();
  });

  it('waits for Gửi in Vietnamese mode too', () => {
    const ai = fakeAi();
    render(<App ai={ai} words={words} />);
    fireEvent.click(screen.getByRole('button', { name: /Nói Việt/ }));
    speakInto('Bấm để nói', 'Tôi muốn uống trà');
    expect(ai).not.toHaveBeenCalled();
    expect(screen.getByPlaceholderText(/tiếng Việt/)).toHaveValue('Tôi muốn uống trà');
  });

  it('shows pinyin of what was heard when reading a taught sentence, and does not auto-send', async () => {
    render(<App ai={fakeAi()} words={words} />);
    fireEvent.click(screen.getByRole('button', { name: /Nói Việt/ }));
    sendText('Tôi muốn uống trà sữa');
    const card = await screen.findByTestId('teach-card');
    speakInto(/Đọc lại để chấm/, '我');
    expect(within(card).getAllByText('wǒ').length).toBeGreaterThan(0);
    expect(within(card).getByRole('button', { name: /Gửi câu này/ })).toBeInTheDocument();
    expect(within(card).queryByText(/tự gửi/)).not.toBeInTheDocument();
  });
});

describe('Free AI, no key needed', () => {
  const answer = (content) => vi.fn(async () => ({ ok: true, status: 200, json: async () => ({ choices: [{ message: { content } }] }) }));
  const realFetch = globalThis.fetch;
  afterEach(() => {
    globalThis.fetch = realFetch;
  });

  it('talks through the public service without any setup, and never sends the learner profile', async () => {
    localStorage.setItem('hnn:aiMemory', JSON.stringify('Tên An, sống ở Huế.'));
    globalThis.fetch = answer(JSON.stringify({ reply: { hanzi: '茶很好喝。', vi: 'Trà ngon lắm.' } }));
    render(<App words={words} />);
    expect(screen.getByText(/AI miễn phí/)).toBeInTheDocument();
    sendText('我喜欢喝茶');
    await screen.findByText('Trà ngon lắm.');
    const [url, init] = globalThis.fetch.mock.calls[0];
    expect(url).toBe('https://text.pollinations.ai/openai/chat/completions');
    expect(init.headers.Authorization).toBeUndefined();
    expect(init.body).not.toContain('Huế');
    expect(globalThis.fetch).toHaveBeenCalledTimes(1);
  });

  it('falls back to the built-in partner when the free service refuses', async () => {
    globalThis.fetch = vi.fn(async () => ({ ok: false, status: 402, text: async () => 'Free limit reached' }));
    render(<App words={words} />);
    sendText('我喜欢喝茶');
    const chat = screen.getByTestId('chat');
    await waitFor(() => expect(hanziOf(chat)).toContain('你喜欢喝什么'));
    expect(screen.getByText(/đây là câu mẫu/)).toBeInTheDocument();
    expect(screen.queryByText(/Lỗi 402/)).toBeNull();
  });

  it('can be switched off in settings', () => {
    render(<App words={words} />);
    fireEvent.click(screen.getByRole('tab', { name: /Cài đặt/ }));
    fireEvent.click(screen.getByLabelText(/Dùng AI miễn phí/));
    fireEvent.click(screen.getByRole('button', { name: 'Lưu' }));
    expect(JSON.parse(localStorage.getItem('hnn:settings')).freeAi).toBe(false);
  });
});
