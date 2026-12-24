export const LEVELS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 'free'];

export const levelLabel = (level) => (level === 'free' ? 'Tự do' : `HSK ${level}`);

const HAN = /\p{Script=Han}/u;

export function vocabUpTo(words, level) {
  if (level === 'free') return words;
  return words.filter((w) => w.level <= level);
}

/**
 * Build a lookup of hanzi -> entry. Extra entries (from AI replies, saved words)
 * use { word, pinyin, vi } and override HSK entries with the same text.
 */
export function buildDict(words, extra = []) {
  const map = new Map();
  for (const w of words) {
    if (!map.has(w.hanzi)) map.set(w.hanzi, { hanzi: w.hanzi, pinyin: w.pinyin, meaning: w.meaning, level: w.level, example: w.example });
  }
  for (const e of extra) {
    const hanzi = e.word || e.hanzi;
    if (!hanzi) continue;
    map.set(hanzi, { hanzi, pinyin: e.pinyin || '', meaning: e.vi || e.meaning || '', level: e.level ?? null });
  }
  let maxLen = 1;
  for (const k of map.keys()) maxLen = Math.max(maxLen, Array.from(k).length);
  return { map, maxLen };
}

// Greedy longest-match segmentation.
export function segment(text, dict) {
  const chars = Array.from(text || '');
  const out = [];
  let i = 0;
  while (i < chars.length) {
    if (!HAN.test(chars[i])) {
      out.push({ text: chars[i], entry: null, han: false });
      i++;
      continue;
    }
    let found = null;
    for (let len = Math.min(dict.maxLen, chars.length - i); len >= 1; len--) {
      const piece = chars.slice(i, i + len).join('');
      if (dict.map.has(piece)) {
        found = { text: piece, entry: dict.map.get(piece), han: true };
        break;
      }
    }
    if (!found) found = { text: chars[i], entry: null, han: true };
    out.push(found);
    i += Array.from(found.text).length;
  }
  return out;
}

// Chars the learner likely doesn't know yet at this level.
export function newCharsIn(text, words, level, savedWords = []) {
  const known = new Set();
  for (const w of vocabUpTo(words, level)) for (const c of w.hanzi) known.add(c);
  for (const s of savedWords) for (const c of s) known.add(c);
  const out = [];
  for (const c of Array.from(text || '')) {
    if (HAN.test(c) && !known.has(c) && !out.includes(c)) out.push(c);
  }
  return out;
}
