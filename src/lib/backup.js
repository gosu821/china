import { storagePrefix } from './accounts';

const SECRET_KEYS = ['apiKey', 'sttApiKey', 'syncToken'];

const readAll = () => {
  const data = {};
  const PREFIX = storagePrefix();
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (!k || !k.startsWith(PREFIX)) continue;
    try {
      data[k.slice(PREFIX.length)] = JSON.parse(localStorage.getItem(k));
    } catch {
      /* skip broken value */
    }
  }
  return data;
};

const stripSecrets = (settings) => {
  if (!settings || typeof settings !== 'object') return settings;
  const out = { ...settings };
  for (const k of SECRET_KEYS) delete out[k];
  return out;
};

/** All app data as a JSON string. API keys and tokens are never included. */
export function exportBackup() {
  const data = readAll();
  if (data.settings) data.settings = stripSecrets(data.settings);
  return JSON.stringify({ app: 'han-ngu-noi', version: 1, exportedAt: Date.now(), data });
}

/** Write a backup into storage. Local API keys are kept. Returns the number of keys restored. */
export function importBackup(text) {
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error('Dữ liệu sao lưu không hợp lệ');
  }
  if (!parsed || parsed.app !== 'han-ngu-noi' || typeof parsed.data !== 'object') {
    throw new Error('Dữ liệu sao lưu không hợp lệ');
  }
  const PREFIX = storagePrefix();
  const entries = Object.entries(parsed.data);
  for (const [k, v] of entries) {
    let value = v;
    if (k === 'settings') {
      let local = {};
      try {
        local = JSON.parse(localStorage.getItem(PREFIX + 'settings')) || {};
      } catch {
        local = {};
      }
      value = { ...stripSecrets(v) };
      for (const s of SECRET_KEYS) if (local[s] !== undefined) value[s] = local[s];
    }
    localStorage.setItem(PREFIX + k, JSON.stringify(value));
  }
  return entries.length;
}
