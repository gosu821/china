import { useEffect, useState } from 'react';

const EVENT = 'hnn:route';
const read = () => window.location.hash.replace(/^#\/?/, '');

/** Hash routes, so the phone's Back button works. */
export function go(path) {
  window.location.hash = `#/${path}`;
  // hashchange is async; screens should switch right away.
  window.dispatchEvent(new Event(EVENT));
}

export function useRoute() {
  const [path, setPath] = useState(read);
  useEffect(() => {
    const on = () => setPath(read());
    on();
    window.addEventListener('hashchange', on);
    window.addEventListener(EVENT, on);
    return () => {
      window.removeEventListener('hashchange', on);
      window.removeEventListener(EVENT, on);
    };
  }, []);
  return path.split('/');
}
