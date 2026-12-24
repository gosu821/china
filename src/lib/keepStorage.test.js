import { describe, it, expect, vi } from 'vitest';
import { keepStorage } from './keepStorage';

describe('keepStorage', () => {
  it('asks the browser not to evict the learning data', async () => {
    const persist = vi.fn(async () => true);
    await expect(keepStorage({ storage: { persist, persisted: async () => false } })).resolves.toBe(true);
    expect(persist).toHaveBeenCalled();
  });
  it('does not ask again once granted, and survives old browsers', async () => {
    const persist = vi.fn();
    await expect(keepStorage({ storage: { persist, persisted: async () => true } })).resolves.toBe(true);
    expect(persist).not.toHaveBeenCalled();
    await expect(keepStorage({})).resolves.toBe(false);
  });
});
