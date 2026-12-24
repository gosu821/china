import { pinyin } from 'pinyin-pro';

const HAN = /\p{Script=Han}/u;

const syl = (text) => pinyin(text, { type: 'array', toneType: 'num' });
const marks = (text) => pinyin(text, { type: 'array' });

// Split "zao3" -> { base: 'zao', tone: '3' }
const split = (p) => {
  const m = /^(.*?)(\d)?$/.exec(p || '');
  return { base: m[1], tone: m[2] || '0' };
};

// Cost to align target syllable t with spoken syllable s.
const subCost = (tc, sc, t, s) => {
  if (tc === sc) return { cost: 0, status: 'ok' };
  const a = split(t);
  const b = split(s);
  if (a.base === b.base && a.tone === b.tone) return { cost: 0, status: 'ok' };
  if (a.base === b.base) return { cost: 0.5, status: 'tone' };
  return { cost: 1, status: 'wrong' };
};

/**
 * Compare what the learner should say with what speech recognition heard.
 * Returns per-char status: ok | tone | wrong | missing | punct, and a 0-100 score.
 */
export function compareSpoken(target, spoken) {
  const targetChars = Array.from(target || '');
  const tIdx = targetChars.map((c, i) => (HAN.test(c) ? i : -1)).filter((i) => i >= 0);
  const tHan = tIdx.map((i) => targetChars[i]);
  const sHan = Array.from(spoken || '').filter((c) => HAN.test(c));

  const tSyl = syl(tHan.join(''));
  const sSyl = syl(sHan.join(''));
  const tMarks = marks(target || '');

  const n = tHan.length;
  const m = sHan.length;
  // dp[i][j] = min cost aligning first i target with first j spoken
  const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = 1; i <= n; i++) dp[i][0] = i;
  for (let j = 1; j <= m; j++) dp[0][j] = j * 0.5; // extra spoken chars cost less
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      const sub = subCost(tHan[i - 1], sHan[j - 1], tSyl[i - 1], sSyl[j - 1]).cost;
      dp[i][j] = Math.min(dp[i - 1][j - 1] + sub, dp[i - 1][j] + 1, dp[i][j - 1] + 0.5);
    }
  }

  const result = new Array(n).fill('missing');
  let i = n;
  let j = m;
  while (i > 0 && j > 0) {
    const s = subCost(tHan[i - 1], sHan[j - 1], tSyl[i - 1], sSyl[j - 1]);
    if (dp[i][j] === dp[i - 1][j - 1] + s.cost) {
      result[i - 1] = s.status;
      i--;
      j--;
    } else if (dp[i][j] === dp[i - 1][j] + 1) {
      result[i - 1] = 'missing';
      i--;
    } else {
      j--;
    }
  }

  const points = result.reduce((sum, st) => sum + (st === 'ok' ? 1 : st === 'tone' ? 0.5 : 0), 0);
  const score = n === 0 ? 0 : Math.round((points / n) * 100);

  let h = 0;
  const chars = targetChars.map((char, k) => {
    if (!HAN.test(char)) return { char, pinyin: '', status: 'punct' };
    const status = result[h++];
    return { char, pinyin: tMarks[k] || '', status };
  });

  return { score, chars };
}
