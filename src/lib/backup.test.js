import { describe, it, expect, beforeEach } from 'vitest';
import { exportBackup, importBackup } from './backup';

beforeEach(() => localStorage.clear());

const put = (k, v) => localStorage.setItem(`hnn:${k}`, JSON.stringify(v));
const get = (k) => JSON.parse(localStorage.getItem(`hnn:${k}`));

describe('exportBackup', () => {
  it('exports all app data as JSON with a version', () => {
    put('notebook', [{ hanzi: '米饭' }]);
    put('level', 3);
    localStorage.setItem('other-app', 'x');
    const data = JSON.parse(exportBackup());
    expect(data.app).toBe('han-ngu-noi');
    expect(data.version).toBe(1);
    expect(data.data.notebook).toEqual([{ hanzi: '米饭' }]);
    expect(data.data.level).toBe(3);
    expect(data.data['other-app']).toBeUndefined();
  });

  it('never exports API keys', () => {
    put('settings', { baseUrl: 'https://a/v1', apiKey: 'sk-secret', sttApiKey: 'sk-2', model: 'm' });
    const text = exportBackup();
    expect(text).not.toContain('sk-secret');
    expect(text).not.toContain('sk-2');
    expect(JSON.parse(text).data.settings.baseUrl).toBe('https://a/v1');
  });
});

describe('importBackup', () => {
  it('restores data and keeps the local API keys', () => {
    put('settings', { apiKey: 'sk-local', model: 'old' });
    const text = JSON.stringify({ app: 'han-ngu-noi', version: 1, data: { notebook: [{ hanzi: '面条' }], settings: { model: 'new' } } });
    const n = importBackup(text);
    expect(n).toBe(2);
    expect(get('notebook')).toEqual([{ hanzi: '面条' }]);
    expect(get('settings')).toEqual({ apiKey: 'sk-local', model: 'new' });
  });

  it('rejects text that is not a backup of this app', () => {
    expect(() => importBackup('hello')).toThrow(/không hợp lệ/);
    expect(() => importBackup(JSON.stringify({ app: 'other', data: {} }))).toThrow(/không hợp lệ/);
  });
});
