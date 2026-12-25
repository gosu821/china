import { levelLabel } from './vocab';

const MAX_TURNS = 12;

const scopeText = (level) =>
  level === 'free'
    ? 'Trình độ: không giới hạn. Nói tự nhiên như người bản xứ nói chuyện với bạn bè, dùng từ đời thường, câu ngắn vừa phải.'
    : `Trình độ: ${levelLabel(level)}. Chỉ dùng từ vựng và ngữ pháp trong phạm vi ${levelLabel(level)} trở xuống. Câu ngắn, đơn giản.`;

const toTurns = (history) =>
  history.slice(-MAX_TURNS).map((m) => ({
    role: m.role === 'user' ? 'user' : 'assistant',
    content: m.hanzi
  }));

export function buildChatMessages({ level, history, savedWords = [], knownSample = [], topic = '', memory = '' }) {
  const lines = [
    'Bạn là bạn nói chuyện tiếng Trung (tên 小语) cho người Việt đang học nói. Mục tiêu: người học giao tiếp được và hiểu được.',
    scopeText(level),
    memory ? `Hồ sơ người học (từ các buổi trước, dùng để hỏi han cá nhân hóa): ${memory}` : '',
    topic ? `Chủ đề hội thoại: ${topic}. Đóng vai phù hợp với chủ đề này.` : 'Chủ đề: tự do, hỏi han đời sống hằng ngày.',
    savedWords.length ? `Người học đang ôn các từ sau, hãy khéo léo dùng lại khi tự nhiên: ${savedWords.slice(-30).join('、')}.` : '',
    knownSample.length ? `Từ người học đã biết (ưu tiên dùng): ${knownSample.slice(0, 60).join('、')}.` : '',
    'QUY TẮC:',
    '1. Trả lời câu cuối của người học bằng 1-2 câu tiếng Trung giản thể, tự nhiên như đang nói chuyện, rồi hỏi lại 1 câu để duy trì hội thoại.',
    '2. Nếu câu của người học sai ngữ pháp, sai từ hoặc không tự nhiên, đưa câu đúng vào "correction" kèm giải thích ngắn bằng tiếng Việt. Nếu đúng thì correction = null.',
    '3. Liệt kê trong "newWords" các từ trong câu trả lời có thể mới với người học (tối đa 4).',
    '4. Đưa 2 câu gợi ý ngắn để người học đáp lại.',
    '5. Ghi chủ đề người học đang nói vào "topic" (2-5 chữ tiếng Việt, ví dụ "Ăn uống", "Đi chợ", "Công việc"). Dịch câu cuối của người học (đúng như họ nói) sang tiếng Việt vào "userVi".',
    '6. Chỉ trả về đúng 1 object JSON, không thêm chữ nào khác:',
    '{"topic":"<chủ đề>","userVi":"<nghĩa tiếng Việt câu người học vừa nói>","reply":{"hanzi":"<câu trả lời>","vi":"<dịch tiếng Việt>"},"correction":null | {"hanzi":"<câu đúng>","vi":"<nghĩa>","note":"<giải thích lỗi bằng tiếng Việt>"},"newWords":[{"word":"<từ>","pinyin":"<pinyin có dấu>","vi":"<nghĩa>"}],"suggestions":[{"hanzi":"<câu gợi ý>","vi":"<nghĩa>"}]}'
  ].filter(Boolean);
  return [{ role: 'system', content: lines.join('\n') }, ...toTurns(history)];
}

export function buildTeachMessages({ level, viText, history = [] }) {
  const system = [
    'Bạn là giáo viên tiếng Trung cho người Việt. Người học muốn nói một ý bằng tiếng Trung nhưng chưa biết nói.',
    scopeText(level),
    'Dịch ý của họ sang 1 câu tiếng Trung giản thể tự nhiên, phù hợp ngữ cảnh hội thoại. Liệt kê các từ chính trong câu.',
    'Chỉ trả về đúng 1 object JSON:',
    '{"hanzi":"<câu tiếng Trung>","vi":"<nghĩa tiếng Việt>","words":[{"word":"<từ>","pinyin":"<pinyin có dấu>","vi":"<nghĩa>"}],"note":"<mẹo ngữ pháp ngắn bằng tiếng Việt, hoặc chuỗi rỗng>"}'
  ].join('\n');
  const ctx = history
    .slice(-6)
    .map((m) => `${m.role === 'user' ? 'Người học' : 'Bạn chat'}: ${m.hanzi}`)
    .join('\n');
  const user = `${ctx ? `Hội thoại gần nhất:\n${ctx}\n\n` : ''}Người học muốn nói: "${viText}"`;
  return [
    { role: 'system', content: system },
    { role: 'user', content: user }
  ];
}

const str = (v) => (typeof v === 'string' ? v : '');

const cleanList = (list, keys) =>
  (Array.isArray(list) ? list : [])
    .filter((x) => x && str(x[keys[0]]))
    .map((x) => Object.fromEntries(keys.map((k) => [k, str(x[k])])));

// Small models sometimes echo the Chinese back as the "meaning": mostly Han characters is not Vietnamese.
const vietnamese = (s) => ((s.match(/\p{Script=Han}/gu)?.length || 0) > s.length / 2 ? '' : s);

export function normalizeChatReply(json, rawText = '') {
  if (!json || typeof json !== 'object') {
    return { topic: '', userVi: '', reply: { hanzi: str(rawText).trim(), vi: '' }, correction: null, newWords: [], suggestions: [] };
  }
  const r = json.reply && typeof json.reply === 'object' ? json.reply : json;
  const c = json.correction;
  return {
    topic: vietnamese(str(json.topic)),
    userVi: vietnamese(str(json.userVi)),
    reply: { hanzi: str(r.hanzi), vi: str(r.vi) },
    correction: c && str(c.hanzi) ? { hanzi: str(c.hanzi), vi: str(c.vi), note: str(c.note) } : null,
    newWords: cleanList(json.newWords, ['word', 'pinyin', 'vi']),
    suggestions: cleanList(json.suggestions, ['hanzi', 'vi'])
  };
}

export function normalizeTeachReply(json) {
  if (!json || !str(json.hanzi)) return null;
  return {
    hanzi: str(json.hanzi),
    vi: str(json.vi),
    words: cleanList(json.words, ['word', 'pinyin', 'vi']),
    note: str(json.note)
  };
}

export function buildTopicWordsMessages({ level, topic, exclude = [], count = 12, history = [] }) {
  const system = [
    'Bạn là giáo viên tiếng Trung cho người Việt, đang soạn bộ từ vựng theo chủ đề để người học dùng ngay khi nói.',
    scopeText(level),
    `Soạn ${count} từ/cụm từ thông dụng nhất cho chủ đề "${topic}", ưu tiên từ người học cần để nói tiếp cuộc hội thoại.`,
    exclude.length ? `Bỏ qua các từ người học đã biết: ${exclude.slice(-80).join('、')}.` : '',
    'Mỗi từ kèm 1 câu ví dụ ngắn dùng được ngay trong hội thoại.',
    'Chỉ trả về đúng 1 object JSON:',
    '{"topic":"<chủ đề tiếng Việt>","words":[{"word":"<từ>","pinyin":"<pinyin có dấu>","vi":"<nghĩa>","example":"<câu ví dụ>","exampleVi":"<nghĩa câu>"}]}'
  ]
    .filter(Boolean)
    .join('\n');
  const ctx = history
    .slice(-6)
    .map((m) => `${m.role === 'user' ? 'Người học' : 'Bạn chat'}: ${m.hanzi}`)
    .join('\n');
  return [
    { role: 'system', content: system },
    { role: 'user', content: `${ctx ? `Hội thoại gần nhất:\n${ctx}\n\n` : ''}Chủ đề: ${topic}` }
  ];
}

export function normalizeTopicWords(json, exclude = []) {
  if (!json || typeof json !== 'object') return { topic: '', words: [] };
  const skip = new Set(exclude);
  return {
    topic: vietnamese(str(json.topic)),
    words: cleanList(json.words, ['word', 'pinyin', 'vi', 'example', 'exampleVi']).filter((w) => !skip.has(w.word))
  };
}
