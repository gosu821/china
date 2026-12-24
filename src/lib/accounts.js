// Who is signed in on this device, and where their data lives in localStorage.
const USER = 'hnnacc:user';
const OWNER = 'hnnacc:owner'; // first account keeps the data that was already here

export function currentUser() {
  try {
    return JSON.parse(localStorage.getItem(USER));
  } catch {
    return null;
  }
}

export function storagePrefix() {
  const u = currentUser();
  return !u || localStorage.getItem(OWNER) === u.sub ? 'hnn:' : `hnn@${u.sub}:`;
}

export function signIn({ sub, name, email }) {
  if (!localStorage.getItem(OWNER)) localStorage.setItem(OWNER, sub);
  localStorage.setItem(USER, JSON.stringify({ sub, name, email }));
}

export function signOut() {
  localStorage.removeItem(USER);
  localStorage.removeItem('hnnacc:token');
}
