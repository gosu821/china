import { GIST_FILE } from '../lib/gistSync';

// In-memory fake of the GitHub Gist API.
export function fakeGitHub(initialGists = []) {
  const gists = initialGists.map((g) => ({ ...g }));
  const calls = [];
  const res = (status, body) => ({ ok: status < 300, status, json: async () => body, text: async () => JSON.stringify(body) });
  const fn = async (url, init = {}) => {
    const method = init.method || 'GET';
    calls.push({ method, url, auth: init.headers?.Authorization });
    if (init.headers?.Authorization !== 'Bearer ghp_ok') return res(401, { message: 'Bad credentials' });
    const u = new URL(url);
    if (method === 'GET' && u.pathname === '/gists') return res(200, gists.map((g) => ({ id: g.id, description: g.description, files: { [GIST_FILE]: {} } })));
    if (method === 'POST' && u.pathname === '/gists') {
      const body = JSON.parse(init.body);
      const g = { id: `g${gists.length + 1}`, description: body.description, public: body.public, content: body.files[GIST_FILE].content };
      gists.push(g);
      return res(201, { id: g.id });
    }
    const m = /^\/gists\/(.+)$/.exec(u.pathname);
    const g = m && gists.find((x) => x.id === m[1]);
    if (!g) return res(404, { message: 'Not Found' });
    if (method === 'GET') return res(200, { id: g.id, files: { [GIST_FILE]: { content: g.content, truncated: false } } });
    if (method === 'PATCH') {
      g.content = JSON.parse(init.body).files[GIST_FILE].content;
      return res(200, { id: g.id });
    }
    return res(400, {});
  };
  fn.calls = calls;
  fn.gists = gists;
  return fn;
}

