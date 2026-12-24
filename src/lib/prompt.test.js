import { describe, it, expect } from 'vitest';
import {
  buildChatMessages,
  buildTeachMessages,
  buildTopicWordsMessages,
  normalizeChatReply,
  normalizeTeachReply,
  normalizeTopicWords
} from './prompt';

const history = [
  { role: 'ai', hanzi: '你好！' },
  { role: 'user', hanzi: '你好，我叫安。' }
];

describe('buildChatMessages', () => {
  it('puts level scope and saved words in the system prompt', () => {
    const msgs = buildChatMessages({ level: 2, history, savedWords: ['早饭', '咖啡'], knownSample: ['你', '好'] });
    expect(msgs[0].role).toBe('system');
    expect(msgs[0].content).toContain('HSK 2');
    expect(msgs[0].content).toContain('早饭');
    expect(msgs[0].content).toContain('咖啡');
  });

  it('tells the model there is no word limit in free mode', () => {
    const msgs = buildChatMessages({ level: 'free', history, savedWords: [] });
    expect(msgs[0].content).toMatch(/không giới hạn/i);
    expect(msgs[0].content).not.toContain('HSK free');
  });

  it('maps chat history to user/assistant turns in order', () => {
    const msgs = buildChatMessages({ level: 1, history, savedWords: [] });
    expect(msgs.slice(1)).toEqual([
      { role: 'assistant', content: '你好！' },
      { role: 'user', content: '你好，我叫安。' }
    ]);
  });

  it('only sends the last 12 turns', () => {
    const long = Array.from({ length: 30 }, (_, i) => ({ role: i % 2 ? 'user' : 'ai', hanzi: String(i) }));
    const msgs = buildChatMessages({ level: 1, history: long, savedWords: [] });
    expect(msgs).toHaveLength(13);
    expect(msgs.at(-1).content).toBe('29');
  });

  it('includes the topic when given', () => {
    const msgs = buildChatMessages({ level: 1, history, savedWords: [], topic: 'Gọi món ở quán' });
    expect(msgs[0].content).toContain('Gọi món ở quán');
  });
});

describe('buildTeachMessages', () => {
  it('asks to translate the Vietnamese sentence at the level, with context', () => {
    const msgs = buildTeachMessages({ level: 3, viText: 'Tôi muốn uống trà sữa', history });
    expect(msgs[0].content).toContain('HSK 3');
    expect(msgs.at(-1).content).toContain('Tôi muốn uống trà sữa');
    expect(msgs.at(-1).content).toContain('你好，我叫安。');
  });
});

describe('normalizeChatReply', () => {
  it('fills missing fields with safe defaults', () => {
    const r = normalizeChatReply({ reply: { hanzi: '好' } });
    expect(r.reply).toEqual({ hanzi: '好', vi: '' });
    expect(r.correction).toBeNull();
    expect(r.newWords).toEqual([]);
    expect(r.suggestions).toEqual([]);
  });

  it('accepts flat shape {hanzi, vi}', () => {
    const r = normalizeChatReply({ hanzi: '你好', vi: 'Chào' });
    expect(r.reply).toEqual({ hanzi: '你好', vi: 'Chào' });
  });

  it('drops empty corrections', () => {
    const r = normalizeChatReply({ reply: { hanzi: 'a' }, correction: { hanzi: '' } });
    expect(r.correction).toBeNull();
  });

  it('falls back to raw text when JSON is missing', () => {
    const r = normalizeChatReply(null, '你好！');
    expect(r.reply.hanzi).toBe('你好！');
  });
});

describe('normalizeTeachReply', () => {
  it('returns hanzi, vi, words and note', () => {
    const r = normalizeTeachReply({ hanzi: '我想喝奶茶', vi: 'Tôi muốn uống trà sữa', words: [{ word: '奶茶', pinyin: 'nǎichá', vi: 'trà sữa' }] });
    expect(r.hanzi).toBe('我想喝奶茶');
    expect(r.words[0].word).toBe('奶茶');
    expect(r.note).toBe('');
  });
  it('returns null when there is no hanzi', () => {
    expect(normalizeTeachReply({ vi: 'x' })).toBeNull();
  });
});

describe('topic detection in chat', () => {
  it('asks the model to name the conversation topic', () => {
    const msgs = buildChatMessages({ level: 1, history, savedWords: [] });
    expect(msgs[0].content).toContain('"topic"');
  });
  it('keeps the topic from the reply', () => {
    const r = normalizeChatReply({ reply: { hanzi: '好' }, topic: 'Ăn uống' });
    expect(r.topic).toBe('Ăn uống');
  });
  it('defaults topic to empty string', () => {
    expect(normalizeChatReply({ reply: { hanzi: '好' } }).topic).toBe('');
  });
});

describe('buildTopicWordsMessages', () => {
  it('asks for words of the topic at the level, skipping known words', () => {
    const msgs = buildTopicWordsMessages({ level: 2, topic: 'Đi chợ', exclude: ['苹果', '多少钱'], count: 12, history });
    const all = msgs.map((m) => m.content).join('\n');
    expect(all).toContain('Đi chợ');
    expect(all).toContain('HSK 2');
    expect(all).toContain('12');
    expect(all).toContain('苹果');
    expect(all).toContain('你好，我叫安。');
  });
});

describe('normalizeTopicWords', () => {
  it('returns topic and clean words list with examples', () => {
    const r = normalizeTopicWords({
      topic: 'Đi chợ',
      words: [
        { word: '便宜', pinyin: 'piányi', vi: 'rẻ', example: '这个很便宜。', exampleVi: 'Cái này rất rẻ.' },
        { pinyin: 'no word' }
      ]
    });
    expect(r.topic).toBe('Đi chợ');
    expect(r.words).toEqual([
      { word: '便宜', pinyin: 'piányi', vi: 'rẻ', example: '这个很便宜。', exampleVi: 'Cái này rất rẻ.' }
    ]);
  });
  it('drops words that are in the exclude list', () => {
    const r = normalizeTopicWords({ topic: 't', words: [{ word: '苹果' }, { word: '香蕉' }] }, ['苹果']);
    expect(r.words.map((w) => w.word)).toEqual(['香蕉']);
  });
  it('returns empty list on bad input', () => {
    expect(normalizeTopicWords(null)).toEqual({ topic: '', words: [] });
  });
});

describe('translation of the learner message', () => {
  it('asks the model to translate the learner last sentence', () => {
    const msgs = buildChatMessages({ level: 1, history, savedWords: [] });
    expect(msgs[0].content).toContain('"userVi"');
  });
  it('keeps userVi from the reply', () => {
    expect(normalizeChatReply({ reply: { hanzi: '好' }, userVi: 'Tôi tên An.' }).userVi).toBe('Tôi tên An.');
    expect(normalizeChatReply({ reply: { hanzi: '好' } }).userVi).toBe('');
  });
});
