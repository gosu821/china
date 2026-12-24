// @vitest-environment node
import { describe, it, expect } from 'vitest';
import worker from '../../server/worker';
import { fakeD1 } from '../test/fakeD1';
import { authRequest, cloudSync } from './cloudSync';

const memory = () => {
  const m = new Map();
  return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)) };
};
const words = (s) => JSON.parse(s.getItem('hnn:notebook')).map((c) => c.hanzi).sort();

describe('cloudSync', () => {
  const env = { DB: fakeD1() };
  const fetchImpl = (url, init) => worker.fetch(new Request(url, init), env);
  const apiUrl = 'https://api.test';

  it('merges two devices of one account without losing words or uploading keys', async () => {
    const { token } = await authRequest('register', { name: 'An', password: 'matkhau123' }, { apiUrl, fetchImpl });
    const a = memory();
    a.setItem('hnn:notebook', JSON.stringify([{ hanzi: '一', addedAt: 1 }]));
    a.setItem('hnn:settings', JSON.stringify({ apiKey: 'sk-secret' }));
    await cloudSync({ token, apiUrl, fetchImpl, storage: a });
    const b = memory();
    b.setItem('hnn:notebook', JSON.stringify([{ hanzi: '二', addedAt: 2 }]));
    expect((await cloudSync({ token, apiUrl, fetchImpl, storage: b })).localChanged).toBe(true);
    await cloudSync({ token, apiUrl, fetchImpl, storage: a });
    expect(words(a)).toEqual(['一', '二']);
    expect(words(b)).toEqual(['一', '二']);
    expect(env.DB.dump()).not.toContain('sk-secret');
  });

  it('shows the server message on a wrong password', async () => {
    await expect(authRequest('login', { name: 'An', password: 'sai-roi' }, { apiUrl, fetchImpl })).rejects.toThrow('Sai tên hoặc mật khẩu');
  });
});
