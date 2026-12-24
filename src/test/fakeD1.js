// Cloudflare D1 look-alike on node:sqlite, for running the real worker in tests.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const { DatabaseSync } = createRequire(import.meta.url)('node:sqlite');

export function fakeD1() {
  const db = new DatabaseSync(':memory:');
  db.exec(readFileSync('server/schema.sql', 'utf8'));
  const prepare = (sql) => {
    let args = [];
    const q = {
      bind: (...a) => ((args = a), q),
      first: async () => db.prepare(sql).get(...args) ?? null,
      run: async () => ({ meta: { changes: Number(db.prepare(sql).run(...args).changes) } })
    };
    return q;
  };
  return { prepare, dump: () => JSON.stringify(['users', 'sessions'].map((t) => db.prepare(`SELECT * FROM ${t}`).all())) };
}
