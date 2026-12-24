// @vitest-environment node
import { describe, it, expect, beforeEach } from 'vitest';
import worker from './worker';
import { fakeD1 } from '../src/test/fakeD1';

let env;
const call = async (path, { method = 'GET', body, token, origin = 'https://gosu821.github.io' } = {}) => {
  const res = await worker.fetch(
    new Request(`https://api.test${path}`, {
      method,
      headers: { Origin: origin, ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: body === undefined ? undefined : typeof body === 'string' ? body : JSON.stringify(body)
    }),
    env
  );
  return { status: res.status, headers: res.headers, json: res.status === 204 ? null : await res.json() };
};
const register = (name, password) => call('/register', { method: 'POST', body: { name, password } });
const login = (name, password) => call('/login', { method: 'POST', body: { name, password } });

describe('account server', () => {
  beforeEach(() => {
    env = { DB: fakeD1(), ALLOWED_ORIGIN: 'https://gosu821.github.io' };
  });

  it('registers, logs in, and never stores the password or the raw token', async () => {
    const r = await register('An', 'matkhau123');
    expect(r.status).toBe(200);
    expect(r.json.user.name).toBe('An');
    expect(r.json.user.id).toMatch(/^u_/);
    const l = await login('  an ', 'matkhau123');
    expect(l.json.user.id).toBe(r.json.user.id);
    expect(env.DB.dump()).not.toContain('matkhau123');
    expect(env.DB.dump()).not.toContain(l.json.token);
  });

  it('rejects taken names, weak passwords and wrong passwords', async () => {
    await register('An', 'matkhau123');
    expect((await register('AN', 'khac-hoan-toan')).status).toBe(409);
    expect((await register('', 'matkhau123')).status).toBe(400);
    expect((await register('Bi', '12345')).status).toBe(400);
    expect((await login('An', 'sai-roi')).status).toBe(401);
    expect((await login('khong-co', 'matkhau123')).status).toBe(401);
  });

  it('locks a name for a while after many wrong passwords', async () => {
    await register('An', 'matkhau123');
    for (let i = 0; i < 10; i++) await login('An', 'sai-roi');
    expect((await login('An', 'matkhau123')).status).toBe(429);
  });

  it('keeps data private per account and refuses stale writes', async () => {
    const a = (await register('An', 'matkhau123')).json.token;
    const b = (await register('Binh', 'matkhau123')).json.token;
    expect((await call('/data', { token: a })).json).toEqual({ data: {}, version: 0 });
    expect((await call('/data', { method: 'PUT', token: a, body: { data: { x: 1 }, version: 0 } })).json.version).toBe(1);
    expect((await call('/data', { method: 'PUT', token: a, body: { data: { x: 2 }, version: 0 } })).status).toBe(409);
    expect((await call('/data', { token: a })).json.data).toEqual({ x: 1 });
    expect((await call('/data', { token: b })).json.data).toEqual({});
  });

  it('needs a valid session, ends it on logout, and limits data size', async () => {
    const a = (await register('An', 'matkhau123')).json.token;
    expect((await call('/data')).status).toBe(401);
    expect((await call('/data', { method: 'PUT', token: a, body: { data: { x: 'a'.repeat(1_100_000) }, version: 0 } })).status).toBe(413);
    expect((await call('/data', { method: 'PUT', token: a, body: 'hong' })).status).toBe(400);
    await call('/logout', { method: 'POST', token: a });
    expect((await call('/data', { token: a })).status).toBe(401);
  });

  it('only allows the web app origin to read answers', async () => {
    expect((await call('/data', { method: 'OPTIONS' })).headers.get('Access-Control-Allow-Origin')).toBe('https://gosu821.github.io');
    expect((await call('/data', { origin: 'https://ke-xau.example' })).headers.get('Access-Control-Allow-Origin')).not.toBe('https://ke-xau.example');
  });
});
