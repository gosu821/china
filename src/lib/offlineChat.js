// A small scripted partner, so talking works with no API and no network.

const line = (hanzi, vi) => ({ hanzi, vi });

// [topic, words that select it, turns: [question, meaning, answers to suggest]]
const TOPICS = [
  ['Chào hỏi', /再见|拜拜/, [
    ['再见！明天见！', 'Tạm biệt! Mai gặp nhé!', [line('再见！', 'Tạm biệt!'), line('明天见！', 'Mai gặp!')]]
  ]],
  ['Giới thiệu', /叫|名字|我是|岁|越南|中国人/, [
    ['很高兴认识你！你是哪国人？', 'Rất vui được biết bạn! Bạn là người nước nào?', [line('我是越南人。', 'Tôi là người Việt Nam.')]],
    ['你今年多大？', 'Năm nay bạn bao nhiêu tuổi?', [line('我今年二十岁。', 'Năm nay tôi 20 tuổi.')]],
    ['你住在哪儿？', 'Bạn sống ở đâu?', [line('我住在河内。', 'Tôi sống ở Hà Nội.')]]
  ]],
  ['Ăn uống', /吃|喝|饭|面|茶|咖啡|水果|菜|饿|渴/, [
    ['好啊！你喜欢喝什么？', 'Hay đấy! Bạn thích uống gì?', [line('我喜欢喝茶。', 'Tôi thích uống trà.'), line('我喜欢喝咖啡。', 'Tôi thích uống cà phê.')]],
    ['你最喜欢吃什么菜？', 'Bạn thích ăn món gì nhất?', [line('我最喜欢吃面条。', 'Tôi thích ăn mì nhất.')]],
    ['你会做饭吗？', 'Bạn biết nấu ăn không?', [line('我会做饭。', 'Tôi biết nấu ăn.'), line('我不会做饭。', 'Tôi không biết nấu ăn.')]],
    ['今天早上你吃了什么？', 'Sáng nay bạn đã ăn gì?', [line('我吃了米饭。', 'Tôi đã ăn cơm.')]]
  ]],
  ['Công việc & học tập', /工作|上班|学习|学校|老师|学生|汉语|考试|公司/, [
    ['你工作忙不忙？', 'Công việc của bạn có bận không?', [line('很忙。', 'Rất bận.'), line('不太忙。', 'Không bận lắm.')]],
    ['你为什么学汉语？', 'Vì sao bạn học tiếng Trung?', [line('因为我喜欢中国。', 'Vì tôi thích Trung Quốc.')]],
    ['你每天学习多长时间？', 'Mỗi ngày bạn học bao lâu?', [line('我每天学习一个小时。', 'Mỗi ngày tôi học một tiếng.')]]
  ]],
  ['Gia đình', /家|爸爸|妈妈|哥哥|姐姐|弟弟|妹妹|孩子/, [
    ['你家有几口人？', 'Nhà bạn có mấy người?', [line('我家有四口人。', 'Nhà tôi có 4 người.')]],
    ['你爸爸妈妈做什么工作？', 'Bố mẹ bạn làm nghề gì?', [line('我妈妈是老师。', 'Mẹ tôi là giáo viên.')]]
  ]],
  ['Thời tiết', /天气|下雨|很热|很冷|太热|太冷/, [
    ['你喜欢什么天气？', 'Bạn thích thời tiết thế nào?', [line('我喜欢晴天。', 'Tôi thích trời nắng.')]],
    ['今天你那儿热吗？', 'Hôm nay chỗ bạn có nóng không?', [line('今天很热。', 'Hôm nay rất nóng.')]]
  ]],
  ['Mua sắm', /买|钱|贵|便宜|商店/, [
    ['你想买什么？', 'Bạn muốn mua gì?', [line('我想买衣服。', 'Tôi muốn mua quần áo.')]],
    ['这个太贵了吗？', 'Cái này đắt quá à?', [line('太贵了，便宜一点儿吧。', 'Đắt quá, rẻ chút đi.')]]
  ]],
  ['Sở thích', /喜欢|爱好|电影|音乐|运动|看书|游戏|唱歌/, [
    ['你周末喜欢做什么？', 'Cuối tuần bạn thích làm gì?', [line('我喜欢看电影。', 'Tôi thích xem phim.'), line('我喜欢听音乐。', 'Tôi thích nghe nhạc.')]],
    ['你喜欢什么运动？', 'Bạn thích môn thể thao nào?', [line('我喜欢踢足球。', 'Tôi thích đá bóng.')]]
  ]],
  ['Đi lại', /去|旅游|北京|上海|飞机|火车/, [
    ['你想什么时候去？', 'Bạn muốn đi lúc nào?', [line('我想明天去。', 'Tôi muốn đi ngày mai.')]],
    ['你怎么去？', 'Bạn đi bằng gì?', [line('我坐出租车去。', 'Tôi đi taxi.')]]
  ]],
  ['Cảm xúc', /累|忙|高兴|开心|难过|很好|不好|你好/, [
    ['那你今天做什么了？', 'Thế hôm nay bạn đã làm gì?', [line('我今天工作了。', 'Hôm nay tôi đã đi làm.'), line('我在家休息。', 'Tôi nghỉ ở nhà.')]],
    ['你现在想做什么？', 'Bây giờ bạn muốn làm gì?', [line('我想睡觉。', 'Tôi muốn ngủ.'), line('我想喝茶。', 'Tôi muốn uống trà.')]]
  ]]
];

const OTHER = [
  ['是吗？你再说一点儿吧。', 'Vậy à? Bạn nói thêm chút đi.', [line('好的。', 'Được.'), line('我喜欢学汉语。', 'Tôi thích học tiếng Trung.')]],
  ['你今天过得怎么样？', 'Hôm nay của bạn thế nào?', [line('我很好。', 'Tôi khỏe.'), line('我有点儿忙。', 'Tôi hơi bận.')]],
  ['你周末喜欢做什么？', 'Cuối tuần bạn thích làm gì?', [line('我喜欢看电影。', 'Tôi thích xem phim.')]]
];

const match = (text) => TOPICS.find(([, re]) => re.test(text));

/** Same shape as the AI chat reply. */
export function offlineReply(history) {
  const mine = history.filter((m) => m.role === 'user');
  const found = match(mine.at(-1)?.hanzi || '');
  const turns = found ? found[2] : OTHER;
  const asked = mine.filter((m) => match(m.hanzi)?.[0] === found?.[0]).length;
  const [hanzi, vi, suggestions] = turns[Math.max(0, asked - 1) % turns.length];
  return { topic: found?.[0] || '', userVi: '', reply: line(hanzi, vi), correction: null, newWords: [], suggestions };
}

const PHRASES = [
  line('你好！', 'Xin chào'),
  line('谢谢！', 'Cảm ơn'),
  line('对不起。', 'Xin lỗi'),
  line('再见！', 'Tạm biệt'),
  line('我很好。', 'Tôi khỏe'),
  line('我有点儿累。', 'Tôi hơi mệt'),
  line('我很忙。', 'Tôi rất bận'),
  line('我饿了。', 'Tôi đói rồi'),
  line('我渴了。', 'Tôi khát rồi'),
  line('我想喝茶。', 'Tôi muốn uống trà'),
  line('我想喝咖啡。', 'Tôi muốn uống cà phê'),
  line('我想吃饭。', 'Tôi muốn ăn cơm'),
  line('我想睡觉。', 'Tôi muốn ngủ'),
  line('我想回家。', 'Tôi muốn về nhà'),
  line('这个多少钱？', 'Cái này bao nhiêu tiền'),
  line('太贵了！', 'Đắt quá'),
  line('厕所在哪儿？', 'Nhà vệ sinh ở đâu'),
  line('我听不懂。', 'Tôi nghe không hiểu'),
  line('请再说一遍。', 'Xin nói lại lần nữa'),
  line('你叫什么名字？', 'Bạn tên là gì'),
  line('我是越南人。', 'Tôi là người Việt Nam'),
  ...TOPICS.flatMap(([, , turns]) => turns.flatMap(([, , s]) => s))
];

// Lowercase, no punctuation, and "mình/em/anh..." read as "tôi". Tone marks stay: they carry meaning.
const plain = (s) =>
  String(s)
    .normalize('NFC')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .trim()
    .split(/\s+/)
    .map((w, i) => (i === 0 && /^(mình|em|anh|chị|tớ)$/.test(w) ? 'tôi' : w))
    .join(' ');

/** Same shape as the AI "teach me this sentence" reply, or null when we do not have it. */
export function offlineTeach(viText) {
  const hit = PHRASES.find((p) => plain(p.vi) === plain(viText));
  return hit ? { hanzi: hit.hanzi, vi: hit.vi, words: [], note: '' } : null;
}
