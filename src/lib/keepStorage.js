/** Ask the browser to keep our data even when the device runs low on space. */
export async function keepStorage(nav = globalThis.navigator) {
  try {
    const s = nav?.storage;
    if (!s?.persist) return false;
    return (await s.persisted?.()) || (await s.persist());
  } catch {
    return false;
  }
}
