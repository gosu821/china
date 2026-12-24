import { describe, it, expect, beforeEach } from 'vitest';
import { driveSync } from './driveSync';
import { fakeGoogle } from '../test/fakeGoogle';

const memory = () => {
  const m = new Map();
  return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)) };
};
const login = (g) => new Promise((ok) => g.oauth2.initTokenClient({ callback: (r) => ok(r.access_token) }).requestAccessToken());
const words = (s) => JSON.parse(s.getItem('hnn:notebook')).map((c) => c.hanzi).sort();

describe('driveSync', () => {
  beforeEach(() => localStorage.clear());

  it('saves to the app folder once, then merges a second device without losing words', async () => {
    const g = fakeGoogle();
    const token = await login(g);
    const a = memory();
    a.setItem('hnn:notebook', JSON.stringify([{ hanzi: '一', addedAt: 1 }]));
    await driveSync({ token, storage: a, fetchImpl: g.fetchImpl });
    const b = memory();
    b.setItem('hnn:notebook', JSON.stringify([{ hanzi: '二', addedAt: 2 }]));
    const r = await driveSync({ token, storage: b, fetchImpl: g.fetchImpl });
    expect(r.localChanged).toBe(true);
    expect(words(b)).toEqual(['一', '二']);
    await driveSync({ token, storage: a, fetchImpl: g.fetchImpl });
    expect(words(a)).toEqual(['一', '二']);
    expect(g.files.size).toBe(1);
  });

  it('never uploads API keys', async () => {
    const g = fakeGoogle();
    const s = memory();
    s.setItem('hnn:settings', JSON.stringify({ apiKey: 'sk-secret' }));
    await driveSync({ token: await login(g), storage: s, fetchImpl: g.fetchImpl });
    expect([...g.files.values()][0].content).not.toContain('sk-secret');
  });

  it('explains an expired sign-in', async () => {
    const g = fakeGoogle();
    await expect(driveSync({ token: 'old', storage: memory(), fetchImpl: g.fetchImpl })).rejects.toThrow('đăng nhập lại');
  });
});
