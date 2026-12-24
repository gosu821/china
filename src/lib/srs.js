export const DAY = 24 * 60 * 60 * 1000;
const INTERVAL_DAYS = [0, 1, 3, 7, 14, 30, 60];
const RETRY_MS = 10 * 60 * 1000;
const MAX_BOX = INTERVAL_DAYS.length - 1;

export function addWord(book, entry, now = Date.now()) {
  if (book.some((c) => c.hanzi === entry.hanzi)) return book;
  return [
    ...book,
    {
      hanzi: entry.hanzi,
      pinyin: entry.pinyin || '',
      meaning: entry.meaning || entry.vi || '',
      example: entry.example || '',
      exampleVi: entry.exampleVi || '',
      topic: entry.topic || '',
      box: 0,
      due: now,
      addedAt: now,
      updatedAt: now
    }
  ];
}

export function review(card, good, now = Date.now()) {
  if (!good) return { ...card, box: 0, due: now + RETRY_MS, updatedAt: now };
  const box = Math.min((card.box || 0) + 1, MAX_BOX);
  return { ...card, box, due: now + INTERVAL_DAYS[box] * DAY, updatedAt: now };
}

export function dueCards(book, now = Date.now()) {
  return book.filter((c) => c.due <= now).sort((a, b) => a.due - b.due);
}
