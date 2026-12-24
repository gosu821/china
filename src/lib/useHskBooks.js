import { useEffect, useState } from 'react';

let cache = null;

/** Lazy-load HSK texts and exercises (big file) only when a tab needs them. */
export function useHskBooks() {
  const [books, setBooks] = useState(cache);
  useEffect(() => {
    if (cache) return;
    let alive = true;
    import('../data/hskData.js').then((m) => {
      cache = { texts: m.HSK_TEXTS, exercises: m.HSK_EXERCISES };
      if (alive) setBooks(cache);
    });
    return () => {
      alive = false;
    };
  }, []);
  return books;
}
