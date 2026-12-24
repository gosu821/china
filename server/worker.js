// Account + learning-data server: Cloudflare Worker with a D1 database.
const SESSION_MS = 90 * 24 * 3600 * 1000;
const LOCK_MS = 15 * 60 * 1000;
const MAX_FAILS = 10;
const MAX_DATA = 1_000_000;
const ITERATIONS = 100_000; // the most Workers allows for PBKDF2

const enc = new TextEncoder();
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
const random = (n) => hex(crypto.getRandomValues(new Uint8Array(n)));
const sha256 = async (s) => hex(await crypto.subtle.digest('SHA-256', enc.encode(s)));

async function hashPassword(password, salt) {
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(salt), iterations: ITERATIONS }, key, 256));
}

class Fail extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

async function readJson(request) {
  const text = await request.text();
  if (text.length > MAX_DATA) throw new Fail(413, 'Dữ liệu quá lớn');
  try {
    const v = JSON.parse(text);
    if (v && typeof v === 'object') return v;
  } catch {
    /* fall through */
  }
  throw new Fail(400, 'Yêu cầu không hợp lệ');
}

async function startSession(db, user) {
  const token = random(32);
  await db.prepare('DELETE FROM sessions WHERE expires_at < ?').bind(Date.now()).run();
  await db
    .prepare('INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)')
    .bind(await sha256(token), user.id, Date.now() + SESSION_MS)
    .run();
  return { token, user: { id: user.id, name: user.name } };
}

async function register(db, body) {
  const name = String(body.name || '').trim();
  const password = String(body.password || '');
  if (name.length < 2 || name.length > 30) throw new Fail(400, 'Tên người dùng cần 2 đến 30 ký tự');
  if (password.length < 6 || password.length > 200) throw new Fail(400, 'Mật khẩu cần ít nhất 6 ký tự');
  const user = { id: `u_${random(12)}`, name };
  const salt = random(16);
  const added = await db
    .prepare('INSERT OR IGNORE INTO users (id, name_key, name, salt, hash, created_at) VALUES (?, ?, ?, ?, ?, ?)')
    .bind(user.id, name.toLowerCase(), name, salt, await hashPassword(password, salt), Date.now())
    .run();
  if (!added.meta.changes) throw new Fail(409, 'Tên này đã có người dùng');
  return startSession(db, user);
}

async function login(db, body) {
  const name = String(body.name || '').trim().toLowerCase();
  const password = String(body.password || '').slice(0, 200);
  const user = await db.prepare('SELECT * FROM users WHERE name_key = ?').bind(name).first();
  if (user && user.locked_until > Date.now()) throw new Fail(429, 'Sai quá nhiều lần. Thử lại sau 15 phút.');
  const hash = await hashPassword(password, user?.salt || 'no-such-user');
  if (!user || hash !== user.hash) {
    if (user) {
      const fails = user.fails + 1;
      const locked = fails >= MAX_FAILS;
      await db
        .prepare('UPDATE users SET fails = ?, locked_until = ? WHERE id = ?')
        .bind(locked ? 0 : fails, locked ? Date.now() + LOCK_MS : 0, user.id)
        .run();
    }
    throw new Fail(401, 'Sai tên hoặc mật khẩu');
  }
  await db.prepare('UPDATE users SET fails = 0 WHERE id = ?').bind(user.id).run();
  return startSession(db, user);
}

async function session(db, request) {
  const token = (request.headers.get('Authorization') || '').replace(/^Bearer /, '');
  const hash = await sha256(token);
  const row = token && (await db.prepare('SELECT user_id FROM sessions WHERE token_hash = ? AND expires_at > ?').bind(hash, Date.now()).first());
  if (!row) throw new Fail(401, 'Phiên đăng nhập đã hết. Hãy đăng nhập lại.');
  return { userId: row.user_id, hash };
}

async function route(request, db) {
  const at = `${request.method} ${new URL(request.url).pathname}`;
  if (at === 'POST /register') return register(db, await readJson(request));
  if (at === 'POST /login') return login(db, await readJson(request));

  const { userId, hash } = await session(db, request);
  if (at === 'POST /logout') {
    await db.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(hash).run();
    return {};
  }
  if (at === 'GET /data') {
    const row = await db.prepare('SELECT data, version FROM users WHERE id = ?').bind(userId).first();
    return { data: JSON.parse(row.data), version: row.version };
  }
  if (at === 'PUT /data') {
    const body = await readJson(request);
    if (!body.data || typeof body.data !== 'object') throw new Fail(400, 'Yêu cầu không hợp lệ');
    const done = await db
      .prepare('UPDATE users SET data = ?, version = version + 1 WHERE id = ? AND version = ?')
      .bind(JSON.stringify(body.data), userId, Number(body.version))
      .run();
    if (!done.meta.changes) throw new Fail(409, 'Dữ liệu vừa được máy khác cập nhật');
    return { version: Number(body.version) + 1 };
  }
  throw new Fail(404, 'Không có địa chỉ này');
}

export default {
  async fetch(request, env) {
    const allowed = env.ALLOWED_ORIGIN || 'https://gosu821.github.io';
    const headers = {
      'Access-Control-Allow-Origin': allowed,
      'Access-Control-Allow-Headers': 'Authorization, Content-Type',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, OPTIONS',
      'Cache-Control': 'no-store',
      'Content-Type': 'application/json'
    };
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });
    try {
      return new Response(JSON.stringify(await route(request, env.DB)), { status: 200, headers });
    } catch (e) {
      const status = e.status || 500;
      return new Response(JSON.stringify({ error: e.status ? e.message : 'Máy chủ gặp lỗi' }), { status, headers });
    }
  }
};
