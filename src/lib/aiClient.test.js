import { describe, it, expect } from 'vitest';
import { normalizeBaseUrl, chatCompletion, listModels, parseAiJson } from './aiClient';

// Fake fetch that records the request and returns a canned response.
const fakeFetch = (status, body) => {
  const calls = [];
  const fn = async (url, init) => {
    calls.push({ url, init });
    return {
      ok: status >= 200 && status < 300,
      status,
      json: async () => body,
      text: async () => (typeof body === 'string' ? body : JSON.stringify(body))
    };
  };
  fn.calls = calls;
  return fn;
};

describe('normalizeBaseUrl', () => {
  it('removes trailing slash', () => {
    expect(normalizeBaseUrl('https://api.groq.com/openai/v1/')).toBe('https://api.groq.com/openai/v1');
  });
  it('removes a pasted /chat/completions suffix', () => {
    expect(normalizeBaseUrl('https://api.openai.com/v1/chat/completions')).toBe('https://api.openai.com/v1');
  });
  it('trims spaces', () => {
    expect(normalizeBaseUrl('  https://x.ai/v1  ')).toBe('https://x.ai/v1');
  });
});

describe('chatCompletion', () => {
  it('posts OpenAI-style request to baseUrl/chat/completions with bearer key', async () => {
    const f = fakeFetch(200, { choices: [{ message: { content: 'hi' } }] });
    const out = await chatCompletion({
      baseUrl: 'https://my.proxy/v1/',
      apiKey: 'sk-1',
      model: 'm1',
      messages: [{ role: 'user', content: 'x' }],
      fetchImpl: f
    });
    expect(out).toBe('hi');
    expect(f.calls[0].url).toBe('https://my.proxy/v1/chat/completions');
    expect(f.calls[0].init.headers.Authorization).toBe('Bearer sk-1');
    const body = JSON.parse(f.calls[0].init.body);
    expect(body.model).toBe('m1');
    expect(body.messages).toEqual([{ role: 'user', content: 'x' }]);
  });

  it('sends no Authorization header when key is empty (local models)', async () => {
    const f = fakeFetch(200, { choices: [{ message: { content: 'ok' } }] });
    await chatCompletion({ baseUrl: 'http://localhost:11434/v1', apiKey: '', model: 'qwen', messages: [], fetchImpl: f });
    expect(f.calls[0].init.headers.Authorization).toBeUndefined();
  });

  it('throws readable error with status and server message', async () => {
    const f = fakeFetch(401, { error: { message: 'Invalid API key' } });
    await expect(
      chatCompletion({ baseUrl: 'https://a/v1', apiKey: 'bad', model: 'm', messages: [], fetchImpl: f })
    ).rejects.toThrow(/401.*Invalid API key/);
  });

  it('throws when baseUrl or model is missing', async () => {
    await expect(chatCompletion({ baseUrl: '', model: 'm', messages: [] })).rejects.toThrow(/Base URL/);
    await expect(chatCompletion({ baseUrl: 'https://a', model: '', messages: [] })).rejects.toThrow(/model/i);
  });
});

describe('listModels', () => {
  it('returns sorted model ids from /models', async () => {
    const f = fakeFetch(200, { data: [{ id: 'b' }, { id: 'a' }] });
    const ids = await listModels({ baseUrl: 'https://a/v1', apiKey: 'k', fetchImpl: f });
    expect(ids).toEqual(['a', 'b']);
    expect(f.calls[0].url).toBe('https://a/v1/models');
  });
});

describe('parseAiJson', () => {
  it('parses plain JSON', () => {
    expect(parseAiJson('{"hanzi":"你好"}')).toEqual({ hanzi: '你好' });
  });
  it('parses JSON wrapped in markdown fences', () => {
    expect(parseAiJson('```json\n{"hanzi":"好"}\n```')).toEqual({ hanzi: '好' });
  });
  it('parses JSON with text around it', () => {
    expect(parseAiJson('Sure! {"a":1} hope it helps')).toEqual({ a: 1 });
  });
  it('drops <think> blocks from reasoning models', () => {
    expect(parseAiJson('<think>{"x":0} hmm</think>{"a":2}')).toEqual({ a: 2 });
  });
  it('returns null when no JSON found', () => {
    expect(parseAiJson('just text')).toBeNull();
  });
});
