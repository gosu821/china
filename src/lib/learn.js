// Daily new words and the pinyin table, built from the local HSK lists (levels 1-4).
import { pinyin } from 'pinyin-pro';

export const DAILY_COUNT = 5;
const LOCAL_MAX = 4;

export const localDay = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

const byLesson = (a, b) => a.level - b.level || a.lesson - b.lesson;

/** Next unseen words. Levels above the local lists give [] (the AI supplies them). */
export function pickDaily({ words, level, seen = [], count = DAILY_COUNT }) {
  const skip = new Set(seen);
  return words
    .filter((w) => (level === 'free' || w.level === level) && !skip.has(w.hanzi))
    .sort(byLesson)
    .slice(0, count)
    .map((w) => ({ word: w.hanzi, pinyin: w.pinyin, vi: w.meaning, example: w.example?.hanzi || '', exampleVi: w.example?.vi || '' }));
}

/** [{initial, syllables: [{syllable, examples}]}]. Free mode and HSK 5+ show every local level. */
export function syllableGroups(words, level) {
  const all = level === 'free' || level > LOCAL_MAX;
  const found = new Map();
  for (const w of words.filter((x) => all || x.level === level).sort(byLesson)) {
    const opts = { type: 'array', nonZh: 'removed' };
    const plain = pinyin(w.hanzi, { ...opts, toneType: 'none' });
    const initials = pinyin(w.hanzi, { ...opts, pattern: 'initial' });
    plain.forEach((syllable, i) => {
      const item = found.get(syllable) || { syllable, initial: initials[i] || '', examples: [] };
      if (item.examples.length < 4 && !item.examples.some((e) => e.hanzi === w.hanzi))
        item.examples.push({ hanzi: w.hanzi, pinyin: w.pinyin, meaning: w.meaning });
      found.set(syllable, item);
    });
  }
  const order = ['', 'b', 'p', 'm', 'f', 'd', 't', 'n', 'l', 'g', 'k', 'h', 'j', 'q', 'x', 'zh', 'ch', 'sh', 'r', 'z', 'c', 's', 'y', 'w'];
  return order
    .map((initial) => ({
      initial,
      syllables: [...found.values()].filter((s) => s.initial === initial).sort((a, b) => a.syllable.localeCompare(b.syllable))
    }))
    .filter((g) => g.syllables.length);
}
