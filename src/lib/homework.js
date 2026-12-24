import { compareSpoken } from './scoring';
import { levelLabel } from './vocab';

const TYPES = ['repeat', 'translate', 'answer'];
const str = (v) => (typeof v === 'string' ? v : '');
const HAN = /\p{Script=Han}/gu;

export function buildHomeworkMessages({ level, history = [], savedWords = [], topic = '', count = 6 }) {
  const scope = level === 'free' ? 'không giới hạn trình độ, nói tự nhiên như người bản xứ' : `trong phạm vi ${levelLabel(level)}`;
  const system = [
    'Bạn là giáo viên tiếng Trung giao bài tập về nhà cho người Việt. Bài tập CHỈ luyện NÓI: người học sẽ nói vào micro.',
    `Trình độ: ${scope}.`,
    `Soạn đúng ${count} bài, trộn 3 loại:`,
    '- "repeat": đọc to một câu hữu ích (hanzi = câu cần đọc).',
    '- "translate": prompt = một câu tiếng Việt, người học phải nói bằng tiếng Trung (hanzi = đáp án).',
    '- "answer": question = câu hỏi tiếng Trung, người học trả lời bằng giọng nói (hanzi = câu trả lời mẫu).',
    'Dựa vào cuộc hội thoại gần nhất và các từ người học đang ôn, để bài tập giúp họ nói tốt hơn chính những gì họ cần.',
    savedWords.length ? `Từ đang ôn (dùng lại nhiều): ${savedWords.slice(-30).join('、')}.` : '',
    topic ? `Chủ đề gần đây: ${topic}.` : '',
    'Chỉ trả về đúng 1 object JSON:',
    '{"title":"<tên bài tập ngắn bằng tiếng Việt>","tasks":[{"type":"repeat|translate|answer","prompt":"<hướng dẫn hoặc câu tiếng Việt>","question":"<câu hỏi tiếng Trung, chỉ cho answer>","hanzi":"<câu đích / đáp án / câu mẫu>","vi":"<nghĩa tiếng Việt của hanzi>"}]}'
  ]
    .filter(Boolean)
    .join('\n');
  const ctx = history
    .filter((m) => m.hanzi)
    .slice(-10)
    .map((m) => `${m.role === 'user' ? 'Người học' : 'Bạn chat'}: ${m.hanzi}`)
    .join('\n');
  return [
    { role: 'system', content: system },
    { role: 'user', content: ctx ? `Hội thoại gần nhất:\n${ctx}\n\nHãy giao bài.` : 'Người học chưa nói gì hôm nay. Hãy giao bài khởi động.' }
  ];
}

export function normalizeHomework(json, now = Date.now()) {
  if (!json || !Array.isArray(json.tasks)) return null;
  const tasks = json.tasks
    .filter((t) => t && TYPES.includes(t.type) && str(t.hanzi))
    .map((t, i) => ({
      id: `${now}-${i}`,
      type: t.type,
      prompt: str(t.prompt),
      question: str(t.question),
      hanzi: str(t.hanzi),
      vi: str(t.vi),
      best: null,
      done: false,
      lastSpoken: ''
    }));
  if (!tasks.length) return null;
  return { id: String(now), createdAt: now, title: str(json.title) || 'Bài tập nói', tasks };
}

export function gradeTask(task, spoken) {
  const result = compareSpoken(task.hanzi, spoken);
  if (task.type !== 'answer') return result;
  // Free answers can't match the sample word for word: reward a real sentence.
  const hanCount = (String(spoken || '').match(HAN) || []).length;
  const floor = hanCount >= 3 ? 60 : 0;
  return { ...result, score: Math.max(result.score, floor) };
}

export function recordAttempt(hw, taskId, score, spoken = '') {
  return {
    ...hw,
    tasks: hw.tasks.map((t) => {
      if (t.id !== taskId) return t;
      const best = Math.max(t.best ?? 0, score);
      return { ...t, best, done: best >= 60, lastSpoken: spoken };
    })
  };
}

export function progress(hw) {
  const total = hw?.tasks?.length || 0;
  const done = hw?.tasks?.filter((t) => t.done).length || 0;
  return { done, total, allDone: total > 0 && done === total };
}

const dayKey = (ms) => {
  const d = new Date(ms);
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
};

export function shouldAutoAssign({ homework, online, now = Date.now() }) {
  if (!online) return false;
  if (!homework) return true;
  return dayKey(homework.createdAt) !== dayKey(now);
}
