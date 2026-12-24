import { describe, it, expect, beforeEach } from 'vitest';
import { currentUser, signIn, signOut, storagePrefix } from './accounts';
import { exportBackup } from './backup';

const an = { id: 'u_an', name: 'An' };
const binh = { id: 'u_binh', name: 'Bình' };
const put = (v) => localStorage.setItem(storagePrefix() + 'notebook', JSON.stringify([{ hanzi: v }]));

describe('accounts', () => {
  beforeEach(() => localStorage.clear());

  it('has nobody signed in at first', () => {
    expect(currentUser()).toBeNull();
    expect(storagePrefix()).toBe('hnn:');
  });

  it('gives the first account the data already on the device and keeps others apart', () => {
    signIn(an, 't1');
    expect(storagePrefix()).toBe('hnn:');
    put('一');
    signIn(binh, 't2');
    expect(storagePrefix()).toBe('hnn@u_binh:');
    put('二');
    expect(exportBackup()).toContain('二');
    expect(exportBackup()).not.toContain('一');
    signOut();
    expect(currentUser()).toBeNull();
    signIn(an, 't3');
    expect(exportBackup()).toContain('一');
    expect(exportBackup()).not.toContain('二');
  });

  it('forgets an old Google sign-in but hands its data to the first new account', () => {
    localStorage.setItem('hnnacc:user', JSON.stringify({ sub: '123', name: 'An' }));
    localStorage.setItem('hnnacc:owner', '123');
    expect(currentUser()).toBeNull();
    signIn(an, 't1');
    expect(storagePrefix()).toBe('hnn:');
  });
});
