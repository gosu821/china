// Sync learning data with the hidden app folder in the learner's own Google Drive.
import { mergeData, readLocal, writeLocal } from './gistSync';
import { storagePrefix } from './accounts';

const API = 'https://www.googleapis.com';
const NAME = 'han-ngu-noi.json';

async function call(fetchImpl, token, path, init = {}) {
  const res = await fetchImpl(`${API}${path}`, { ...init, headers: { ...init.headers, Authorization: `Bearer ${token}` } });
  if (!res.ok) {
    const hint = res.status === 401 ? ' (hết phiên, đăng nhập lại)' : res.status === 403 ? ' (chưa được cấp quyền Drive)' : '';
    throw new Error(`Google Drive lỗi ${res.status}${hint}`);
  }
  return res.json();
}

export async function driveSync({ token, fetchImpl = globalThis.fetch, storage = globalThis.localStorage }) {
  const prefix = storagePrefix();
  const list = await call(fetchImpl, token, `/drive/v3/files?spaces=appDataFolder&fields=files(id)&q=${encodeURIComponent(`name='${NAME}'`)}`);
  const id = list.files?.[0]?.id;
  const remote = id ? (await call(fetchImpl, token, `/drive/v3/files/${id}?alt=media`))?.data || {} : {};
  const merged = mergeData(readLocal(storage, prefix), remote);
  const localChanged = writeLocal(storage, prefix, merged);
  const content = JSON.stringify({ app: 'han-ngu-noi', version: 1, syncedAt: Date.now(), data: merged });

  if (id) {
    await call(fetchImpl, token, `/upload/drive/v3/files/${id}?uploadType=media`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: content
    });
  } else {
    const part = (body) => `--hnn\r\nContent-Type: application/json\r\n\r\n${body}\r\n`;
    await call(fetchImpl, token, '/upload/drive/v3/files?uploadType=multipart', {
      method: 'POST',
      headers: { 'Content-Type': 'multipart/related; boundary=hnn' },
      body: `${part(JSON.stringify({ name: NAME, parents: ['appDataFolder'] }))}${part(content)}--hnn--`
    });
  }
  return { localChanged };
}
