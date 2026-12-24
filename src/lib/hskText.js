export const dataLevel = (level) => (level === 'free' ? 4 : Math.min(Math.max(Number(level) || 1, 1), 4));

const splitLine = (line) => {
  const m = /^([^：:]{1,12})[：:](.+)$/.exec(line);
  return m ? { speaker: m[1].trim(), hanzi: m[2].trim(), vi: '' } : { speaker: '', hanzi: line.trim(), vi: '' };
};

const splitSentences = (text) => (String(text || '').match(/[^。！？!?]+[。！？!?]?/g) || []).map((s) => s.trim()).filter(Boolean);

export function normalizeText(t) {
  const title = t.title || `Bài ${t.lesson} · Đoạn ${t.text_no ?? ''}`.trim();
  let lines = [];
  if (Array.isArray(t.lines)) {
    lines = t.lines.map((l) => (typeof l === 'string' ? splitLine(l) : { speaker: l.speaker || '', hanzi: l.hanzi || '', vi: l.vi || '' }));
  } else if (t.hanzi) {
    lines = splitSentences(t.hanzi).map((h) => ({ speaker: '', hanzi: h, vi: '' }));
  }
  return { lesson: t.lesson, title, setting: t.setting || '', vi: t.vi || '', lines };
}

export const fillBlank = (q, answer) => q.replace(/_{2,}/, answer);
