// In-memory Google sign-in + Drive appDataFolder for tests.
export function fakeGoogle({ profile = { sub: 'g1', name: 'An', email: 'an@example.com' }, scope } = {}) {
  const files = new Map(); // id -> { owner, content }
  const state = { profile, scope: scope ?? 'openid email profile https://www.googleapis.com/auth/drive.appdata' };
  const res = (status, body) => ({ ok: status < 400, status, json: async () => body, text: async () => JSON.stringify(body) });
  const tokens = {};
  const oauth2 = {
    initTokenClient: ({ callback }) => ({
      requestAccessToken: () => {
        const access_token = `t-${state.profile.sub}`;
        tokens[access_token] = state.profile;
        callback({ access_token, expires_in: 3600, scope: state.scope });
      }
    })
  };
  const fetchImpl = async (url, init = {}) => {
    const u = new URL(url);
    const who = tokens[(init.headers?.Authorization || '').replace('Bearer ', '')];
    if (!who) return res(401, {});
    if (u.pathname === '/oauth2/v3/userinfo') return res(200, who);
    const method = init.method || 'GET';
    if (u.pathname === '/drive/v3/files') return res(200, { files: [...files].filter(([, f]) => f.owner === who.sub).map(([id]) => ({ id })) });
    if (u.pathname === '/upload/drive/v3/files' && method === 'POST') {
      const content = init.body.split('\r\n\r\n')[2].split('\r\n--')[0];
      const id = `f${files.size + 1}`;
      files.set(id, { owner: who.sub, content });
      return res(200, { id });
    }
    const up = u.pathname.match(/^\/upload\/drive\/v3\/files\/(.+)$/);
    if (up && method === 'PATCH') {
      files.get(up[1]).content = init.body;
      return res(200, { id: up[1] });
    }
    const get = u.pathname.match(/^\/drive\/v3\/files\/(.+)$/);
    if (get && files.has(get[1])) return res(200, JSON.parse(files.get(get[1]).content));
    return res(404, {});
  };
  return { files, state, fetchImpl, oauth2 };
}
