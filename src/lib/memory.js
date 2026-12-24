// Learner profile the AI keeps between sessions (like Chi-na's "AI memory").
export const MEMORY_EVERY = 6; // update after every 6 learner messages
export const MEMORY_MAX = 600;

export function buildMemoryMessages({ oldMemory = '', history = [] }) {
  const system = [
    'Bạn ghi hồ sơ ngắn về người học tiếng Trung để các buổi nói sau cá nhân hóa hơn.',
    'Cập nhật hồ sơ cũ bằng thông tin mới trong hội thoại: tên, công việc, sở thích, chuyện đời sống họ đã kể, lỗi hay mắc, chủ đề họ thích.',
    'Viết tiếng Việt, gạch đầu dòng ngắn, tối đa 500 ký tự. Bỏ chi tiết nhạy cảm (sức khỏe, tài chính, mật khẩu...).',
    'Chỉ trả về JSON: {"memory":"<hồ sơ mới>"}'
  ].join('\n');
  const ctx = history
    .filter((m) => m.hanzi)
    .slice(-12)
    .map((m) => `${m.role === 'user' ? 'Người học' : 'Bạn chat'}: ${m.hanzi}`)
    .join('\n');
  return [
    { role: 'system', content: system },
    { role: 'user', content: `Hồ sơ cũ: ${oldMemory || '(chưa có)'}\n\nHội thoại gần nhất:\n${ctx}` }
  ];
}

export function normalizeMemory(json, oldMemory = '') {
  const text = typeof json?.memory === 'string' ? json.memory.trim() : '';
  return text ? text.slice(0, MEMORY_MAX) : oldMemory;
}

export const shouldUpdateMemory = (userCount, lastCount) => userCount - lastCount >= MEMORY_EVERY;
