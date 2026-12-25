import { BookMarked, Layers, Headphones, BookOpen, ClipboardCheck } from 'lucide-react';

export const STUDY = [
  { id: 'so-chu', name: 'Sổ chữ', hint: 'Ôn lại chữ đã lưu, tập viết', icon: BookMarked },
  { id: 'tu-vung', name: 'Từ vựng', hint: 'Thẻ từ, từ mới mỗi ngày, phiên âm', icon: Layers },
  { id: 'nghe', name: 'Nghe', hint: 'Nghe câu rồi chọn nghĩa', icon: Headphones },
  { id: 'doc', name: 'Đọc', hint: 'Đọc hội thoại, đọc to để chấm', icon: BookOpen },
  { id: 'quiz', name: 'Quiz', hint: 'Câu hỏi theo từng bài', icon: ClipboardCheck }
];
