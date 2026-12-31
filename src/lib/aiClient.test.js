import { describe, it, expect } from 'vitest';
import { normalizeBaseUrl, isCommandCodeUrl, chatCompletion, listModels, listModelDetails, parseAiJson } from './aiClient';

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
  it('removes pasted /messages and /responses suffixes', () => {
    expect(normalizeBaseUrl('https://api.commandcode.ai/provider/v1/messages')).toBe('https://api.commandcode.ai/provider/v1');
    expect(normalizeBaseUrl('https://api.commandcode.ai/provider/v1/responses')).toBe('https://api.commandcode.ai/provider/v1');
  });
});

describe('isCommandCodeUrl', () => {
  it('detects Command Code hosts only', () => {
    expect(isCommandCodeUrl('https://api.commandcode.ai/provider/v1')).toBe(true);
    expect(isCommandCodeUrl('https://api.openai.com/v1')).toBe(false);
    expect(isCommandCodeUrl('https://evil-commandcode.ai/v1')).toBe(false);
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

  it('does not send a Command Code session header to other providers', async () => {
    const f = fakeFetch(200, { choices: [{ message: { content: 'ok' } }] });
    await chatCompletion({ baseUrl: 'https://api.openai.com/v1', apiKey: 'k', model: 'gpt-4o-mini', messages: [], fetchImpl: f });
    expect(f.calls[0].init.headers['CommandCode-Session-Id']).toBeUndefined();
  });
});

describe('Command Code provider', () => {
  const baseUrl = 'https://api.commandcode.ai/provider/v1';

  it('sends CommandCode-Session-Id on chat completions', async () => {
    const f = fakeFetch(200, { choices: [{ message: { content: 'ok' } }] });
    const out = await chatCompletion({
      baseUrl: `${baseUrl}/`,
      apiKey: 'cc-key',
      model: 'deepseek/deepseek-v4-flash',
      sessionId: 'conv-1',
      messages: [{ role: 'user', content: 'x' }],
      fetchImpl: f
    });
    expect(out).toBe('ok');
    expect(f.calls[0].url).toBe(`${baseUrl}/chat/completions`);
    expect(f.calls[0].init.headers.Authorization).toBe('Bearer cc-key');
    expect(f.calls[0].init.headers['CommandCode-Session-Id']).toBe('conv-1');
  });

  it('creates a session id when none is passed', async () => {
    const f = fakeFetch(200, { choices: [{ message: { content: 'ok' } }] });
    await chatCompletion({ baseUrl, apiKey: 'k', model: 'deepseek/deepseek-v4-flash', messages: [], fetchImpl: f });
    const sid = f.calls[0].init.headers['CommandCode-Session-Id'];
    expect(typeof sid).toBe('string');
    expect(sid.length).toBeGreaterThan(0);
    expect(sid.length).toBeLessThanOrEqual(256);
  });

  it('routes Claude models to /messages with the Anthropic schema', async () => {
    const f = fakeFetch(200, { content: [{ type: 'text', text: '你好' }] });
    const out = await chatCompletion({
      baseUrl,
      apiKey: 'cc-key',
      model: 'claude-sonnet-4-6',
      sessionId: 'conv-2',
      messages: [
        { role: 'system', content: 'sys' },
        { role: 'assistant', content: 'chào' },
        { role: 'user', content: 'x' },
        { role: 'user', content: 'y' }
      ],
      fetchImpl: f
    });
    expect(out).toBe('你好');
    expect(f.calls[0].url).toBe(`${baseUrl}/messages`);
    expect(f.calls[0].init.headers['CommandCode-Session-Id']).toBe('conv-2');
    const body = JSON.parse(f.calls[0].init.body);
    expect(body.model).toBe('claude-sonnet-4-6');
    expect(body.max_tokens).toBeGreaterThan(0);
    expect(body.system).toContain('sys');
    expect(body.system).toContain('chào');
    expect(body.messages).toEqual([{ role: 'user', content: 'x\n\ny' }]);
  });

  it('keeps Claude on /chat/completions for non-Command Code providers', async () => {
    const f = fakeFetch(200, { choices: [{ message: { content: 'ok' } }] });
    await chatCompletion({ baseUrl: 'https://my.proxy/v1', apiKey: 'k', model: 'claude-sonnet-4-6', messages: [], fetchImpl: f });
    expect(f.calls[0].url).toBe('https://my.proxy/v1/chat/completions');
  });
});

describe('listModels', () => {
  it('returns sorted model ids from /models', async () => {
    const f = fakeFetch(200, { data: [{ id: 'b' }, { id: 'a' }] });
    const ids = await listModels({ baseUrl: 'https://a/v1', apiKey: 'k', fetchImpl: f });
    expect(ids).toEqual(['a', 'b']);
    expect(f.calls[0].url).toBe('https://a/v1/models');
  });

  it('keeps names and supported endpoints for the model picker', async () => {
    const f = fakeFetch(200, {
      data: [
        { id: 'claude-sonnet-4-6', name: 'Claude Sonnet 4.6', supported_endpoints: ['/messages'] },
        { id: 'deepseek/deepseek-v4-flash', name: 'DeepSeek V4 Flash', supported_endpoints: ['/chat/completions', '/responses'] }
      ]
    });
    const list = await listModelDetails({ baseUrl: 'https://api.commandcode.ai/provider/v1', apiKey: 'k', fetchImpl: f });
    expect(list).toEqual([
      { id: 'claude-sonnet-4-6', name: 'Claude Sonnet 4.6', endpoints: ['/messages'] },
      { id: 'deepseek/deepseek-v4-flash', name: 'DeepSeek V4 Flash', endpoints: ['/chat/completions', '/responses'] }
    ]);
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
