import { useState, useEffect } from 'react';

import { storagePrefix } from './accounts';

const read = (key, fallback) => {
  try {
    const raw = localStorage.getItem(storagePrefix() + key);
    return raw == null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
};

export function usePersistentState(key, fallback) {
  const [value, setValue] = useState(() => read(key, fallback));
  useEffect(() => {
    try {
      localStorage.setItem(storagePrefix() + key, JSON.stringify(value));
    } catch {
      /* storage full or blocked */
    }
  }, [key, value]);
  return [value, setValue];
}
