// Who is signed in on this device, and where their data lives in localStorage.
const USER = 'hnnacc:user';
const OWNER = 'hnnacc:owner'; // first account keeps the data that was already here
const TOKEN = 'hnnacc:token';

export function currentUser() {
  try {
    const u = JSON.parse(localStorage.getItem(USER));
    return u?.id ? u : null;
  } catch {
    return null;
  }
}

export function storagePrefix() {
  const u = currentUser();
  return !u || localStorage.getItem(OWNER) === u.id ? 'hnn:' : `hnn@${u.id}:`;
}

export const sessionToken = () => localStorage.getItem(TOKEN) || '';

export function signIn({ id, name }, token) {
  if (!localStorage.getItem(OWNER)?.startsWith('u_')) localStorage.setItem(OWNER, id);
  localStorage.setItem(USER, JSON.stringify({ id, name }));
  localStorage.setItem(TOKEN, token);
}

export function signOut() {
  localStorage.removeItem(USER);
  localStorage.removeItem(TOKEN);
}
