// OpenAI-compatible client. Works with any provider exposing
// POST {baseUrl}/chat/completions and GET {baseUrl}/models.

export const PRESETS = [
  { id: 'commandcode', name: 'Command Code', baseUrl: 'https://api.commandcode.ai/provider/v1', model: 'deepseek/deepseek-v4-flash', sttModel: '' },
  { id: 'groq', name: 'Groq (miễn phí, nhanh)', baseUrl: 'https://api.groq.com/openai/v1', model: 'llama-3.3-70b-versatile', sttModel: 'whisper-large-v3' },
  { id: 'openai', name: 'OpenAI', baseUrl: 'https://api.openai.com/v1', model: 'gpt-4o-mini', sttModel: 'whisper-1' },
  { id: 'gemini', name: 'Google Gemini', baseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai', model: 'gemini-2.0-flash', sttModel: '' },
  { id: 'openrouter', name: 'OpenRouter', baseUrl: 'https://openrouter.ai/api/v1', model: 'deepseek/deepseek-chat', sttModel: '' },
  { id: 'deepseek', name: 'DeepSeek', baseUrl: 'https://api.deepseek.com/v1', model: 'deepseek-chat', sttModel: '' },
  { id: 'ollama', name: 'Ollama (máy mình)', baseUrl: 'http://localhost:11434/v1', model: 'qwen2.5:7b', sttModel: '' },
  { id: 'custom', name: 'Tùy chỉnh', baseUrl: '', model: '', sttModel: '' }
];

// Public keyless service, used until the learner adds their own AI. About one reply per 45 s per network.
export const FREE_AI = { baseUrl: 'https://text.pollinations.ai/openai', model: 'openai-fast' };

export function normalizeBaseUrl(url) {
  return String(url || '')
    .trim()
    .replace(/\/+$/, '')
    .replace(/\/(chat\/completions|messages|responses)$/i, '')
    .replace(/\/+$/, '');
}

export function isCommandCodeUrl(url) {
  try {
    const host = new URL(normalizeBaseUrl(url)).hostname.toLowerCase();
    return host === 'commandcode.ai' || host.endsWith('.commandcode.ai');
  } catch {
    return false;
  }
}

export function newSessionId() {
  const c = globalThis.crypto;
  if (c?.randomUUID) return c.randomUUID();
  return `cc-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

// Command Code serves Claude models on /messages (Anthropic) and the rest on /chat/completions.
const anthropicFormat = (base, model, format) => {
  if (format === 'anthropic') return true;
  if (format === 'openai') return false;
  return isCommandCodeUrl(base) && /^claude/i.test(String(model || '').trim());
};

const authHeaders = (apiKey) => {
  const h = {};
  if (apiKey && apiKey.trim()) h.Authorization = `Bearer ${apiKey.trim()}`;
  return h;
};

async function readError(res) {
  let msg = '';
  try {
    const text = await res.text();
    try {
      const j = JSON.parse(text);
      msg = j?.error?.message || j?.message || j?.error || text;
    } catch {
      msg = text;
    }
  } catch {
    /* ignore */
  }
  return new Error(`Lỗi ${res.status}: ${String(msg).slice(0, 300)}`);
}

// Anthropic Messages wants the system prompt apart, one turn per role, and a user turn first.
function toAnthropicBody({ model, messages, temperature, maxTokens = 4096 }) {
  const systemParts = [];
  const turns = [];
  for (const m of messages || []) {
    if (!m) continue;
    const content = String(m.content ?? '');
    if (m.role === 'system') {
      if (content) systemParts.push(content);
      continue;
    }
    const role = m.role === 'assistant' || m.role === 'ai' ? 'assistant' : 'user';
    const last = turns[turns.length - 1];
    if (last && last.role === role) last.content += `\n\n${content}`;
    else turns.push({ role, content });
  }
  if (turns[0]?.role === 'assistant') {
    systemParts.push(`Lời chào mở đầu của bạn: ${turns.shift().content}`);
  }
  if (!turns.length) turns.push({ role: 'user', content: 'Tiếp tục cuộc trò chuyện.' });
  const body = { model, max_tokens: maxTokens, messages: turns };
  const system = systemParts.join('\n\n');
  if (system) body.system = system;
  if (typeof temperature === 'number') body.temperature = temperature;
  return body;
}

const anthropicText = (data) => {
  if (typeof data?.content === 'string') return data.content;
  if (Array.isArray(data?.content)) {
    return data.content
      .filter((b) => b && b.type === 'text' && typeof b.text === 'string')
      .map((b) => b.text)
      .join('');
  }
  return data?.choices?.[0]?.message?.content ?? '';
};

export async function chatCompletion({
  baseUrl,
  apiKey,
  model,
  messages,
  temperature = 0.7,
  sessionId,
  format,
  fetchImpl = globalThis.fetch,
  signal
}) {
  const base = normalizeBaseUrl(baseUrl);
  if (!base) throw new Error('Chưa nhập Base URL');
  if (!model) throw new Error('Chưa chọn model');
  const headers = { 'Content-Type': 'application/json', ...authHeaders(apiKey) };
  if (isCommandCodeUrl(base)) {
    headers['CommandCode-Session-Id'] = String(sessionId || newSessionId()).trim().slice(0, 256) || newSessionId();
  }
  if (anthropicFormat(base, model, format)) {
    const res = await fetchImpl(`${base}/messages`, {
      method: 'POST',
      headers,
      body: JSON.stringify(toAnthropicBody({ model, messages, temperature })),
      signal
    });
    if (!res.ok) throw await readError(res);
    return anthropicText(await res.json());
  }
  const res = await fetchImpl(`${base}/chat/completions`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ model, messages, temperature }),
    signal
  });
  if (!res.ok) throw await readError(res);
  const data = await res.json();
  return data?.choices?.[0]?.message?.content ?? '';
}

export async function listModelDetails({ baseUrl, apiKey, fetchImpl = globalThis.fetch }) {
  const base = normalizeBaseUrl(baseUrl);
  if (!base) throw new Error('Chưa nhập Base URL');
  const res = await fetchImpl(`${base}/models`, { headers: authHeaders(apiKey) });
  if (!res.ok) throw await readError(res);
  const data = await res.json();
  const raw = Array.isArray(data) ? data : data?.data || data?.models || [];
  return (Array.isArray(raw) ? raw : [])
    .map((m) => {
      if (typeof m === 'string') return { id: m, name: m, endpoints: [] };
      const id = m?.id || m?.name;
      if (!id) return null;
      const endpoints = Array.isArray(m.supported_endpoints) ? m.supported_endpoints : [];
      return { id, name: m.name || id, endpoints: endpoints.filter((e) => typeof e === 'string') };
    })
    .filter(Boolean)
    .sort((a, b) => a.id.localeCompare(b.id));
}

export async function listModels(opts) {
  return (await listModelDetails(opts)).map((m) => m.id);
}

// Speech-to-text through OpenAI-style /audio/transcriptions (Whisper).
export async function transcribe({ baseUrl, apiKey, model, blob, language, fetchImpl = globalThis.fetch }) {
  const base = normalizeBaseUrl(baseUrl);
  const form = new FormData();
  form.append('file', blob, 'speech.webm');
  form.append('model', model);
  if (language) form.append('language', language);
  const res = await fetchImpl(`${base}/audio/transcriptions`, {
    method: 'POST',
    headers: authHeaders(apiKey),
    body: form
  });
  if (!res.ok) throw await readError(res);
  const data = await res.json();
  return data?.text || '';
}

// Pull the first JSON object out of a model reply.
export function parseAiJson(text) {
  const cleaned = String(text || '')
    .replace(/<think>[\s\S]*?<\/think>/g, '')
    .replace(/```(?:json)?/gi, '');
  const start = cleaned.indexOf('{');
  if (start < 0) return null;
  let depth = 0;
  let inStr = false;
  let esc = false;
  for (let i = start; i < cleaned.length; i++) {
    const c = cleaned[i];
    if (inStr) {
      if (esc) esc = false;
      else if (c === '\\') esc = true;
      else if (c === '"') inStr = false;
      continue;
    }
    if (c === '"') inStr = true;
    else if (c === '{') depth++;
    else if (c === '}') {
      depth--;
      if (depth === 0) {
        try {
          return JSON.parse(cleaned.slice(start, i + 1));
        } catch {
          return null;
        }
      }
    }
  }
  return null;
}
