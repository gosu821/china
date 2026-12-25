// OpenAI-compatible client. Works with any provider exposing
// POST {baseUrl}/chat/completions and GET {baseUrl}/models.

export const PRESETS = [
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
    .replace(/\/chat\/completions$/, '')
    .replace(/\/+$/, '');
}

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

export async function chatCompletion({
  baseUrl,
  apiKey,
  model,
  messages,
  temperature = 0.7,
  fetchImpl = globalThis.fetch,
  signal
}) {
  const base = normalizeBaseUrl(baseUrl);
  if (!base) throw new Error('Chưa nhập Base URL');
  if (!model) throw new Error('Chưa chọn model');
  const res = await fetchImpl(`${base}/chat/completions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...authHeaders(apiKey) },
    body: JSON.stringify({ model, messages, temperature }),
    signal
  });
  if (!res.ok) throw await readError(res);
  const data = await res.json();
  return data?.choices?.[0]?.message?.content ?? '';
}

export async function listModels({ baseUrl, apiKey, fetchImpl = globalThis.fetch }) {
  const base = normalizeBaseUrl(baseUrl);
  if (!base) throw new Error('Chưa nhập Base URL');
  const res = await fetchImpl(`${base}/models`, { headers: authHeaders(apiKey) });
  if (!res.ok) throw await readError(res);
  const data = await res.json();
  return (data?.data || data?.models || [])
    .map((m) => m.id || m.name)
    .filter(Boolean)
    .sort();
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
