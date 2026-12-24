// Talks to the account server and merges learning data with it.
import { mergeData, readLocal, writeLocal } from './gistSync';
import { storagePrefix } from './accounts';

async function api(path, { apiUrl, fetchImpl = globalThis.fetch, token, method = 'GET', body }) {
  let res;
  try {
    res = await fetchImpl(`${apiUrl}${path}`, {
      method,
      headers: { ...(body ? { 'Content-Type': 'application/json' } : {}), ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: body ? JSON.stringify(body) : undefined
    });
  } catch {
    throw new Error('Không kết nối được máy chủ (kiểm tra mạng).');
  }
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(json.error || `Máy chủ lỗi ${res.status}`), { status: res.status });
  return json;
}

/** kind: 'login' | 'register'. Returns { token, user }. */
export const authRequest = (kind, body, opts) => api(`/${kind}`, { ...opts, method: 'POST', body });

export const endSession = (opts) => api('/logout', { ...opts, method: 'POST' });

export async function cloudSync({ token, apiUrl, fetchImpl, storage = globalThis.localStorage }) {
  const prefix = storagePrefix(); // fixed now: the account may change while we wait
  const opts = { apiUrl, fetchImpl, token };
  let localChanged = false;
  for (let attempt = 1; ; attempt++) {
    const remote = await api('/data', opts);
    const merged = mergeData(readLocal(storage, prefix), remote.data);
    localChanged = writeLocal(storage, prefix, merged) || localChanged;
    try {
      await api('/data', { ...opts, method: 'PUT', body: { data: merged, version: remote.version } });
      return { localChanged };
    } catch (e) {
      if (e.status !== 409 || attempt >= 3) throw e; // another device saved first: merge again
    }
  }
}
