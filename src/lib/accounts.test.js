import { describe, it, expect, beforeEach } from 'vitest';
import { currentUser, signIn, signOut, storagePrefix } from './accounts';
import { exportBackup } from './backup';

const an = { sub: 'g1', name: 'An', email: 'an@example.com' };
const binh = { sub: 'g2', name: 'Bình', email: 'b@example.com' };
const put = (v) => localStorage.setItem(storagePrefix() + 'notebook', JSON.stringify([{ hanzi: v }]));

describe('accounts', () => {
  beforeEach(() => localStorage.clear());

  it('has nobody signed in at first', () => {
    expect(currentUser()).toBeNull();
    expect(storagePrefix()).toBe('hnn:');
  });

  it('gives the first Google account the data already on the device and keeps others apart', () => {
    signIn(an);
    expect(storagePrefix()).toBe('hnn:');
    put('一');
    signIn(binh);
    expect(storagePrefix()).toBe('hnn@g2:');
    put('二');
    expect(exportBackup()).toContain('二');
    expect(exportBackup()).not.toContain('一');
    signOut();
    expect(currentUser()).toBeNull();
    signIn(an);
    expect(exportBackup()).toContain('一');
    expect(exportBackup()).not.toContain('二');
  });
});
