import { describe, it, expect, beforeEach } from 'vitest';
import { mergeData, syncNow, GIST_DESC, SYNC_KEYS } from './gistSync';
import { fakeGitHub } from '../test/fakeGitHub';

beforeEach(() => localStorage.clear());

const put = (k, v) => localStorage.setItem(`hnn:${k}`, JSON.stringify(v));
const get = (k) => JSON.parse(localStorage.getItem(`hnn:${k}`));

describe('mergeData', () => {
  it('unions notebook cards, keeping the most recently updated copy', () => {
    const local = { notebook: [{ hanzi: '米饭', box: 2, updatedAt: 20 }, { hanzi: '茶', box: 0, updatedAt: 5 }] };
    const remote = { notebook: [{ hanzi: '米饭', box: 1, updatedAt: 10 }, { hanzi: '面条', box: 0, updatedAt: 7 }] };
    const m = mergeData(local, remote);
    expect(m.notebook.map((c) => c.hanzi).sort()).toEqual(['米饭', '茶', '面条'].sort());
    expect(m.notebook.find((c) => c.hanzi === '米饭').box).toBe(2);
  });

  it('does not bring back words deleted on another device', () => {
    const local = { notebook: [{ hanzi: '茶', updatedAt: 5 }], notebookDeleted: {} };
    const remote = { notebook: [], notebookDeleted: { 茶: 9 } };
    const m = mergeData(local, remote);
    expect(m.notebook).toEqual([]);
    expect(m.notebookDeleted).toEqual({ 茶: 9 });
  });

  it('keeps a word re-added after it was deleted', () => {
    const m = mergeData({ notebook: [{ hanzi: '茶', updatedAt: 20 }] }, { notebookDeleted: { 茶: 9 } });
    expect(m.notebook.map((c) => c.hanzi)).toEqual(['茶']);
  });

  it('keeps the newer homework and merges best scores of the same homework', () => {
    const hw = (best) => ({ id: 'h1', createdAt: 100, tasks: [{ id: 't1', best, done: best >= 60 }] });
    expect(mergeData({ homework: hw(40) }, { homework: hw(80) }).homework.tasks[0]).toMatchObject({ best: 80, done: true });
    const newer = { id: 'h2', createdAt: 200, tasks: [] };
    expect(mergeData({ homework: hw(40) }, { homework: newer }).homework.id).toBe('h2');
  });

  it('unions topic packs, extra entries and quiz answers', () => {
    const m = mergeData(
      { topicPacks: { A: [{ word: '一' }] }, extraEntries: [{ word: '一' }], 'quiz:1': { idx: 3, answers: { 0: '吗' } } },
      { topicPacks: { B: [{ word: '二' }] }, extraEntries: [{ word: '二' }], 'quiz:1': { idx: 5, answers: { 1: '哪' } } }
    );
    expect(Object.keys(m.topicPacks).sort()).toEqual(['A', 'B']);
    expect(m.extraEntries.map((e) => e.word).sort()).toEqual(['一', '二']);
    expect(m['quiz:1']).toEqual({ idx: 5, answers: { 0: '吗', 1: '哪' } });
  });

  it('keeps the newer AI memory', () => {
    const m = mergeData({ aiMemory: 'cũ', aiMemoryAt: 1 }, { aiMemory: 'mới', aiMemoryAt: 2 });
    expect(m.aiMemory).toBe('mới');
    expect(m.aiMemoryAt).toBe(2);
  });

  it('only syncs learning data, not chat or settings', () => {
    expect(SYNC_KEYS).not.toContain('settings');
    expect(SYNC_KEYS).not.toContain('chat');
  });
});

describe('syncNow', () => {
  it('creates a private gist on first sync and uploads local data', async () => {
    put('notebook', [{ hanzi: '米饭', updatedAt: 1 }]);
    put('settings', { apiKey: 'sk-secret' });
    const gh = fakeGitHub();
    const r = await syncNow({ token: 'ghp_ok', fetchImpl: gh });
    expect(r.gistId).toBe('g1');
    expect(gh.gists[0].public).toBe(false);
    expect(gh.gists[0].description).toBe(GIST_DESC);
    expect(gh.gists[0].content).toContain('米饭');
    expect(gh.gists[0].content).not.toContain('sk-secret');
  });

  it('finds the existing gist on a second device and merges both ways', async () => {
    const gh = fakeGitHub([{ id: 'g9', description: GIST_DESC, content: JSON.stringify({ app: 'han-ngu-noi', data: { notebook: [{ hanzi: '面条', updatedAt: 3 }] } }) }]);
    put('notebook', [{ hanzi: '米饭', updatedAt: 1 }]);
    const r = await syncNow({ token: 'ghp_ok', fetchImpl: gh });
    expect(r.gistId).toBe('g9');
    expect(r.localChanged).toBe(true);
    expect(get('notebook').map((c) => c.hanzi).sort()).toEqual(['米饭', '面条'].sort());
    expect(gh.gists[0].content).toContain('米饭');
  });

  it('reports no local change when nothing new came from the gist', async () => {
    put('notebook', [{ hanzi: '米饭', updatedAt: 1 }]);
    const gh = fakeGitHub();
    const first = await syncNow({ token: 'ghp_ok', fetchImpl: gh });
    const second = await syncNow({ token: 'ghp_ok', gistId: first.gistId, fetchImpl: gh });
    expect(second.localChanged).toBe(false);
  });

  it('throws a readable error for a bad token', async () => {
    await expect(syncNow({ token: 'bad', fetchImpl: fakeGitHub() })).rejects.toThrow(/401/);
  });
});
