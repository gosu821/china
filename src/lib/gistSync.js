// Sync learning data through a private GitHub Gist. No server needed.
const API = 'https://api.github.com';
import { storagePrefix } from './accounts';

export const GIST_FILE = 'han-ngu-noi.json';
export const GIST_DESC = 'Hán Ngữ Nói — dữ liệu học (tự đồng bộ)';

// Only learning data. Chat, settings and keys stay on each device.
const FIXED_KEYS = ['notebook', 'notebookDeleted', 'extraEntries', 'topicPacks', 'homework', 'aiMemory', 'aiMemoryAt'];
export const SYNC_KEYS = [...FIXED_KEYS, 'quiz:1', 'quiz:2', 'quiz:3', 'quiz:4'];

const stamp = (c) => c?.updatedAt ?? c?.addedAt ?? 0;

function mergeNotebook(a = [], b = [], deleted = {}) {
  const map = new Map();
  for (const c of [...a, ...b]) {
    const prev = map.get(c.hanzi);
    if (!prev || stamp(c) > stamp(prev)) map.set(c.hanzi, c);
  }
  return Array.from(map.values()).filter((c) => !(deleted[c.hanzi] > stamp(c)));
}

function mergeTombstones(a = {}, b = {}) {
  const out = { ...a };
  for (const [k, t] of Object.entries(b)) out[k] = Math.max(out[k] || 0, t);
  return out;
}

function mergeByWord(a = [], b = []) {
  const map = new Map();
  for (const e of [...a, ...b]) if (e?.word) map.set(e.word, { ...map.get(e.word), ...e });
  return Array.from(map.values());
}

function mergeTopicPacks(a = {}, b = {}) {
  const out = { ...a };
  for (const [k, list] of Object.entries(b)) out[k] = mergeByWord(out[k] || [], list);
  return out;
}

function mergeHomework(a, b) {
  if (!a) return b ?? null;
  if (!b) return a;
  if (a.id !== b.id) return (b.createdAt || 0) > (a.createdAt || 0) ? b : a;
  const other = new Map(b.tasks.map((t) => [t.id, t]));
  return {
    ...a,
    tasks: a.tasks.map((t) => {
      const o = other.get(t.id);
      if (!o) return t;
      const best = Math.max(t.best ?? 0, o.best ?? 0);
      const any = t.best != null || o.best != null;
      return { ...t, best: any ? best : null, done: !!(t.done || o.done || best >= 60) };
    })
  };
}

function mergeQuiz(a, b) {
  if (!a) return b;
  if (!b) return a;
  return { idx: Math.max(a.idx || 0, b.idx || 0), answers: { ...(a.answers || {}), ...(b.answers || {}) } };
}

/** Merge two snapshots of learning data. Neither side loses words or progress. */
export function mergeData(local = {}, remote = {}) {
  const deleted = mergeTombstones(local.notebookDeleted, remote.notebookDeleted);
  const out = {
    notebook: mergeNotebook(local.notebook, remote.notebook, deleted),
    notebookDeleted: deleted,
    extraEntries: mergeByWord(local.extraEntries, remote.extraEntries),
    topicPacks: mergeTopicPacks(local.topicPacks, remote.topicPacks),
    homework: mergeHomework(local.homework, remote.homework)
  };
  const memRemote = (remote.aiMemoryAt || 0) > (local.aiMemoryAt || 0);
  out.aiMemory = memRemote ? remote.aiMemory : local.aiMemory ?? remote.aiMemory ?? '';
  out.aiMemoryAt = Math.max(local.aiMemoryAt || 0, remote.aiMemoryAt || 0);
  for (const k of SYNC_KEYS.filter((k) => k.startsWith('quiz:'))) {
    const q = mergeQuiz(local[k], remote[k]);
    if (q) out[k] = q;
  }
  return out;
}

// ---------------- GitHub API ----------------

async function gh(fetchImpl, token, path, init = {}) {
  const res = await fetchImpl(`${API}${path}`, {
    ...init,
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
      ...(init.body ? { 'Content-Type': 'application/json' } : {})
    }
  });
  if (!res.ok) {
    let msg = '';
    try {
      msg = (await res.json())?.message || '';
    } catch {
      /* ignore */
    }
    const hint = res.status === 401 ? ' (token sai hoặc hết hạn)' : res.status === 403 || res.status === 404 ? ' (token cần quyền "gist")' : '';
    throw new Error(`GitHub lỗi ${res.status}${hint}${msg ? `: ${msg}` : ''}`);
  }
  return res.json();
}

async function findGist(fetchImpl, token) {
  for (let page = 1; page <= 5; page++) {
    const list = await gh(fetchImpl, token, `/gists?per_page=100&page=${page}`);
    const hit = list.find((g) => g.description === GIST_DESC && g.files?.[GIST_FILE]);
    if (hit) return hit.id;
    if (list.length < 100) break;
  }
  return null;
}

async function readGist(fetchImpl, token, id) {
  const g = await gh(fetchImpl, token, `/gists/${id}`);
  const f = g.files?.[GIST_FILE];
  if (!f) return {};
  let content = f.content;
  if (f.truncated && f.raw_url) content = await (await fetchImpl(f.raw_url)).text();
  try {
    return JSON.parse(content)?.data || {};
  } catch {
    return {};
  }
}

const pack = (data) => JSON.stringify({ app: 'han-ngu-noi', version: 1, syncedAt: Date.now(), data });

// ---------------- local storage ----------------

/** Write merged data. Returns true when something changed. */
export function writeLocal(storage, prefix, data) {
  let changed = false;
  for (const [k, v] of Object.entries(data)) {
    if (v === undefined) continue;
    const next = JSON.stringify(v);
    const before = storage.getItem(prefix + k);
    const same = before === next || (before == null && ['[]', '{}', 'null', '""', '0'].includes(next));
    if (!same) {
      storage.setItem(prefix + k, next);
      changed = true;
    }
  }
  return changed;
}

export function readLocal(storage, prefix) {
  const out = {};
  for (const k of SYNC_KEYS) {
    const raw = storage.getItem(prefix + k);
    if (raw == null) continue;
    try {
      out[k] = JSON.parse(raw);
    } catch {
      /* skip */
    }
  }
  return out;
}

/**
 * Pull the gist, merge with local data, write the result to both sides.
 * Returns { gistId, localChanged } — reload the app when localChanged is true.
 */
export async function syncNow({ token, gistId, fetchImpl = globalThis.fetch, storage = globalThis.localStorage }) {
  if (!token) throw new Error('Chưa nhập GitHub token');
  const prefix = storagePrefix(); // fixed now: the account may change while we wait
  const local = readLocal(storage, prefix);
  let id = gistId || (await findGist(fetchImpl, token));
  let remote = {};
  if (id) {
    try {
      remote = await readGist(fetchImpl, token, id);
    } catch (e) {
      if (!/404/.test(e.message)) throw e;
      id = (await findGist(fetchImpl, token)) || null; // saved gist was deleted
      remote = id ? await readGist(fetchImpl, token, id) : {};
    }
  }
  const merged = mergeData(local, remote);

  const localChanged = writeLocal(storage, prefix, merged);

  const body = (content) => JSON.stringify({ description: GIST_DESC, files: { [GIST_FILE]: { content } } });
  if (id) {
    await gh(fetchImpl, token, `/gists/${id}`, { method: 'PATCH', body: body(pack(merged)) });
  } else {
    const created = await gh(fetchImpl, token, '/gists', {
      method: 'POST',
      body: JSON.stringify({ description: GIST_DESC, public: false, files: { [GIST_FILE]: { content: pack(merged) } } })
    });
    id = created.id;
  }
  return { gistId: id, localChanged };
}
