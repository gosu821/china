// ==============================================================================
// HÁN NGỮ THÔNG — TRỌN BỘ DỮ LIỆU HSK 1 ĐẾN HSK 4 (ES Module cho React / Vite)
// Nguồn: 10 file PDF Giáo trình 新HSK教程 3.0 (HSK 1, 2, 3, 4A, 4B)
// Thống kê: 1.831 từ vựng | 127 bài hội thoại/đọc | 477 câu bài tập
// ==============================================================================

export const HSK_META = {
  "title": "Hán Ngữ Thông — Trọn bộ Giáo trình HSK 3.0 (HSK 1–4)",
  "counts": {
    "hsk1_words": 329,
    "hsk2_words": 214,
    "hsk3_words": 491,
    "hsk4_words": 797,
    "total_words": 1831,
    "hsk1_texts": 45,
    "hsk2_texts": 51,
    "hsk3_texts": 21,
    "hsk4_texts": 10,
    "total_texts": 127,
    "hsk1_exercises": 58,
    "hsk2_exercises": 99,
    "hsk3_exercises": 180,
    "hsk4_exercises": 140,
    "total_exercises": 477
  }
};

export const HSK1_RAW_VOCAB = [
  "1|你好|nǐ hǎo|Xin chào|AI小语，你好！|Xin chào AI Tiểu Ngữ!",
  "1|大家|dàjiā|Mọi người|大家好！|Chào mọi người!",
  "1|好|hǎo|Tốt, khỏe|老师好！|Chào thầy/cô ạ!",
  "1|学生|xuéshēng|Học sinh, sinh viên|学生们都很喜欢王老师。|Các học sinh đều rất thích cô Vương.",
  "1|们|men|Các (hậu tố số nhiều)|你们好！|Chào các bạn!",
  "1|老师|lǎoshī|Giáo viên, thầy/cô|老师，您好！|Em chào thầy/cô ạ!",
  "1|您|nín|Ngài, ông/bà, anh/chị (kính trọng)|王老师，您好！|Em chào cô Vương ạ!",
  "1|你们|nǐmen|Các bạn|你们都是大学生。|Các bạn đều là sinh viên.",
  "1|谢谢|xièxie|Cảm ơn|谢谢你的帮助。|Cảm ơn sự giúp đỡ của bạn.",
  "1|不客气|bú kèqi|Đừng khách sáo, không có gì|谢谢！— 不客气！|Cảm ơn! — Không có gì!",
  "1|同学|tóngxué|Bạn học|同学们，再见！|Tạm biệt các bạn học!",
  "1|再见|zàijiàn|Tạm biệt|老师，再见！|Tạm biệt thầy/cô ạ!",
  "2|请问|qǐngwèn|Xin hỏi|请问，你叫什么名字？|Xin hỏi, bạn tên là gì?",
  "2|你|nǐ|Bạn, cậu|你叫什么名字？|Bạn tên là gì?",
  "2|叫|jiào|Tên là, gọi là|我叫陈天中。|Tôi tên là Trần Thiên Trung.",
  "2|什么|shénme|Cái gì|你叫什么名字？|Bạn tên là gì?",
  "2|名字|míngzi|Tên|你的名字真好听。|Tên của bạn hay thật đấy.",
  "2|我|wǒ|Tôi|我叫李文。|Tôi tên là Lý Văn.",
  "2|不|bù|Không|我不是安妮，我是白家月。|Tôi không phải Annie, tôi là Bạch Gia Nguyệt.",
  "2|是|shì|Là|我是学生。|Tôi là học sinh.",
  "2|对不起|duìbuqǐ|Xin lỗi|对不起，我认错人了。|Xin lỗi, tôi nhận nhầm người rồi.",
  "2|没关系|méi guānxi|Không sao đâu|对不起！— 没关系！|Xin lỗi! — Không sao đâu!",
  "2|没事|méishì|Không sao, không có gì|没事，我们刚开始。|Không sao đâu, chúng ta mới bắt đầu.",
  "2|很|hěn|Rất|很高兴认识你。|Rất vui được làm quen với bạn.",
  "2|高兴|gāoxìng|Vui mừng|认识你我也很高兴。|Quen bạn tôi cũng rất vui.",
  "2|认识|rènshi|Quen biết|很高兴认识你。|Rất vui được làm quen với bạn.",
  "2|也|yě|Cũng|我也很高兴。|Tôi cũng rất vui.",
  "3|人|rén|Người|我是中国人。|Tôi là người Trung Quốc.",
  "3|的|de|Của (trợ từ kết cấu)|我的中文老师也是中国人。|Giáo viên tiếng Trung của tôi cũng là người Trung Quốc.",
  "3|中国|Zhōngguó|Trung Quốc|我是中国人。|Tôi là người Trung Quốc.",
  "3|法国|Fǎguó|Pháp|我是法国人。|Tôi là người Pháp.",
  "3|中文|Zhōngwén|Tiếng Trung|我的中文老师是王一飞。|Giáo viên tiếng Trung của tôi là Vương Nhất Phi.",
  "3|这|zhè|Đây, này|这是谁？|Đây là ai?",
  "3|谁|shéi|Ai|这是我女朋友。|Đây là bạn gái tôi.",
  "3|女朋友|nǚpéngyou|Bạn gái|你女朋友是哪国人？|Bạn gái cậu là người nước nào?",
  "3|哪|nǎ|Nào|你是哪国人？|Bạn là người nước nào?",
  "3|国|guó|Nước, quốc gia|她是泰国人。|Cô ấy là người Thái Lan.",
  "3|她|tā|Cô ấy, chị ấy|她也是泰国人。|Cô ấy cũng là người Thái Lan.",
  "3|泰国|Tàiguó|Thái Lan|陈天中是泰国人。|Trần Thiên Trung là người Thái Lan.",
  "3|喂|wèi|A lô (nghe điện thoại)|喂，一飞！|A lô, Nhất Phi à!",
  "3|姐姐|jiějie|Chị gái|姐姐，你工作忙吗？|Chị ơi, công việc chị có bận không?",
  "3|工作|gōngzuò|Công việc|你工作还忙吗？|Công việc của em vẫn bận à?",
  "3|还|hái|Vẫn, còn|对，还很忙。|Vâng, vẫn rất bận.",
  "3|忙|máng|Bận|我不太忙。|Tôi không bận lắm.",
  "3|吗|ma|Không? (trợ từ nghi vấn)|你也很忙吗？|Bạn cũng rất bận à?",
  "3|对|duì|Đúng, vâng|对，还很忙。|Đúng vậy, vẫn rất bận.",
  "3|太|tài|Quá, lắm|我不太忙。|Tôi không bận lắm.",
  "3|我们|wǒmen|Chúng tôi, chúng ta|我们很想你。|Chúng tôi rất nhớ em.",
  "3|想|xiǎng|Nhớ|我也想你们。|Em cũng nhớ mọi người.",
  "4|有|yǒu|Có|她有二十个学生。|Cô ấy có hai mươi học sinh.",
  "4|多少|duōshao|Bao nhiêu|她有多少个学生？|Cô ấy có bao nhiêu học sinh?",
  "4|个|gè|Cái, người (lượng từ chung)|我有两个孩子。|Tôi có hai đứa con.",
  "4|哥哥|gēge|Anh trai|我有两个哥哥。|Tôi có hai anh trai.",
  "4|呢|ne|Còn... thì sao? (trợ từ nghi vấn)|我有两个哥哥，你呢？|Tôi có hai anh trai, còn bạn?",
  "4|没有|méiyǒu|Không có|我没有哥哥。|Tôi không có anh trai.",
  "4|家|jiā|Nhà, gia đình|你家有几口人？|Nhà bạn có mấy người?",
  "4|几|jǐ|Mấy|你儿子几岁？|Con trai anh mấy tuổi?",
  "4|口|kǒu|Người (lượng từ cho thành viên gia đình)|我家有四口人。|Nhà tôi có bốn người.",
  "4|爸爸|bàba|Bố, ba|我家有爸爸、妈妈和我。|Nhà tôi có bố, mẹ và tôi.",
  "4|妈妈|māma|Mẹ, má|妈妈今年五十岁。|Mẹ năm nay 50 tuổi.",
  "4|妹妹|mèimei|Em gái|我有一个妹妹。|Tôi có một em gái.",
  "4|和|hé|Và|爸爸、妈妈、妹妹和我。|Bố, mẹ, em gái và tôi.",
  "4|儿子|érzi|Con trai|这是您儿子吗？|Đây là con trai chị ạ?",
  "4|孩子|háizi|Con cái, trẻ em|我有两个孩子。|Tôi có hai đứa con.",
  "4|女儿|nǚ'ér|Con gái|一个儿子，一个女儿。|Một con trai, một con gái.",
  "4|岁|suì|Tuổi|他今年五岁。|Năm nay bé năm tuổi.",
  "4|他|tā|Anh ấy, ông ấy|他今年五岁。|Bé năm nay năm tuổi.",
  "4|今年|jīnnián|Năm nay|她今年十二岁。|Năm nay bé mười hai tuổi.",
  "4|多|duō|Bao nhiêu (hỏi tuổi/mức độ)|您女儿多大？|Con gái chị bao nhiêu tuổi rồi?",
  "4|大|dà|Lớn, tuổi|她今年十二。|Bé năm nay mười hai.",
  "5|今天|jīntiān|Hôm nay|今天几号？|Hôm nay ngày mấy?",
  "5|号|hào|Ngày (trong tháng)|今天9月8号。|Hôm nay là ngày 8 tháng 9.",
  "5|月|yuè|Tháng|今天9月8号。|Hôm nay là ngày 8 tháng 9.",
  "5|日|rì|Ngày (trang trọng/viết)|2025年5月22日。|Ngày 22 tháng 5 năm 2025.",
  "5|星期|xīngqī|Tuần, thứ|今天星期几？|Hôm nay thứ mấy?",
  "5|星期日|Xīngqīrì|Chủ nhật|今天星期日，我休息。|Hôm nay Chủ nhật, tôi nghỉ.",
  "5|星期天|Xīngqītiān|Chủ nhật|星期天我也做饭。|Chủ nhật tôi cũng nấu cơm.",
  "5|休息|xiūxi|Nghỉ ngơi|今天我休息。|Hôm nay tôi nghỉ.",
  "5|会|huì|Biết (qua học tập), có thể|你会做饭吗？|Bạn biết nấu cơm không?",
  "5|做饭|zuò fàn|Nấu cơm|我会做饭。|Tôi biết nấu cơm.",
  "5|做|zuò|Làm, nấu|你会做什么？|Bạn biết làm món gì?",
  "5|面条儿|miàntiáor|Mì, mì sợi|我会做面条儿。|Tôi biết làm mì.",
  "5|饺子|jiǎozi|Sủi cảo, há cảo|我会做面条儿和饺子。|Tôi biết làm mì và sủi cảo.",
  "5|一些|yìxiē|Một vài, một số|我也会做一些菜。|Tôi cũng biết nấu một vài món.",
  "5|菜|cài|Món ăn|你会做这两个菜吗？|Bạn biết nấu hai món này không?",
  "5|下班|xiàbān|Tan làm|同乐，下班吗？|Đồng Lạc, tan làm chưa?",
  "5|新|xīn|Mới|这是你的新电脑吗？|Đây là máy tính mới của cậu à?",
  "5|电脑|diànnǎo|Máy tính|是的，是我的新电脑。|Vâng, là máy tính mới của tôi.",
  "5|真|zhēn|Thật là, thật sự|真好看！|Đẹp thật đấy!",
  "5|好看|hǎokàn|Đẹp|你的新电脑真好看！|Máy tính mới của cậu đẹp quá!",
  "5|喜欢|xǐhuan|Thích|我也很喜欢它。|Tôi cũng rất thích nó.",
  "5|它|tā|Nó (chỉ vật)|我也很喜欢它。|Tôi cũng rất thích nó.",
  "6|手机|shǒujī|Điện thoại di động|你的手机号是多少？|Số điện thoại của cậu là bao nhiêu?",
  "6|电话|diànhuà|Điện thoại, cuộc gọi|我给你打电话。|Tôi gọi điện cho bạn.",
  "6|号|hào|Số|我的手机号是13552721160。|Số điện thoại của tôi là 13552721160.",
  "6|明天|míngtiān|Ngày mai|家月，明天你去哪儿？|Gia Nguyệt, ngày mai cậu đi đâu?",
  "6|去|qù|Đi|我想去超市买东西。|Mình muốn đi siêu thị mua đồ.",
  "6|哪儿|nǎr|Đâu, ở đâu|你去超市买什么？|Cậu đi siêu thị mua gì?",
  "6|想|xiǎng|Muốn, dự định|我想买些牛奶。|Mình muốn mua ít sữa.",
  "6|超市|chāoshì|Siêu thị|我们去超市吧。|Chúng mình đi siêu thị đi.",
  "6|买|mǎi|Mua|我想去超市买东西。|Mình muốn đi siêu thị mua đồ.",
  "6|东西|dōngxi|Đồ đạc, thứ gì đó|我想买些东西。|Tôi muốn mua một ít đồ.",
  "6|些|xiē|Một vài, một ít|我想买些牛奶。|Tôi muốn mua ít sữa.",
  "6|牛奶|niúnǎi|Sữa bò|我每天喝牛奶。|Tôi uống sữa mỗi ngày.",
  "6|吃|chī|Ăn|星期天我们去哪儿吃晚饭？|Chủ nhật mình đi đâu ăn tối?",
  "6|晚饭|wǎnfàn|Bữa tối|我们去西安饭店吃晚饭。|Chúng mình đi nhà hàng Tây An ăn tối.",
  "6|那边|nàbiān|Bên kia, chỗ đó|那边的包子非常好吃。|Bánh bao bên đó rất ngon.",
  "6|包子|bāozi|Bánh bao|我想吃包子。|Con muốn ăn bánh bao.",
  "6|非常|fēicháng|Rất, vô cùng|这些包子非常好吃。|Những chiếc bánh bao này cực kỳ ngon.",
  "6|好吃|hǎochī|Ngon|那边的包子非常好吃。|Bánh bao bên đó rất ngon.",
  "6|米饭|mǐfàn|Cơm|妈妈，我想吃米饭。|Mẹ ơi, con muốn ăn cơm.",
  "6|怎么|zěnme|Như thế nào, bằng cách nào|我们怎么去？|Chúng mình đi bằng gì?",
  "6|坐|zuò|Ngồi, đi (phương tiện)|坐出租车去。|Đi taxi tới đó.",
  "6|出租车|chūzūchē|Xe taxi|我们坐出租车去超市。|Chúng mình đi taxi tới siêu thị.",
  "6|西安饭店|Xī'ān Fàndiàn|Nhà hàng Tây An|我还想去西安饭店。|Tôi vẫn muốn đến nhà hàng Tây An.",
  "7|现在|xiànzài|Bây giờ|现在几点？|Bây giờ mấy giờ rồi?",
  "7|点|diǎn|Giờ|现在八点四十。|Bây giờ là 8 giờ 40.",
  "7|早上|zǎoshang|Buổi sáng (sáng sớm)|早上八点四十。|8 giờ 40 sáng.",
  "7|上午|shàngwǔ|Buổi sáng|我上午十点十分有课。|Sáng nay tôi có tiết lúc 10 giờ 10.",
  "7|分|fēn|Phút|我上午十点十分有课。|Sáng nay tôi có tiết lúc 10 giờ 10.",
  "7|课|kè|Tiết học, bài học|她星期天没有课。|Chủ nhật cô ấy không có tiết.",
  "7|下午|xiàwǔ|Buổi chiều|我们下午两点见吧。|Chúng mình gặp nhau lúc 2 giờ chiều nhé.",
  "7|见|jiàn|Gặp|下午两点见。|2 giờ chiều gặp nhé.",
  "7|吧|ba|Nhé, đi (trợ từ đề nghị)|我们去西安饭店吃晚饭吧。|Chúng mình đi nhà hàng Tây An ăn tối nhé.",
  "7|电影院|diànyǐngyuàn|Rạp chiếu phim|我想去电影院看电影。|Tôi muốn đến rạp xem phim.",
  "7|看|kàn|Xem, nhìn, đọc|我想去电影院看电影。|Tôi muốn đi xem phim.",
  "7|电影|diànyǐng|Phim|下午你去看电影吗？|Chiều nay cậu có đi xem phim không?",
  "7|事|shì|Việc, chuyện|下午还有事呢。|Buổi chiều vẫn còn việc đấy.",
  "7|上课|shàngkè|Lên lớp, vào học|我明天下午两点还上课呢。|Chiều mai 2 giờ tôi vẫn còn tiết học.",
  "7|呢|ne|Đấy, mà (trợ từ nhấn mạnh)|我明天下午两点还上课呢。|Chiều mai 2 giờ tôi vẫn có tiết đấy.",
  "7|半|bàn|Rưỡi, một nửa|四点半下课。|4 giờ rưỡi tan học.",
  "7|下课|xiàkè|Tan học|我们中午十二点半下课。|Trưa nay 12 giờ rưỡi chúng tôi tan học.",
  "7|在|zài|Ở, tại|我在家里呢。|Tôi đang ở nhà đây.",
  "7|家|jiā|Nhà|我在家里呢。|Tôi đang ở nhà.",
  "7|里|li|Bên trong|你在哪儿呢？— 我在家里。|Bạn ở đâu? — Tôi ở trong nhà.",
  "7|晚上|wǎnshang|Buổi tối|我晚上六点半下班。|Tối nay 6 giờ rưỡi tôi tan làm.",
  "7|医院|yīyuàn|Bệnh viện|我八点去医院上班。|8 giờ tôi đi bệnh viện làm việc.",
  "7|上班|shàngbān|Đi làm|你今天晚上几点去医院上班？|Tối nay mấy giờ anh đi làm ở bệnh viện?",
  "7|店|diàn|Cửa hàng|你去店里买些菜吧。|Anh ra cửa hàng mua ít rau nhé.",
  "7|菜|cài|Rau củ, món ăn|你去店里买些菜吧。|Anh ra tiệm mua ít rau nhé.",
  "7|分钟|fēnzhōng|Phút|我十分钟后去。|10 phút nữa tôi đi.",
  "7|后|hòu|Sau, phía sau|十分钟后见。|10 phút nữa gặp.",
  "8|房间|fángjiān|Căn phòng|房间外有一只小猫。|Bên ngoài phòng có một chú mèo nhỏ.",
  "8|外|wài|Bên ngoài|我们去书店外吧。|Chúng mình ra ngoài hiệu sách đi.",
  "8|只|zhī|Con (lượng từ cho động vật nhỏ)|房间外有一只小猫。|Ngoài phòng có một con mèo nhỏ.",
  "8|小|xiǎo|Nhỏ, bé|这只小猫真漂亮！|Chú mèo nhỏ này đẹp thật đấy!",
  "8|猫|māo|Con mèo|小猫在桌子下呢。|Mèo con ở dưới bàn ấy.",
  "8|没|méi|Chưa, không|我没看见。|Tôi không nhìn thấy.",
  "8|看见|kànjiàn|Nhìn thấy|你看见小猫了吗？|Cậu có thấy mèo con không?",
  "8|桌子|zhuōzi|Cái bàn|它在桌子下呢。|Nó ở dưới bàn ấy.",
  "8|下|xià|Bên dưới|它在桌子下呢。|Nó ở dưới bàn.",
  "8|漂亮|piàoliang|Xinh đẹp|这只小猫真漂亮！|Chú mèo nhỏ này đẹp thật đấy!",
  "8|在|zài|Ở (giới từ chỉ nơi chốn)|我爸爸也在医院工作。|Bố tôi cũng làm việc ở bệnh viện.",
  "8|学校|xuéxiào|Trường học|我在学校吃午饭。|Tôi ăn trưa ở trường.",
  "8|书店|shūdiàn|Hiệu sách|我们在学校书店前见吧。|Mình gặp trước hiệu sách trường nhé.",
  "8|前|qián|Phía trước|在书店前见吧。|Gặp trước hiệu sách nhé.",
  "8|能|néng|Có thể|下午两点你能到吗？|2 giờ chiều bạn đến được không?",
  "8|到|dào|Đến, tới nơi|我能到。|Tôi đến được.",
  "8|午饭|wǔfàn|Bữa trưa|我在学校吃午饭。|Tôi ăn trưa ở trường.",
  "8|饭|fàn|Cơm, bữa ăn|小胡，还没吃饭呢？|Tiểu Hồ, vẫn chưa ăn cơm à?",
  "8|大|dà|Lớn, to|大医院病人多。|Bệnh viện lớn đông bệnh nhân.",
  "8|病人|bìngrén|Bệnh nhân|大医院病人多，医生非常忙。|Bệnh viện lớn đông bệnh nhân, bác sĩ rất bận.",
  "8|多|duō|Nhiều|病人多，医生非常忙。|Đông bệnh nhân, bác sĩ rất bận.",
  "8|医生|yīshēng|Bác sĩ|你家有两个医生？|Nhà bạn có hai bác sĩ à?",
  "8|工作|gōngzuò|Làm việc|我爸爸也在医院工作。|Bố tôi cũng làm việc ở bệnh viện.",
  "8|胡医生|Hú yīshēng|Bác sĩ Hồ|胡医生的爸爸也是医生。|Bố của bác sĩ Hồ cũng là bác sĩ.",
  "9|前边|qiánbian|Phía trước|学校前边有一家电影院。|Phía trước trường có một rạp chiếu phim.",
  "9|边|bian|Bên, phía|电影院外边见。|Gặp nhau bên ngoài rạp chiếu phim.",
  "9|家|jiā|Tòa, cửa hàng (lượng từ cho quán/công ty)|学校前边有一家电影院。|Phía trước trường có một rạp chiếu phim.",
  "9|那个|nàge|Cái đó, kia|我们去那个电影院看电影吧。|Mình tới rạp chiếu phim đó xem phim đi.",
  "9|外边|wàibian|Bên ngoài|我们七点在电影院外边见。|7 giờ chúng mình gặp nhau ngoài rạp phim nhé.",
  "9|椅子|yǐzi|Cái ghế|椅子上有一本中文书。|Trên ghế có một quyển sách tiếng Trung.",
  "9|上|shang|Bên trên|椅子上有一本书。|Trên ghế có một quyển sách.",
  "9|本|běn|Quyển, cuốn (lượng từ cho sách)|这是我的第二本中文书。|Đây là quyển sách tiếng Trung thứ hai của tôi.",
  "9|书|shū|Sách|那是谁的书？|Đó là sách của ai?",
  "9|那|nà|Đó, kia|那是我的书。|Đó là sách của tôi.",
  "9|第|dì|Thứ (chỉ số thứ tự)|这是我的第二本中文书。|Đây là quyển sách thứ hai của tôi.",
  "9|学习|xuéxí|Học tập|我明天上午在学校学习。|Sáng mai tôi học ở trường.",
  "9|做|zuò|Làm|明天星期六，你做什么？|Ngày mai thứ Bảy, bạn làm gì?",
  "9|白天|báitiān|Ban ngày|我白天在家里读书。|Ban ngày tôi đọc sách ở nhà.",
  "9|读书|dúshū|Đọc sách|我白天在家里读书。|Ban ngày tôi đọc sách ở nhà.",
  "9|和|hé|Với, cùng với|晚上和朋友们去唱歌。|Buổi tối đi hát cùng bạn bè.",
  "9|朋友|péngyou|Bạn bè|我和朋友们去外边唱歌。|Tôi đi ra ngoài hát cùng bạn bè.",
  "9|唱|chàng|Hát|你唱歌很好听。|Bạn hát hay lắm.",
  "9|歌|gē|Bài hát|我喜欢唱中文歌。|Tôi thích hát nhạc Trung Quốc.",
  "9|好听|hǎotīng|Hay (nghe êm tai)|你唱歌很好听。|Bạn hát nghe rất hay.",
  "9|电视|diànshì|Ti vi|我在家里看电视。|Tôi xem ti vi ở nhà.",
  "9|狗|gǒu|Con chó|我也有一只小狗。|Tôi cũng có một chú cún nhỏ.",
  "9|玩|wán|Chơi|我和孩子们、小狗玩。|Tôi chơi với các con và chú cún.",
  "10|杯子|bēizi|Cái cốc, cái ly|请问，有杯子吗？|Xin hỏi, ở đây có cốc không?",
  "10|售货员|shòuhuòyuán|Nhân viên bán hàng|售货员说杯子在这边。|Nhân viên nói cốc ở bên này.",
  "10|这边|zhèbiān|Bên này|杯子在这边。|Cốc ở bên này.",
  "10|钱|qián|Tiền|多少钱一个？|Bao nhiêu tiền một cái?",
  "10|这些|zhèxiē|Những cái này|这些五块钱一个。|Mấy cái này 5 tệ một cái.",
  "10|块|kuài|Đồng (tiền tệ Trung Quốc, khẩu ngữ)|这些五块钱一个。|Mấy cái này năm tệ một cái.",
  "10|那些|nàxiē|Những cái kia|那些十块钱一个。|Mấy cái kia 10 tệ một cái.",
  "10|这儿|zhèr|Ở đây|这儿的水果真不少！|Hoa quả ở đây nhiều thật!",
  "10|水果|shuǐguǒ|Hoa quả, trái cây|这儿的水果真不少！|Hoa quả ở đây nhiều thật đấy!",
  "10|少|shǎo|Ít|这儿的水果真不少！|Hoa quả ở đây không ít đâu (nhiều thật)!",
  "10|斤|jīn|Cân Trung Quốc (0,5 kg)|我想买两斤苹果。|Tôi muốn mua hai cân (1 kg) táo.",
  "10|苹果|píngguǒ|Quả táo|苹果三块五一斤。|Táo 3 tệ 5 một cân.",
  "10|便宜|piányi|Rẻ|这儿的苹果真便宜！|Táo ở đây rẻ thật đấy!",
  "10|商店|shāngdiàn|Cửa hàng|这家商店衣服真多！|Cửa hàng này nhiều quần áo thật!",
  "10|衣服|yīfu|Quần áo|这件衣服一百元。|Bộ quần áo này 100 tệ.",
  "10|件|jiàn|Chiếc, bộ (lượng từ cho áo/quần áo)|这件一百元，怎么样？|Chiếc này 100 tệ, thế nào?",
  "10|元|yuán|Đồng, tệ (văn viết)|这件一百元。|Chiếc này 100 tệ.",
  "10|怎么样|zěnmeyàng|Thế nào, ra sao|这件衣服怎么样？|Chiếc áo này thế nào?",
  "10|贵|guì|Đắt|好看，也不贵。|Đẹp, lại không đắt.",
  "10|穿|chuān|Mặc|小雪能穿，买一件吧。|Tiểu Tuyết mặc vừa đấy, mua một chiếc đi.",
  "10|女|nǚ|Nữ|这些是女孩子穿的衣服。|Đây là quần áo bé gái mặc.",
  "10|男|nán|Nam|男孩子的衣服在那儿。|Quần áo bé trai ở đằng kia.",
  "10|那儿|nàr|Ở kia, đằng kia|男孩子的衣服在那儿。|Quần áo bé trai ở đằng kia.",
  "11|时候|shíhou|Lúc, khi|你什么时候能到饭店？|Khi nào cậu tới nhà hàng?",
  "11|饭店|fàndiàn|Nhà hàng|饭店是不是在超市后边？|Nhà hàng có phải ở sau siêu thị không?",
  "11|知道|zhīdào|Biết|还不知道，正在找呢。|Vẫn chưa biết, đang tìm đây.",
  "11|正在|zhèngzài|Đang (nhấn mạnh hành động diễn ra)|我正在找饭店呢。|Tôi đang tìm nhà hàng đây.",
  "11|找|zhǎo|Tìm, tìm kiếm|正在找呢。|Đang tìm đây.",
  "11|开车|kāichē|Lái xe|你开车没开车？|Cậu có lái xe không?",
  "11|车|chē|Xe|我没开车，坐车呢。|Mình không lái xe, đang ngồi xe.",
  "11|在|zài|Đang (phó từ chỉ hành động tiếp diễn)|你还在读大学吗？|Em vẫn đang học đại học à?",
  "11|读|dú|Đọc, học (ở trường)|我读大学呢。|Em đang học đại học.",
  "11|大学|dàxué|Đại học|我还在读大学。|Em vẫn đang học đại học.",
  "11|大学生|dàxuéshēng|Sinh viên đại học|他还是大学生。|Cậu ấy vẫn là sinh viên đại học.",
  "11|学|xué|Học|我学医，我们的课很多。|Em học Y, lớp em nhiều tiết lắm.",
  "11|医|yī|Y học, ngành y|我学医。|Tôi học Y.",
  "11|弟弟|dìdi|Em trai|弟弟起床没起床呢？|Em trai đã dậy chưa?",
  "11|起床|qǐchuáng|Thức dậy, ngủ dậy|没起床呢，还在睡觉。|Chưa dậy ạ, vẫn đang ngủ.",
  "11|睡觉|shuì jiào|Ngủ|他还在睡觉。|Bé vẫn đang ngủ.",
  "11|睡|shuì|Ngủ|还睡呢？|Vẫn ngủ à?",
  "11|那里|nàlǐ|Ở đó, đằng kia|他今天去不去那里？|Hôm nay bé có đi đến đó không?",
  "11|哪里|nǎlǐ|Ở đâu|去哪里？— 去超市。|Đi đâu ạ? — Đi siêu thị.",
  "11|昨天|zuótiān|Hôm qua|我昨天问他了。|Hôm qua con hỏi em rồi.",
  "11|问|wèn|Hỏi|我昨天问他，他不去。|Hôm qua con hỏi em, em bảo không đi.",
  "11|对|duì|Với, đối với|他对我说他不去。|Em bảo với con là em không đi.",
  "11|说|shuō|Nói|他对我说，他今天要玩。|Em bảo con hôm nay em muốn chơi.",
  "11|要|yào|Muốn, định, sẽ|他今天要和小朋友玩。|Hôm nay bé muốn chơi với bạn nhỏ.",
  "11|小朋友|xiǎopéngyǒu|Bạn nhỏ, em bé|他要和小朋友玩。|Bé muốn chơi với các bạn nhỏ.",
  "12|天气|tiānqì|Thời tiết|今天天气怎么样？|Hôm nay thời tiết thế nào?",
  "12|这里|zhèli|Ở đây|这里的天不太好，下雨了。|Trời ở đây không tốt lắm, mưa rồi.",
  "12|天|tiān|Trời, thời tiết|这里的天不太好。|Thời tiết ở đây không tốt lắm.",
  "12|下雨|xià yǔ|Mưa, trời mưa|外边下雨了。|Bên ngoài mưa rồi.",
  "12|了|le|Rồi (trợ từ ngữ khí)|下雨了。|Mưa rồi.",
  "12|雨|yǔ|Mưa|雨大吗？|Mưa có to không?",
  "12|有点儿|yǒudiǎnr|Hơi, một chút|雨有点儿大，我觉得很冷。|Mưa hơi to, tôi thấy rất lạnh.",
  "12|觉得|juéde|Cảm thấy|我觉得很冷。|Tôi thấy rất lạnh.",
  "12|冷|lěng|Lạnh|昨天下雪了，太冷了！|Hôm qua tuyết rơi rồi, lạnh quá!",
  "12|下|xià|Rơi (mưa, tuyết)|昨天下雪了。|Hôm qua tuyết rơi rồi.",
  "12|雪|xuě|Tuyết|外边正在下雪。|Bên ngoài đang có tuyết rơi.",
  "12|来|lái|Đến|你昨天没来公司。|Hôm qua anh không đến công ty.",
  "12|公司|gōngsī|Công ty|杨同乐今天来公司了。|Hôm nay Dương Đồng Lạc đến công ty rồi.",
  "12|生病|shēngbìng|Bị bệnh, ốm|你昨天没来公司，生病了？|Hôm qua anh không đến công ty, bị ốm à?",
  "12|看病|kànbìng|Khám bệnh|我昨天去医院看病了。|Hôm qua tôi đi bệnh viện khám bệnh rồi.",
  "12|病|bìng|Bệnh, ốm|医生，我病了。|Bác sĩ ơi, tôi bị ốm rồi.",
  "12|一点儿|yìdiǎnr|Một chút|吃一点儿药，今天休息半天吧。|Uống chút thuốc đi, hôm nay nghỉ nửa ngày nhé.",
  "12|药|yào|Thuốc|吃一点儿药。|Uống một chút thuốc.",
  "12|天|tiān|Ngày|今天休息半天吧。|Hôm nay nghỉ nửa ngày nhé.",
  "12|回|huí|Về, quay về|回家后再喝些热水。|Về nhà rồi uống thêm ít nước nóng.",
  "12|再|zài|Rồi mới, lại|回家后再喝些热水。|Về nhà rồi mới uống thêm nước nóng.",
  "12|喝|hē|Uống|喝些热水。|Uống chút nước nóng.",
  "12|热|rè|Nóng, ấm|多喝热水。|Uống nhiều nước ấm.",
  "12|水|shuǐ|Nước|请给我一杯热水。|Cho tôi một cốc nước nóng.",
  "13|可以|kěyǐ|Có thể|王老师，我可以再问您一个问题吗？|Cô Vương ơi, em có thể hỏi cô thêm một câu không?",
  "13|再|zài|Lại, thêm nữa|我可以再问您一个问题吗？|Em có thể hỏi cô thêm một câu không?",
  "13|问题|wèntí|Câu hỏi, vấn đề|你有什么问题？|Em có câu hỏi gì nào?",
  "13|卖|mài|Bán|那个小店卖不卖手机？|Cửa hàng nhỏ kia có bán điện thoại không?",
  "13|打电话|dǎ diànhuà|Gọi điện thoại|你可以打电话问一下。|Em có thể gọi điện hỏi thử xem.",
  "13|一下|yíxià|Một chút, một lát|请休息一下。|Mời nghỉ ngơi một chút.",
  "13|服务员|fúwùyuán|Nhân viên phục vụ|服务员，请给我一杯茶。|Nhân viên ơi, cho tôi một cốc trà.",
  "13|女士|nǚshì|Quý cô, chị|女士，请坐！您喝什么？|Mời chị ngồi! Chị uống gì ạ?",
  "13|请|qǐng|Mời, xin|女士，请坐！|Mời chị ngồi!",
  "13|坐|zuò|Ngồi|请坐，喝杯茶吧。|Mời ngồi, uống cốc trà đi.",
  "13|给|gěi|Cho, đưa cho|请给我一杯牛奶。|Cho tôi một cốc sữa.",
  "13|杯|bēi|Cốc, ly|请给我一杯茶吧。|Cho tôi một cốc trà nhé.",
  "13|要|yào|Gọi (món), lấy, cần|您还要什么？|Chị còn gọi gì nữa không?",
  "13|早饭|zǎofàn|Bữa sáng|我还没吃早饭。|Tôi vẫn chưa ăn sáng.",
  "13|这个|zhège|Cái này|再要这个面包和鸡蛋吧。|Lấy thêm bánh mì và trứng gà này nữa.",
  "13|面包|miànbāo|Bánh mì|我要面包和鸡蛋。|Tôi lấy bánh mì và trứng gà.",
  "13|鸡蛋|jīdàn|Trứng gà|早饭吃面包和鸡蛋。|Bữa sáng ăn bánh mì và trứng gà.",
  "13|先生|xiānsheng|Ông, anh, quý ông|先生，请坐！您要什么？|Mời anh ngồi! Anh gọi gì ạ?",
  "13|一半|yíbàn|Một nửa|40个太多了，我要一半吧。|40 cái nhiều quá, cho tôi một nửa thôi.",
  "13|茶|chá|Trà|请给我一杯茶吧。|Cho tôi một cốc trà nhé.",
  "14|上|shàng|Lên (xe, tàu)|你们上火车后看见王老师了吗？|Các cậu lên tàu rồi có thấy cô Vương không?",
  "14|火车|huǒchē|Tàu hỏa|我们坐火车去旅游。|Chúng tôi đi du lịch bằng tàu hỏa.",
  "14|中午|zhōngwǔ|Buổi trưa|中午车开后，有些人在看书。|Buổi trưa sau khi tàu chạy, có người đang đọc sách.",
  "14|开|kāi|Chạy, khởi hành (xe/tàu)|中午车开后，我睡觉了。|Buổi trưa tàu chạy xong tôi ngủ mất.",
  "14|有些|yǒuxiē|Có một số, có những|有些人在看书，有些人睡觉了。|Có người đọc sách, có người ngủ rồi.",
  "14|有的|yǒude|Có người, có cái|我看了本书，有的人在睡觉。|Tôi đọc một quyển sách, có người đang ngủ.",
  "14|了|le|Đã, rồi (trợ từ hoàn thành)|我看了一个电影。|Tôi đã xem một bộ phim.",
  "14|写|xiě|Viết|你们会写汉字了吗？|Các em biết viết chữ Hán chưa?",
  "14|都|dōu|Đều|我们都会写了。|Chúng em đều biết viết rồi.",
  "14|听见|tīngjiàn|Nghe thấy|老师，我听不见。|Thưa cô, em không nghe thấy.",
  "14|不要|búyào|Đừng|请大家不要说话！|Mọi người đừng nói chuyện nhé!",
  "14|说话|shuōhuà|Nói chuyện|上课不要说话。|Trong giờ học đừng nói chuyện.",
  "14|听|tīng|Nghe|请听老师的问题。|Xin hãy lắng nghe câu hỏi của cô.",
  "14|哪些|nǎxiē|Những cái nào|你们都会写哪些汉字了？|Các em đều biết viết những chữ Hán nào rồi?",
  "14|字|zì|Chữ|我会写这些字了。|Em biết viết những chữ này rồi.",
  "14|汉语|Hànyǔ|Tiếng Hán, tiếng Trung|你们会说汉语了吗？|Các em biết nói tiếng Trung chưa?",
  "14|汉字|Hànzì|Chữ Hán|我写了很多汉字。|Tôi đã viết rất nhiều chữ Hán.",
  "14|明年|míngnián|Năm sau|明年女儿上中学。|Năm sau con gái lên cấp hai.",
  "14|上|shàng|Đi học, lên (cấp học)|儿子也上小学了。|Con trai cũng vào tiểu học rồi.",
  "14|中学|zhōngxué|Trung học (cấp 2/3)|明年女儿上中学。|Năm sau con gái lên cấp hai.",
  "14|小学|xiǎoxué|Tiểu học|儿子明年上小学。|Năm sau con trai vào tiểu học.",
  "14|中学生|zhōngxuéshēng|Học sinh trung học|我们家有了一个中学生。|Nhà mình đã có một học sinh trung học rồi.",
  "14|小学生|xiǎoxuéshēng|Học sinh tiểu học|还有了一个小学生。|Lại có thêm một học sinh tiểu học nữa.",
  "14|上学|shàngxué|Đi học|上学后，他们都忙了。|Đi học rồi, tụi nhỏ đều bận cả.",
  "14|他们|tāmen|Họ, chúng (nam/hỗn hợp)|他们都忙了。|Họ đều bận cả rồi.",
  "14|她们|tāmen|Họ (nữ)|她们都是学生。|Các cô ấy đều là học sinh.",
  "14|它们|tāmen|Chúng (đồ vật/động vật)|小猫和小狗，它们都很可爱。|Mèo con và cún con, chúng đều rất đáng yêu.",
  "14|晚|wǎn|Muộn|太晚了，睡觉吧。|Muộn quá rồi, đi ngủ đi.",
  "15|爱|ài|Yêu, thích|你们爱吃哪个菜？|Các cậu thích ăn món nào?",
  "15|哪个|nǎge|Cái nào|我喜欢这个，也喜欢那个。|Mình thích món này, cũng thích món kia.",
  "15|去年|qùnián|Năm ngoái|去年我和男朋友去了西安。|Năm ngoái mình và bạn trai đi Tây An.",
  "15|男朋友|nánpéngyou|Bạn trai|去年我和男朋友去旅游。|Năm ngoái mình đi du lịch cùng bạn trai.",
  "15|几|jǐ|Mấy, vài|前几年我去了西安。|Mấy năm trước mình có đi Tây An.",
  "15|年|nián|Năm|今年我想去北京。|Năm nay mình muốn đi Bắc Kinh.",
  "15|好玩儿|hǎowánr|Vui, thú vị|西安非常好玩儿。|Tây An rất vui.",
  "15|西安|Xī'ān|Tây An|去年我去了西安。|Năm ngoái mình đi Tây An.",
  "15|北京|Běijīng|Bắc Kinh|我和王老师都是北京人。|Mình và cô Vương đều là người Bắc Kinh.",
  "15|飞机|fēijī|Máy bay|你们的飞机到北京要几个小时？|Máy bay của các em bay đến Bắc Kinh mất mấy tiếng?",
  "15|要|yào|Cần, mất (thời gian)|要九个小时。|Mất chín tiếng đồng hồ.",
  "15|小时|xiǎoshí|Giờ, tiếng đồng hồ|坐飞机要九个小时。|Đi máy bay mất chín tiếng.",
  "15|家人|jiārén|Người nhà, gia đình|我家人都在北京。|Người nhà cô đều ở Bắc Kinh.",
  "15|时间|shíjiān|Thời gian|星期天我姐姐也有时间。|Chủ nhật chị gái cô cũng có thời gian.",
  "15|机场|jīchǎng|Sân bay|她可以去机场接你们。|Chị ấy có thể ra sân bay đón các em.",
  "15|接|jiē|Đón|姐姐去机场接你们。|Chị gái ra sân bay đón các em.",
  "15|住|zhù|Ở, sống|你们也可以住我家。|Các em cũng có thể ở nhà cô.",
  "15|早|zǎo|Sớm|我们早上八点到机场，早不早？|Tụi em 8 giờ sáng đến sân bay, có sớm không ạ?",
  "15|那|nà|Vậy thì, thế thì|那我们和大兴机场见！|Vậy chúng ta hẹn gặp ở sân bay Đại Hưng!",
  "15|大兴机场|Dàxīng Jīchǎng|Sân bay Đại Hưng|星期日早上八点到大兴机场。|8 giờ sáng Chủ nhật đến sân bay Đại Hưng."
];

export const HSK2_RAW_VOCAB = [
  "1|就|jiù|Chính là, thì|你们就是她的学生吧？|Các em chính là học sinh của cô ấy phải không?",
  "1|给|gěi|Cho (giới từ)|一飞给我打电话了。|Nhất Phi đã gọi điện cho chị rồi.",
  "1|让|ràng|Bảo, để, nhờ|她让我来接你们。|Cô ấy nhờ chị ra đón các em.",
  "1|接|jiē|Đón|我来接你们。|Chị ra đón các em đây.",
  "1|次|cì|Lần|你们是第一次来北京吗？|Đây là lần đầu các em đến Bắc Kinh à?",
  "1|旅游|lǚyóu|Du lịch|我们是来旅游的。|Chúng em đến để du lịch ạ.",
  "1|帮忙|bāngmáng|Giúp đỡ|你有事可以叫李文帮忙。|Có việc cậu có thể nhờ Lý Văn giúp.",
  "1|不好意思|bù hǎoyìsi|Ngại quá, xin lỗi|不好意思，我已经到北京了。|Ngại quá, mình đã đến Bắc Kinh rồi.",
  "1|已经|yǐjīng|Đã|我已经到北京了。|Mình đã đến Bắc Kinh rồi.",
  "1|那|nà|Vậy thì|那我给他打个电话。|Vậy mình gọi điện cho cậu ấy.",
  "1|介绍|jièshào|Giới thiệu|她还给我们介绍了很多东西。|Chị ấy còn giới thiệu cho chúng em rất nhiều thứ.",
  "1|有时|yǒushí|Có lúc, thỉnh thoảng|有时不太懂她的意思。|Thỉnh thoảng không hiểu lắm ý chị ấy.",
  "1|懂|dǒng|Hiểu|你懂我的意思吗？|Bạn hiểu ý tôi không?",
  "1|意思|yìsi|Ý nghĩa, ý tứ|我懂你的意思。|Tôi hiểu ý bạn rồi.",
  "1|北京烤鸭|Běijīng Kǎoyā|Vịt quay Bắc Kinh|她请我们吃了北京烤鸭。|Chị ấy mời chúng em ăn vịt quay Bắc Kinh.",
  "2|公交车|gōngjiāochē|Xe buýt|这儿有到北京大学的公交车吗？|Ở đây có xe buýt đi Đại học Bắc Kinh không?",
  "2|但|dàn|Nhưng|有，但车站有点儿远。|Có, nhưng bến xe hơi xa.",
  "2|车站|chēzhàn|Bến xe, nhà ga|去北京大学的车站就在前边。|Bến xe đi Đại học Bắc Kinh ở ngay phía trước.",
  "2|远|yuǎn|Xa|车站有点儿远。|Bến xe hơi xa một chút.",
  "2|打车|dǎchē|Bắt taxi|我们还是打车去吧。|Chúng ta vẫn nên bắt taxi đi thì hơn.",
  "2|还是|háishi|Hay là, vẫn nên|我们还是打车去吧。|Chúng ta hay là bắt taxi đi đi.",
  "2|北京大学|Běijīng Dàxué|Đại học Bắc Kinh|我想去北京大学看看。|Mình muốn đến Đại học Bắc Kinh tham quan.",
  "2|啊|a|À, ơ, nhỉ (trợ từ ngữ khí)|学校里人真多啊！|Trong trường đông người thật đấy!",
  "2|万|wàn|Vạn (10.000)|北京大学有四万多名学生呢！|Đại học Bắc Kinh có hơn bốn vạn sinh viên đấy!",
  "2|名|míng|Vị, người (lượng từ cho người)|有三千多名外国学生。|Có hơn ba nghìn sinh viên nước ngoài.",
  "2|网上|wǎngshang|Trên mạng|是网上说的。|Là trên mạng nói đấy.",
  "2|外国|wàiguó|Nước ngoài|有很多外国学生。|Có rất nhiều sinh viên nước ngoài.",
  "2|间|jiān|Căn, gian (lượng từ cho phòng)|那边就有一间教室。|Đằng kia có một phòng học đấy.",
  "2|教室|jiàoshì|Phòng học, lớp học|我们去教室看一下吧。|Mình vào phòng học xem chút đi.",
  "2|票|piào|Vé|他们卖的电影票也很便宜。|Vé xem phim họ bán cũng rất rẻ.",
  "2|别|bié|Đừng|还是别看电影了。|Hay là đừng xem phim nữa.",
  "2|过来|guòlái|Qua đây, lại đây|有时间还想再过来看电影。|Có thời gian vẫn muốn qua đây xem phim nữa.",
  "3|回来|huílái|Quay về, trở về|今天回来这么晚啊！|Hôm nay anh về muộn thế!",
  "3|这么|zhème|Như thế này, quá|今天回来这么晚啊！|Hôm nay về muộn thế!",
  "3|完|wán|Xong, hết|工作太多了，没做完。|Việc nhiều quá, chưa làm xong.",
  "3|一起|yìqǐ|Cùng nhau|我也很想一起出去玩。|Em cũng rất muốn cùng ra ngoài chơi.",
  "3|出去|chūqù|Ra ngoài|一起出去玩吧。|Cùng ra ngoài chơi đi.",
  "3|洗|xǐ|Rửa, giặt|吃个苹果吧，我都洗好了。|Ăn quả táo đi, anh rửa xong cả rồi.",
  "3|自己|zìjǐ|Tự mình, bản thân|就在桌子上，你自己拿。|Ở ngay trên bàn đấy, em tự lấy đi.",
  "3|拿|ná|Cầm, lấy|爸爸拿了一些水果给孩子们吃。|Bố lấy ít hoa quả cho các con ăn.",
  "3|手|shǒu|Tay, bàn tay|我去洗洗手。|Em đi rửa tay chút.",
  "3|为什么|wèi shénme|Tại sao|为什么想去西安？|Tại sao em muốn đi Tây An?",
  "3|不错|búcuò|Không tồi, khá tốt|这个时候去西安很不错！|Thời điểm này đi Tây An rất tuyệt!",
  "3|送|sòng|Đưa tiễn; tặng|刘明开车送孩子去学校。|Lưu Minh lái xe đưa con đi học.",
  "3|回去|huíqù|Quay về, trở về|医院让他回去上班。|Bệnh viện gọi anh ấy quay về làm việc.",
  "3|每|měi|Mỗi|他这个月每天都很累。|Tháng này ngày nào anh ấy cũng rất mệt.",
  "3|累|lèi|Mệt mỏi|今天觉得很累。|Hôm nay thấy rất mệt.",
  "4|过|guo|Đã từng (trợ từ trải nghiệm)|我们来过这家商场吗？|Mình đã từng đến trung tâm thương mại này chưa?",
  "4|商场|shāngchǎng|Trung tâm thương mại|我们来过这家商场。|Chúng tôi đã đến trung tâm thương mại này rồi.",
  "4|进去|jìnqù|Đi vào|我们进去看看吧。|Chúng mình vào trong xem thử đi.",
  "4|条|tiáo|Chiếc, cái (lượng từ cho quần/vật dài)|我想买条裤子。|Con muốn mua một chiếc quần.",
  "4|裤子|kùzi|Cái quần|这条白色的裤子不太好看。|Chiếc quần trắng này không đẹp lắm.",
  "4|白色|báisè|Màu trắng|我想买这条白色的裤子。|Con muốn mua chiếc quần trắng này.",
  "4|因为|yīnwèi|Bởi vì|因为我喜欢白色啊！|Tại vì con thích màu trắng mà!",
  "4|试|shì|Thử (đồ)|你试试那条红色的吧。|Con thử chiếc màu đỏ kia đi.",
  "4|红色|hóngsè|Màu đỏ|我没穿过红色的裤子。|Con chưa từng mặc quần màu đỏ.",
  "4|所以|suǒyǐ|Cho nên|因为没穿过，所以要试试啊！|Chính vì chưa mặc bao giờ nên mới phải thử chứ!",
  "4|书包|shūbāo|Cặp sách|我想买个新书包。|Con muốn mua một chiếc cặp sách mới.",
  "4|过去|guòqù|Qua đó, đi qua|那边卖书包，我们过去看看吧。|Bên kia bán cặp sách, mình qua xem đi.",
  "4|绿色|lǜsè|Màu xanh lá cây|我也觉得绿色的更好看。|Mẹ cũng thấy màu xanh lá đẹp hơn.",
  "4|黑色|hēisè|Màu đen|红色的、绿色的、黑色的，你想买哪个？|Màu đỏ, xanh lá, đen, con thích cái nào?",
  "4|更|gèng|Càng, hơn nữa|绿色的更好看。|Chiếc màu xanh lá đẹp hơn.",
  "4|颜色|yánsè|Màu sắc|商场里的衣服颜色很多。|Quần áo trong trung tâm thương mại có rất nhiều màu.",
  "5|快|kuài|Nhanh, mau|家月，快下来吧。|Gia Nguyệt, mau xuống đi.",
  "5|下来|xiàlái|Xuống đây|快下来吧，别晚了。|Mau xuống đây đi, đừng để muộn.",
  "5|上来|shànglái|Lên đây|还有时间，你上来吧。|Vẫn còn thời gian, cậu lên đây đi.",
  "5|上去|shàngqù|Lên đó|我不上去了，就在下面等你。|Mình không lên đâu, đợi cậu ở dưới này.",
  "5|下面|xiàmiàn|Bên dưới|就在下面等你。|Mình đợi ở dưới này nhé.",
  "5|面|miàn|Phía, mặt (hậu tố phương vị)|桌子下面有一个书包。|Dưới bàn có một chiếc cặp sách.",
  "5|等|děng|Đợi, chờ|再等一下吧。|Đợi thêm một chút nhé.",
  "5|一会儿|yíhuìr|Một lát, chốc nữa|那我一会儿就下去。|Vậy một lát nữa mình xuống ngay.",
  "5|下去|xiàqù|Xuống đó|我一会儿就下去。|Chốc nữa mình xuống đó.",
  "5|进来|jìnlái|Vào đây|家月、安妮，快进来！|Gia Nguyệt, Annie, mau vào đây!",
  "5|爷爷|yéye|Ông nội|这是孩子们的爷爷。|Đây là ông nội của các cháu.",
  "5|奶奶|nǎinai|Bà nội|这是孩子们的奶奶。|Đây là bà nội của các cháu.",
  "5|礼物|lǐwù|Quà tặng|这是送你们的礼物。|Đây là quà tặng cô chú ạ.",
  "5|准备|zhǔnbèi|Chuẩn bị|这是给孩子们准备的礼物。|Đây là quà chuẩn bị cho các em nhỏ.",
  "5|奶茶|nǎichá|Trà sữa|奶茶也很好喝。|Trà sữa cũng rất ngon.",
  "5|跟|gēn|Với, cùng với|吃完饭你们可以跟我去看看。|Ăn xong các em có thể đi cùng chị xem thử.",
  "5|走|zǒu|Đi bộ, đi|我们吃完饭是走回酒店的。|Ăn xong chúng mình đi bộ về khách sạn.",
  "5|酒店|jiǔdiàn|Khách sạn|我们走回酒店。|Chúng mình đi bộ về khách sạn.",
  "6|生日|shēngrì|Sinh nhật|明天就是女儿的生日了。|Ngày mai là sinh nhật con gái rồi.",
  "6|忘|wàng|Quên|你不说，我还真忘了。|Em không nói thì anh quên mất thật đấy.",
  "6|画|huà|Vẽ; bức tranh|她喜欢画画。|Con bé thích vẽ tranh.",
  "6|画笔|huàbǐ|Bút vẽ, bút màu|你觉得画笔怎么样？|Anh thấy bút vẽ thế nào?",
  "6|蛋糕|dàngāo|Bánh kem, bánh ngọt|我再给她买个大大的生日蛋糕。|Anh mua thêm cho con một chiếc bánh sinh nhật thật to.",
  "6|快乐|kuàilè|Vui vẻ, hạnh phúc|小雪，生日快乐！|Tiểu Tuyết, sinh nhật vui vẻ!",
  "6|打开|dǎkāi|Mở ra|你打开看看喜欢不喜欢。|Con mở ra xem có thích không.",
  "6|长|cháng|Dài|长长的面条儿，大大的蛋糕。|Sợi mì dài thật dài, bánh kem to thật to.",
  "6|鱼|yú|Cá|还有鱼啊肉啊什么的。|Còn có cá rồi thịt các thứ nữa.",
  "6|肉|ròu|Thịt|都是你喜欢吃的肉。|Đều là món thịt con thích ăn.",
  "6|过|guò|Đón (lễ, sinh nhật)|过生日真好啊！|Đón sinh nhật thích thật đấy!",
  "6|地|de|Một cách (trợ từ trạng thái trước động từ)|还要高高兴兴地玩。|Còn phải vui vẻ mà chơi nữa.",
  "6|床|chuáng|Giường|孩子们早早地就上床了。|Các con lên giường đi ngủ từ sớm.",
  "6|舒服|shūfu|Thoải mái, dễ chịu|要舒舒服服地睡一觉。|Muốn ngủ một giấc thật thoải mái.",
  "7|从|cóng|Từ|你什么时候从北京回来的？|Cậu về từ Bắc Kinh lúc nào thế?",
  "7|往|wǎng|Về phía, hướng về|你怎么一下课就往外跑？|Sao cậu vừa tan học đã chạy ra ngoài thế?",
  "7|跑|pǎo|Chạy|一下课就往外跑。|Vừa tan học đã chạy ra ngoài.",
  "7|打|dǎ|Chơi (bóng bằng tay)|一起去打篮球。|Cùng đi chơi bóng rổ.",
  "7|篮球|lánqiú|Bóng rổ|他篮球打得很好。|Cậu ấy chơi bóng rổ rất giỏi.",
  "7|运动|yùndòng|Thể thao, vận động|你还喜欢什么运动？|Cậu còn thích môn thể thao nào nữa?",
  "7|踢|tī|Đá|我还喜欢踢足球。|Mình còn thích đá bóng nữa.",
  "7|足球|zúqiú|Bóng đá|星期天跟朋友们去踢球。|Chủ nhật đi đá bóng cùng bạn bè.",
  "7|球|qiú|Quả bóng|我们去踢球吧。|Chúng mình đi đá bóng đi.",
  "7|得|de|Đánh giá trạng thái/mức độ (bổ ngữ)|我踢得还可以。|Mình đá cũng tạm được.",
  "7|跑步|pǎobù|Chạy bộ|你跑步跑得快不快？|Cậu chạy bộ có nhanh không?",
  "7|游泳|yóuyǒng|Bơi lội|我游泳游得不快。|Mình bơi không nhanh.",
  "7|游|yóu|Bơi|游泳游得不快。|Bơi không nhanh.",
  "7|爱好|àihào|Sở thích|我的爱好是运动。|Sở thích của tôi là thể thao.",
  "7|开始|kāishǐ|Bắt đầu|从上小学开始，我每天都运动。|Từ hồi học tiểu học, ngày nào tôi cũng tập thể thao.",
  "8|手表|shǒubiǎo|Đồng hồ đeo tay|你看，这两块手表怎么样？|Anh xem, hai chiếc đồng hồ đeo tay này thế nào?",
  "8|左边|zuǒbian|Bên trái|我喜欢左边这个。|Em thích chiếc bên trái này.",
  "8|左|zuǒ|Trái|往左走就是地铁站。|Đi về bên trái là tới ga tàu điện ngầm.",
  "8|比|bǐ|So với, hơn|我也觉得左边的比右边的好看。|Anh cũng thấy chiếc bên trái đẹp hơn chiếc bên phải.",
  "8|右边|yòubian|Bên phải|右边那件衣服很漂亮。|Bộ quần áo bên phải kia rất đẹp.",
  "8|右|yòu|Phải|请往右看。|Xin hãy nhìn sang bên phải.",
  "8|记得|jìde|Nhớ|虽然你忘了，但是我记得。|Tuy em quên rồi, nhưng anh vẫn nhớ.",
  "8|爱情片|àiqíngpiàn|Phim tình cảm|我记得你喜欢看爱情片。|Anh nhớ em thích xem phim tình cảm.",
  "8|有意思|yǒu yìsi|Thú vị, hay|网上说这个电影比那个爱情片更有意思。|Trên mạng nói bộ phim này hay hơn bộ phim tình cảm kia.",
  "8|点|diǎn|Gọi (món), chọn|怎么点这么多菜？|Sao gọi nhiều món thế?",
  "8|虽然|suīrán|Tuy, mặc dù|虽然花了一些钱，但是我们很快乐。|Tuy tốn một ít tiền, nhưng chúng ta rất vui.",
  "8|但是|dànshì|Nhưng, nhưng mà|虽然很晚了，但是他还在学习。|Tuy đã rất muộn rồi, nhưng anh ấy vẫn đang học.",
  "8|花|huā|Tiêu (tiền, thời gian)|今天花了不少钱吧？|Hôm nay tiêu không ít tiền nhỉ?",
  "8|妻子|qīzi|Vợ|丈夫请妻子去饭馆吃饭。|Người chồng mời vợ đi nhà hàng ăn cơm.",
  "8|丈夫|zhàngfu|Chồng|虽然妻子忘了生日，但是丈夫记得。|Tuy vợ quên sinh nhật, nhưng chồng vẫn nhớ.",
  "8|饭馆|fànguǎn|Nhà hàng, quán ăn|这家饭馆的菜很好吃。|Món ăn của nhà hàng này rất ngon.",
  "9|坏|huài|Hỏng, rách, xấu|儿子的裤子坏了，我们给他买条新的吧。|Quần của con trai hỏng rồi, mình mua cho con chiếc mới nhé.",
  "9|旁边|pángbiān|Bên cạnh|我们住的酒店旁边有个公交站。|Bên cạnh khách sạn chúng tôi ở có một bến xe buýt.",
  "9|男孩儿|nánháir|Bé trai, cậu bé|旁边那个男孩儿就穿了这样的裤子。|Cậu bé bên cạnh mặc chiếc quần giống thế này đấy.",
  "9|这样|zhèyàng|Như thế này|我也喜欢这样的茶杯。|Tôi cũng thích chiếc cốc trà như thế này.",
  "9|个子|gèzi|Vóc dáng, chiều cao|儿子的个子没有他那么高。|Chiều cao của con trai không cao bằng cậu ấy.",
  "9|那么|nàme|Như thế, đến vậy|今天的工作没有昨天那么累。|Công việc hôm nay không mệt như hôm qua.",
  "9|高|gāo|Cao|你女儿十多岁，个子这么高啊！|Con gái bạn hơn mười tuổi mà cao thế!",
  "9|门口|ménkǒu|Cổng, cửa ra vào|门口有家奶茶店，你想喝杯奶茶吗？|Ở cổng có một quán trà sữa, anh muốn uống một cốc không?",
  "9|咖啡|kāfēi|Cà phê|那家店的咖啡很好喝。|Cà phê ở quán đó rất ngon.",
  "9|离|lí|Cách (khoảng cách/thời gian)|咖啡店离这儿有点儿远。|Quán cà phê cách đây hơi xa.",
  "9|近|jìn|Gần|这里离家很近，还是走路吧。|Ở đây cách nhà rất gần, hay là đi bộ đi.",
  "9|走路|zǒulù|Đi bộ|咖啡店不远，我们是走路过去的。|Quán cà phê không xa, chúng tôi đi bộ sang đó.",
  "9|周|zhōu|Tuần|这周刘明休息，我下班后跟他去了商店。|Tuần này Lưu Minh nghỉ, tan làm tôi cùng anh ấy đi cửa hàng.",
  "10|开学|kāixué|Khai giảng|小明，你们明天开学，你准备好了吗？|Tiểu Minh, ngày mai các con khai giảng rồi, con chuẩn bị xong chưa?",
  "10|门|mén|Cửa|书包在门后面。|Cặp sách ở phía sau cửa.",
  "10|后面|hòumiàn|Phía sau|我们公司后面有一个商店。|Phía sau công ty chúng tôi có một cửa hàng.",
  "10|笔|bǐ|Bút|书在床上，笔在桌子上。|Sách ở trên giường, bút ở trên bàn.",
  "10|帮|bāng|Giúp, giúp đỡ|这次爸爸帮你，下次你自己准备。|Lần này bố giúp con, lần sau con tự chuẩn bị nhé.",
  "10|考试|kǎoshì|Thi, kỳ thi|明天考试，我在看书呢。|Ngày mai thi rồi, con đang đọc sách đây.",
  "10|词|cí|Từ, từ ngữ|这些词要好好看看。|Những từ này cần xem thật kỹ.",
  "10|本子|běnzi|Quyển vở, sổ tay|本子上做错的题也要看一看。|Những câu làm sai trong vở cũng phải xem lại.",
  "10|错|cuò|Sai|这个字写错了，左边是“口”。|Chữ này viết sai rồi, bên trái là bộ “khẩu”.",
  "10|题|tí|Câu hỏi, đề bài|这道题我不会做。|Câu này tôi không biết làm.",
  "10|还是|háishi|Hay là (dùng trong câu hỏi)|妈妈，是您准备考试还是我准备考试？|Mẹ ơi, là mẹ chuẩn bị thi hay con chuẩn bị thi vậy?",
  "10|考|kǎo|Thi|今天考试考得怎么样？|Hôm nay thi làm bài thế nào?",
  "10|快要|kuàiyào|Sắp sửa|饭菜快要做好了，你去洗手吧。|Cơm nước sắp nấu xong rồi, con đi rửa tay đi.",
  "10|笑|xiào|Cười|看到生日礼物，儿子高兴地笑了。|Nhìn thấy quà sinh nhật, con trai vui vẻ cười lên.",
  "11|头|tóu|Đầu|我头疼，不太舒服。|Em bị đau đầu, thấy không được khỏe lắm.",
  "11|疼|téng|Đau, nhức|现在不能动，一动就疼。|Bây giờ không cử động được, cứ cử động là đau.",
  "11|经常|jīngcháng|Thường xuyên|你这几天经常头疼，去医院看看吧。|Mấy hôm nay em hay đau đầu, đi bệnh viện khám đi.",
  "11|动|dòng|Cử động, động đậy|我从小就爱动，经常去跑步。|Từ nhỏ tôi đã thích vận động, thường xuyên đi chạy bộ.",
  "11|着|zhe|Đang (trợ từ trạng thái tiếp diễn)|那你在这儿坐着，我去开车。|Vậy em cứ ngồi đây nhé, cô đi lấy xe.",
  "11|路上|lùshang|Trên đường|现在路上车多，我开慢一点儿。|Bây giờ trên đường nhiều xe, cô lái chậm một chút.",
  "11|慢|màn|Chậm|我游泳游得很慢，但跑步跑得很快。|Tôi bơi rất chậm, nhưng chạy bộ rất nhanh.",
  "11|进|jìn|Vào|李文，快请进！|Lý Văn, mau mời vào!",
  "11|药|yào|Thuốc|医生开了一些药，吃完就好多了。|Bác sĩ kê một ít thuốc, uống xong đỡ hơn nhiều rồi.",
  "11|身体|shēntǐ|Cơ thể, sức khỏe|身体不舒服时更要好好吃饭。|Lúc cơ thể không khỏe càng phải ăn uống đầy đủ.",
  "11|时|shí|Khi, lúc|我到家时都快9点了。|Lúc tôi về đến nhà đã gần 9 giờ rồi.",
  "11|最|zuì|Nhất|你最喜欢吃中国菜，我做几个吧。|Em thích ăn món Trung Quốc nhất, để cô nấu vài món nhé.",
  "11|药店|yàodiàn|Hiệu thuốc|我从药店买了点儿药，没去医院。|Tôi mua ít thuốc ở hiệu thuốc, không đi bệnh viện.",
  "12|事情|shìqing|Sự việc, chuyện|喂，家月，有什么事情吗？|A lô, Gia Nguyệt à, có chuyện gì thế?",
  "12|晴|qíng|Nắng, quang đãng|北京这几天虽然是晴天，但是有点儿冷。|Bắc Kinh mấy hôm nay tuy trời nắng, nhưng hơi lạnh.",
  "12|正|zhèng|Đang|外边还正下着雪呢！|Bên ngoài còn đang có tuyết rơi đấy!",
  "12|外面|wàimiàn|Bên ngoài|天气不好，你去外面的时候多穿点儿衣服。|Thời tiết không tốt, lúc ra ngoài nhớ mặc thêm quần áo.",
  "12|阴|yīn|Âm u, nhiều mây|阴天下雪什么的就少出去吧。|Trời âm u có tuyết rơi thì bớt ra ngoài thôi.",
  "12|从小|cóngxiǎo|Từ nhỏ|我从小就经常跟爸爸跑步。|Từ nhỏ tôi đã thường xuyên chạy bộ cùng bố.",
  "12|地铁|dìtiě|Tàu điện ngầm|我现在坐地铁去找你。|Bây giờ tôi đi tàu điện ngầm sang tìm cậu.",
  "12|楼|lóu|Tòa nhà, tầng lầu|一会儿楼下见。|Một lát nữa gặp nhau dưới nhà nhé.",
  "12|站|zhàn|Trạm, bến (tàu/xe)|我每天坐两站地铁去学校。|Mỗi ngày tôi đi hai trạm tàu điện ngầm đến trường.",
  "12|小时候|xiǎoshíhou|Lúc nhỏ, thời thơ ấu|他小时候经常跑步，跑得比我快。|Hồi nhỏ anh ấy hay chạy bộ nên chạy nhanh hơn tôi.",
  "12|好|hǎo|Rất, quá (phó từ mức độ)|跟李文一起跑步，我好高兴啊！|Đi chạy bộ cùng Lý Văn, mình vui quá đi!",
  "13|新年|xīnnián|Năm mới|时间过得真快啊！新年就要到了。|Thời gian trôi nhanh quá! Năm mới sắp đến rồi.",
  "13|教|jiāo|Dạy|这一年王老师教我们中文，她教得很好。|Năm nay cô Vương dạy tiếng Trung cho chúng ta, cô dạy rất giỏi.",
  "13|花|huā|Hoa|王老师喜欢花，就送给她花吧。|Cô Vương thích hoa, vậy tặng hoa cho cô nhé.",
  "13|希望|xīwàng|Hy vọng, mong muốn|希望花店还有漂亮的花。|Hy vọng tiệm hoa vẫn còn hoa đẹp.",
  "13|上面|shàngmiàn|Bên trên, bề mặt|现在我来说，你们在本子上面写。|Bây giờ cô đọc, các em viết lên trên vở nhé.",
  "13|洗手间|xǐshǒujiān|Nhà vệ sinh|“洗手间”的“间”字写错了。|Chữ “间” trong “洗手间” viết sai rồi.",
  "13|里面|lǐmiàn|Bên trong|教室的门开着，但是里面没有人。|Cửa phòng học đang mở, nhưng bên trong không có ai.",
  "13|笔|bǐ|Nét (chữ Hán)|“日”比“口”多一笔。|Chữ “日” nhiều hơn chữ “口” một nét.",
  "13|可能|kěnéng|Có thể, có lẽ|这么漂亮的本子，不可能只贵一点儿吧？|Quyển sổ đẹp thế này, không thể chỉ đắt hơn một chút đâu nhỉ?",
  "13|上网|shàngwǎng|Lên mạng|我经常上网听歌、看电影。|Tôi thường lên mạng nghe nhạc, xem phim.",
  "13|那样|nàyàng|Như vậy, thế thì|好，那样我们就都有新年礼物了！|Được, như vậy cả hai chúng ta đều có quà năm mới rồi!",
  "13|告诉|gàosu|Nói cho biết, bảo|她告诉我这个本子是在网上买的。|Cô ấy bảo tôi quyển sổ này mua trên mạng.",
  "13|班|bān|Lớp học|你们班有多少学生？|Lớp các bạn có bao nhiêu học sinh?",
  "14|站|zhàn|Đứng|王老师，你家楼下站着一个人。|Cô Vương ơi, dưới nhà cô có một người đang đứng.",
  "14|包|bāo|Túi, cặp; gói|那个人手里还拿着一个黑色的包。|Tay người đó còn cầm một chiếc túi màu đen.",
  "14|过年|guònián|Đón Tết, ăn Tết|就要过年了，今年我想回国过年。|Sắp đến Tết rồi, năm nay tôi muốn về nước ăn Tết.",
  "14|没意思|méi yìsi|Nhàm chán, vô vị|你一个人在这儿过年多没意思啊。|Em ở đây đón Tết một mình chán biết bao nhiêu.",
  "14|位|wèi|Vị (lượng từ trang trọng cho người)|一飞，你旁边这位是？|Nhất Phi, vị bên cạnh em là ai vậy?",
  "14|前面|qiánmiàn|Phía trước|我家就在前面那个楼，有时间来玩。|Nhà tôi ở ngay tòa nhà phía trước kia, có thời gian sang chơi nhé.",
  "14|房子|fángzi|Ngôi nhà, căn hộ|一飞，你住的房子真不错，很大。|Nhất Phi, căn nhà em ở đẹp thật đấy, rất rộng.",
  "14|小孩儿|xiǎoháir|Trẻ con, đứa trẻ|我也帮他们家的小孩儿学中文。|Em cũng giúp đứa trẻ nhà họ học tiếng Trung.",
  "14|女孩儿|nǚháir|Bé gái, cô gái|我记得你跟我说过，是个女孩儿。|Anh nhớ em từng kể với anh, đó là một bé gái.",
  "14|姓|xìng|Họ (họ tên)|我男朋友姓杨，叫杨同乐。|Bạn trai tôi họ Dương, tên là Dương Đồng Lạc.",
  "14|眼睛|yǎnjing|Mắt, đôi mắt|他高个子、大眼睛，很帅。|Anh ấy dáng cao, mắt to, rất đẹp trai.",
  "14|跳舞|tiàowǔ|Nhảy múa, khiêu vũ|他唱歌唱得很好，跳舞跳得也不错。|Anh ấy hát rất hay, nhảy cũng rất khá.",
  "15|姓名|xìngmíng|Họ và tên|请大家写上姓名，写好后就可以做题了。|Mời mọi người viết họ tên lên, viết xong là có thể làm bài.",
  "15|出国|chūguó|Ra nước ngoài, xuất ngoại|考完试了，我现在可以出国旅游了。|Thi xong rồi, giờ tôi có thể ra nước ngoài du lịch rồi.",
  "15|门票|ménpiào|Vé vào cửa|我还在网上买好颐和园的门票了呢。|Mình còn mua sẵn vé vào cửa Di Hòa Viên trên mạng rồi cơ.",
  "15|高中|gāozhōng|Cấp ba, trung học phổ thông|我的高中同学就在颐和园上班。|Bạn học cấp ba của mình làm việc ngay tại Di Hòa Viên.",
  "15|出门|chūmén|Ra khỏi nhà, đi xa|出门旅游，多个朋友多条路。|Ra ngoài du lịch, thêm một người bạn là thêm một con đường.",
  "15|路|lù|Đường, con đường|我走过这条到机场的路。|Tôi đã đi qua con đường đến sân bay này rồi.",
  "15|颐和园|Yíhé Yuán|Di Hòa Viên (Bắc Kinh)|我想去颐和园看看。|Tôi muốn đến Di Hòa Viên tham quan.",
  "15|机场|jīchǎng|Sân bay|上次还是我送你去的机场呢。|Lần trước chính mình là người tiễn cậu ra sân bay đấy.",
  "15|机票|jīpiào|Vé máy bay|我记得你那次的机票很便宜。|Mình nhớ vé máy bay lần đó của cậu rất rẻ.",
  "15|飞|fēi|Bay|想到就要飞北京了，我还是很高兴的。|Nghĩ đến việc sắp bay đi Bắc Kinh, mình vẫn thấy rất vui.",
  "15|好像|hǎoxiàng|Giống như, dường như|家月说我们好像小鸟，一起飞到北京。|Gia Nguyệt nói chúng mình giống như chim nhỏ, cùng bay đến Bắc Kinh.",
  "15|鸟|niǎo|Con chim|你看，那只小鸟多漂亮啊！|Cậu xem, chú chim nhỏ kia đẹp biết bao!"
];

export const HSK3_RAW_VOCAB = [
  "1|以为|yǐwéi|Tưởng rằng, cho rằng|我还以为是同乐呢，他们看上去有点儿像。|Tôi cứ tưởng là Đồng Lạc cơ, trông họ hơi giống nhau.",
  "1|像|xiàng|Giống, như|你长得更像你妈妈。|Bạn trông giống mẹ bạn hơn.",
  "1|长|zhǎng|Lớn lên, mọc, trông (diện mạo)|他们长得有点儿像。|Họ trông hơi giống nhau.",
  "1|身高|shēngāo|Chiều cao|他比同乐高，身高有一米八。|Cậu ấy cao hơn Đồng Lạc, chiều cao một mét tám.",
  "1|米|mǐ|Mét (đơn vị đo độ dài)|他身高有一米八。|Chiều cao của anh ấy là một mét tám.",
  "1|瘦|shòu|Gầy, mảnh khảnh|他看起来也比同乐瘦一点儿。|Trông cậu ấy cũng gầy hơn Đồng Lạc một chút.",
  "1|接|jiē|Đón, nhận|下个星期家月来北京，我去机场接他们。|Tuần sau Gia Nguyệt đến Bắc Kinh, tôi ra sân bay đón họ.",
  "1|行李|xíngli|Hành lý|我的行李怎么还没出来？|Sao hành lý của tôi vẫn chưa ra?",
  "1|丢|diū|Mất, đánh rơi|我的护照不见了，是不是在机场丢了？|Hộ chiếu của tôi biến mất rồi, có phải đánh rơi ở sân bay không?",
  "1|箱子|xiāngzi|Va-li, hòm, hộp|是一个黑色的箱子，上面写着我的名字。|Là một chiếc va-li màu đen, trên có ghi tên tôi.",
  "1|号码|hàomǎ|Số (điện thoại, phòng...)|箱子上面写着我的电话号码。|Trên va-li có ghi số điện thoại của tôi.",
  "1|好像|hǎoxiàng|Hình như, dường như|我好像在哪儿看到过这个箱子。|Hình như tôi đã thấy chiếc va-li này ở đâu đó rồi.",
  "1|重要|zhòngyào|Quan trọng|箱子里有不少重要的东西。|Trong va-li có không ít đồ quan trọng.",
  "1|着急|zháojí|Lo lắng, sốt ruột|别着急，我们去服务台问问吧。|Đừng lo lắng, chúng ta ra quầy dịch vụ hỏi xem.",
  "1|护照|hùzhào|Hộ chiếu|我们拿着护照和机票去服务台。|Chúng ta cầm hộ chiếu và vé máy bay ra quầy dịch vụ.",
  "1|服务台|fúwùtái|Quầy dịch vụ, quầy lễ tân|服务台应该在前面，我们过去问问吧。|Quầy dịch vụ chắc ở phía trước, mình qua hỏi đi.",
  "1|应该|yīnggāi|Nên, chắc là|飞机早就到了，他们应该快出来了。|Máy bay đến lâu rồi, họ chắc sắp ra rồi.",
  "1|站|zhàn|Đứng|我们站到中间去吧，这样他们好找一些。|Mình đứng ra giữa đi, như vậy họ dễ tìm hơn.",
  "1|中间|zhōngjiān|Ở giữa, chính giữa|你站在这些树中间怎么样？|Bạn đứng ở giữa mấy cái cây này thấy sao?",
  "1|短|duǎn|Ngắn|这个头发很短的男孩儿是我弟弟。|Cậu bé tóc ngắn này là em trai tôi.",
  "1|头发|tóufa|Tóc|那个穿着黑衣服的短头发的年轻人是谁？|Người trẻ mặc áo đen tóc ngắn kia là ai?",
  "1|年轻|niánqīng|Trẻ, trẻ tuổi|她看起来比照片上年轻。|Trông cô ấy trẻ hơn trên ảnh.",
  "1|发现|fāxiàn|Phát hiện|到机场的时候，家月发现行李箱不见了。|Lúc đến sân bay, Gia Nguyệt phát hiện va-li biến mất.",
  "1|不见|bújiàn|Biến mất, không thấy|我的护照不见了。|Hộ chiếu của tôi không thấy đâu nữa.",
  "1|带|dài|Mang, dẫn theo|一雪姐带我们去吃了一家很好吃的中国菜。|Chị Nhất Tuyết dẫn chúng tôi đi ăn một quán món Trung rất ngon.",
  "1|帮助|bāngzhù|Giúp đỡ|谢谢您的帮助！|Cảm ơn sự giúp đỡ của anh/chị!",
  "1|照片|zhàopiàn|Bức ảnh|这是我和哥哥的照片，你看我们像吗？|Đây là ảnh tôi với anh trai, bạn xem chúng tôi có giống nhau không?",
  "2|菜单|càidān|Thực đơn|你们看看菜单，想吃点儿什么？|Các em xem thực đơn đi, muốn ăn chút gì?",
  "2|又|yòu|Vừa... vừa...|飞了这么远，现在还真是又饿又渴。|Bay xa như vậy, giờ đúng là vừa đói vừa khát.",
  "2|饿|è|Đói|我太饿了，不想做饭了，我们叫个外卖吧。|Tôi đói quá rồi, không muốn nấu cơm nữa, mình gọi đồ ăn ngoài đi.",
  "2|渴|kě|Khát|我渴坏了，哪里能买水？|Tôi khát chết mất, chỗ nào mua được nước?",
  "2|客气|kèqi|Khách sáo, lịch sự|那多点点儿，别客气。|Vậy gọi thêm chút đi, đừng khách sáo.",
  "2|饮料|yǐnliào|Đồ uống, nước giải khát|你们喝什么饮料？|Các bạn uống đồ uống gì?",
  "2|好久|hǎojiǔ|Rất lâu|好久没喝中国茶，也好久没吃饺子了。|Lâu lắm rồi chưa uống trà Trung Quốc, cũng lâu lắm rồi chưa ăn sủi cảo.",
  "2|服务|fúwù|Phục vụ, dịch vụ|这家饭馆的服务很热情。|Dịch vụ của nhà hàng này rất nhiệt tình.",
  "2|员|yuán|Viên (nhân viên, thành viên)|服务员，再给我们拿一双筷子。|Nhân viên ơi, lấy thêm cho chúng tôi một đôi đũa.",
  "2|双|shuāng|Đôi (đũa, giày...)|请给我拿一双筷子。|Làm ơn lấy cho tôi một đôi đũa.",
  "2|筷子|kuàizi|Đũa|我觉得用筷子吃饭更方便。|Tôi thấy dùng đũa ăn cơm tiện hơn.",
  "2|勺子|sháozi|Thìa, muỗng|我还不太会用筷子，你们有勺子吗？|Tôi vẫn chưa quen dùng đũa lắm, các bạn có thìa không?",
  "2|碗|wǎn|Bát, chén|我就吃碗方便面。|Tôi chỉ ăn một bát mì ăn liền thôi.",
  "2|马上|mǎshàng|Ngay lập tức, sắp|请等一下，我马上去拿。|Xin đợi một chút, tôi đi lấy ngay.",
  "2|热情|rèqíng|Nhiệt tình|他特别热情，路上给我们介绍了很多东西。|Anh ấy cực kỳ nhiệt tình, trên đường giới thiệu cho chúng tôi rất nhiều thứ.",
  "2|尝|cháng|Nếm, thử|你们尝尝，看喜不喜欢这些菜。|Các bạn nếm thử xem có thích những món này không.",
  "2|记|jì|Ghi nhớ, nhớ|你记住那个饭馆的名字了吗？|Bạn đã nhớ tên nhà hàng đó chưa?",
  "2|用|yòng|Dùng, ăn uống|今天送您一些水果，请慢用。|Hôm nay tặng chị ít hoa quả, chúc chị dùng ngon miệng.",
  "2|鸡|jī|Con gà, thịt gà|这个鸡肉饭太好吃了。|Món cơm gà này ngon quá.",
  "2|张|zhāng|Tờ, tấm, chiếc (giấy, thẻ, bàn)|你可以拿走这张菜单。|Bạn có thể cầm tờ thực đơn này đi.",
  "2|不用|búyòng|Không cần|在手机上就可以点菜，不用要菜单。|Trên điện thoại là gọi món được rồi, không cần lấy thực đơn.",
  "2|选|xuǎn|Chọn, lựa chọn|也可以选好了让他们给你送。|Cũng có thể chọn xong rồi bảo họ giao đến cho bạn.",
  "2|外卖|wàimài|Đồ ăn giao tận nơi (ship đồ ăn)|现在很多饭馆都能送外卖。|Giờ rất nhiều nhà hàng đều có thể giao đồ ăn tận nơi.",
  "2|方便|fāngbiàn|Tiện lợi, thuận tiện|想吃什么就点什么，那真是太方便了！|Muốn ăn gì gọi nấy, thế thì tiện quá đi!",
  "2|蛋糕|dàngāo|Bánh ngọt, bánh kem|早饭我有时候吃一块蛋糕。|Bữa sáng thi thoảng tôi ăn một miếng bánh ngọt.",
  "2|只|zhǐ|Chỉ|她现在很饿，早上只吃了一块蛋糕。|Cô ấy giờ rất đói, buổi sáng chỉ ăn một miếng bánh ngọt.",
  "2|方便面|fāngbianmiàn|Mì ăn liền, mì gói|方便面是最简单的晚饭。|Mì ăn liền là bữa tối đơn giản nhất.",
  "2|简单|jiǎndān|Đơn giản|妈妈只做几个简单的菜，我也非常爱吃。|Mẹ chỉ nấu vài món đơn giản nhưng tôi cũng rất thích ăn.",
  "3|初中|chūzhōng|Trung học cơ sở (cấp 2)|小雪的初中离家有点儿远。|Trường cấp hai của Tiểu Tuyết cách nhà hơi xa.",
  "3|咱们|zánmen|Chúng ta, bọn mình|咱们换一个近点儿的房子吧。|Chúng mình đổi sang căn nhà gần hơn chút đi.",
  "3|换|huàn|Đổi, thay|这个电视太旧了，是时候换个新的了。|Chiếc ti vi này cũ quá rồi, đến lúc đổi cái mới rồi.",
  "3|房子|fángzi|Nhà, căn hộ|她家人多，需要一个大房子。|Nhà cô ấy đông người, cần một căn nhà lớn.",
  "3|小区|xiǎoqū|Khu dân cư, khu chung cư|你觉得这个小区怎么样？|Anh thấy khu chung cư này thế nào?",
  "3|环境|huánjìng|Môi trường, không gian xung quanh|这个小区环境挺好的，离地铁站还不远。|Môi trường khu này khá tốt, lại không xa ga tàu điện ngầm.",
  "3|挺|tǐng|Khá, rất|搬家要准备的东西挺多的。|Đồ cần chuẩn bị khi chuyển nhà khá nhiều đấy.",
  "3|空调|kōngtiáo|Điều hòa, máy lạnh|房间里没有空调，我们都热坏了。|Trong phòng không có điều hòa, chúng tôi nóng chết mất.",
  "3|洗衣机|xǐyījī|Máy giặt|空调和洗衣机都是新的。|Điều hòa và máy giặt đều là đồ mới.",
  "3|层|céng|Tầng|我不喜欢住一层。|Tôi không thích ở tầng một.",
  "3|花园|huāyuán|Vườn hoa|这个一层带一个小花园。|Căn tầng một này có kèm một vườn hoa nhỏ.",
  "3|灯|dēng|Đèn|你走的时候要关灯。|Lúc đi nhớ tắt đèn nhé.",
  "3|关|guān|Tắt, đóng|我可能走的时候忘关灯了。|Có lẽ lúc đi tôi quên tắt đèn rồi.",
  "3|冰箱|bīngxiāng|Tủ lạnh|冰箱是新买的，我来看看。|Tủ lạnh mới mua mà, để anh xem thử.",
  "3|卫生间|wèishēngjiān|Nhà vệ sinh, phòng tắm|卫生间没打扫好，还不能洗衣服。|Phòng tắm chưa dọn xong, vẫn chưa giặt đồ được.",
  "3|打扫|dǎsǎo|Dọn dẹp, quét dọn|我一直在打扫新家，今天真是累坏了。|Tôi dọn nhà mới suốt từ nãy, hôm nay mệt rã rời.",
  "3|搬家|bānjiā|Chuyển nhà|星期天我们真的能搬家吗？|Chủ nhật chúng mình có thực sự chuyển nhà được không?",
  "3|办|bàn|Làm (thủ tục, thẻ...)|我要去银行办一张信用卡。|Tôi muốn ra ngân hàng làm một chiếc thẻ tín dụng.",
  "3|信用卡|xìnyòngkǎ|Thẻ tín dụng|办了信用卡买东西还能便宜。|Làm thẻ tín dụng mua đồ còn được giảm giá.",
  "3|还|huán|Trả lại|这本书不是我的，明天我要还给朋友。|Quyển sách này không phải của tôi, ngày mai tôi phải trả lại bạn.",
  "3|听说|tīngshuō|Nghe nói|听说中国银行的服务不错。|Nghe nói dịch vụ của Ngân hàng Trung Quốc rất tốt.",
  "3|银行|yínháng|Ngân hàng|中国银行很近，走路几分钟就能到。|Ngân hàng Trung Quốc rất gần, đi bộ vài phút là tới.",
  "3|才|cái|Mới (nhấn mạnh muộn, chậm, ít)|我下午要去医院，很晚才能回来。|Chiều nay anh phải đi bệnh viện, rất muộn mới về được.",
  "3|纸|zhǐ|Giấy|我明天去买一些纸箱。|Ngày mai tôi đi mua một ít thùng giấy.",
  "3|搬|bān|Chuyển, khiêng, dọn|请几位朋友来帮忙，最多一天就能搬完。|Nhờ vài người bạn đến giúp, tối đa một ngày là chuyển xong.",
  "3|需要|xūyào|Cần, nhu cầu|这么多事情最少需要两个星期才能做完。|Nhiều việc thế này ít nhất cần hai tuần mới làm xong.",
  "4|假期|jiàqī|Kỳ nghỉ|这个假期咱们去哪儿玩玩吧。|Kỳ nghỉ này chúng mình đi đâu chơi đi.",
  "4|海|hǎi|Biển|现在去海边有点儿冷。|Bây giờ đi biển hơi lạnh.",
  "4|草原|cǎoyuán|Thảo nguyên|草原一点儿也不冷。|Thảo nguyên chẳng lạnh chút nào.",
  "4|主意|zhǔyi|Ý kiến, chủ ý|这个主意好！我好久没骑马了。|Ý này hay đấy! Lâu lắm rồi em chưa cưỡi ngựa.",
  "4|骑|qí|Cưỡi, đi (xe đạp/ngựa)|在草原上骑马一定很有意思。|Cưỡi ngựa trên thảo nguyên chắc chắn rất thú vị.",
  "4|马|mǎ|Con ngựa|我好久没骑马了。|Lâu lắm rồi tôi chưa cưỡi ngựa.",
  "4|羊|yáng|Con cừu, con dê|一出门就能看见牛和羊！|Vừa ra khỏi cửa là thấy ngay bò và cừu!",
  "4|月亮|yuèliang|Mặt trăng|在草原上看月亮一定很美。|Ngắm trăng trên thảo nguyên chắc chắn rất đẹp.",
  "4|一定|yídìng|Nhất định, chắc chắn|一定不会忘带相机的。|Chắc chắn sẽ không quên mang máy ảnh đâu.",
  "4|刻|kè|Khắc (15 phút)|已经八点一刻了，快起床吧。|Đã 8 giờ 15 rồi, mau dậy đi.",
  "4|起飞|qǐfēi|Cất cánh|飞机星期六上午十点一刻起飞。|Máy bay cất cánh lúc 10 giờ 15 sáng thứ Bảy.",
  "4|宾馆|bīnguǎn|Khách sạn|这家宾馆很特别，跟别的都不一样。|Khách sạn này rất đặc biệt, không giống những nơi khác.",
  "4|特别|tèbié|Đặc biệt, vô cùng|他特别热情，路上给我们介绍了很多东西。|Anh ấy cực kỳ nhiệt tình, trên đường giới thiệu rất nhiều thứ.",
  "4|别的|biéde|Khác, cái khác|除了要买几个纸箱，还买别的东西吗？|Ngoài mua vài thùng giấy ra, còn mua đồ gì khác không?",
  "4|一样|yíyàng|Giống nhau, như nhau|草原跟我想的一样漂亮。|Thảo nguyên đẹp đúng như tôi tưởng tượng.",
  "4|牛|niú|Con bò, con trâu|草原上有很多牛和羊。|Trên thảo nguyên có rất nhiều bò và cừu.",
  "4|相机|xiàngjī|Máy ảnh|别忘了拿上新买的相机。|Đừng quên mang theo chiếc máy ảnh mới mua.",
  "4|欢迎|huānyíng|Hoan nghênh, chào đón|我们搬家了，欢迎你来我们的新家玩。|Chúng tôi chuyển nhà rồi, chào đón bạn đến nhà mới chơi.",
  "4|司机|sījī|Tài xế, lái xe|您好，我是你们的司机，叫我小李就可以。|Chào anh chị, tôi là tài xế của anh chị, gọi tôi Tiểu Lý là được.",
  "4|晚点|wǎndiǎn|Trễ giờ, chậm chuyến|不好意思，飞机晚点了，让您久等了。|Xin lỗi, máy bay bị trễ chuyến, để anh đợi lâu rồi.",
  "4|久|jiǔ|Lâu|飞机晚点了，小李在机场等了很久。|Máy bay trễ chuyến, Tiểu Lý đã đợi rất lâu ở sân bay.",
  "4|除了|chúle|Ngoài... ra|除了这个行李箱以外，还有别的东西吗？|Ngoài chiếc va-li này ra còn đồ gì khác không?",
  "4|以外|yǐwài|Ngoài ra (đi với 除了)|除了我以外，大家都在玩手机。|Ngoài tôi ra, mọi người đều đang nghịch điện thoại.",
  "4|先|xiān|Trước|两位到了可以先休息休息。|Hai vị đến nơi có thể nghỉ ngơi trước một chút.",
  "4|一直|yìzhí|Luôn luôn, suốt|司机小李一直在机场等我们。|Tài xế Tiểu Lý luôn đợi chúng tôi ở sân bay.",
  "4|干净|gānjìng|Sạch sẽ|宾馆的房间又大又干净。|Phòng khách sạn vừa rộng vừa sạch sẽ.",
  "4|满意|mǎnyì|Hài lòng|我对这里的服务非常满意，下次还会再来。|Tôi rất hài lòng với dịch vụ ở đây, lần sau sẽ lại đến.",
  "5|总是|zǒngshì|Luôn luôn, lúc nào cũng|这个星期总是阴天，今天终于晴了。|Tuần này trời cứ âm u mãi, hôm nay cuối cùng cũng nắng.",
  "5|终于|zhōngyú|Cuối cùng cũng|他们的飞机终于到了，晚点了五个多小时。|Máy bay của họ cuối cùng cũng tới, bị trễ hơn 5 tiếng.",
  "5|爬|pá|Leo, trèo|今天天气很好，我们去爬山怎么样？|Hôm nay thời tiết đẹp, chúng ta đi leo núi nhé?",
  "5|山|shān|Núi|我觉得爬山累得很。|Tôi thấy leo núi mệt lắm.",
  "5|锻炼|duànliàn|Rèn luyện, tập thể dục|爬山又能锻炼身体，又能照好看的照片。|Leo núi vừa rèn luyện sức khỏe, vừa chụp được ảnh đẹp.",
  "5|照|zhào|Chụp (ảnh)|我看着你的时候你再照。|Lúc nào tôi nhìn cậu thì cậu hẵng chụp nhé.",
  "5|鞋|xié|Giày|我回去穿上运动鞋，拿上大衣。|Mình về đi giày thể thao, lấy áo khoác.",
  "5|大衣|dàyī|Áo khoác dài, áo măng tô|外面有点儿冷，别忘了穿上大衣。|Bên ngoài hơi lạnh, đừng quên mặc áo khoác.",
  "5|拍照|pāizhào|Chụp ảnh|她对拍照一直很感兴趣。|Cô ấy luôn rất hứng thú với việc chụp ảnh.",
  "5|感兴趣|gǎn xìngqù|Có hứng thú, thích thú|我对音乐不感兴趣，家月喜欢。|Tôi không hứng thú với âm nhạc, Gia Nguyệt mới thích.",
  "5|照相|zhàoxiàng|Chụp ảnh|那时候我不知道她在给我照相。|Lúc đó chị không biết nó đang chụp ảnh cho chị.",
  "5|难看|nánkàn|Xấu xí, khó coi|我觉得前两张照片好看，第三张有点儿难看。|Tôi thấy hai tấm đầu đẹp, tấm thứ ba hơi xấu.",
  "5|比较|bǐjiào|So sánh; tương đối|我可以比较一下你们两个谁的水平高。|Chị có thể so sánh xem trình độ ai trong hai em cao hơn.",
  "5|水平|shuǐpíng|Trình độ|他的拍照水平比我高多了。|Trình độ chụp ảnh của anh ấy cao hơn tôi nhiều.",
  "5|太阳|tàiyáng|Mặt trời|这边没有太阳，咱们去那边吧。|Bên này không có nắng, mình sang bên kia đi.",
  "5|树|shù|Cây|树上飞来了几只鸟。|Trên cây có mấy con chim bay tới.",
  "5|干|gàn|Làm|明天又是星期天，我不知道应该干什么。|Mai lại là Chủ nhật, tôi không biết nên làm gì.",
  "5|电|diàn|Điện, pin|啊，手机没电了。|Ôi, điện thoại hết pin rồi.",
  "5|收到|shōudào|Nhận được|我收到了一封学校的邮件。|Tôi đã nhận được một bức email của trường.",
  "5|封|fēng|Bức, lá (thư, email)|我收到了你的那封邮件。|Chị đã nhận được bức email đó của em rồi.",
  "5|邮件|yóujiàn|Thư điện tử (email)|邮箱里来了一封新邮件。|Trong hộp thư có một email mới đến.",
  "5|难过|nánguò|Buồn bã|你的拍照水平比她高，她难过得很。|Trình độ chụp ảnh của em cao hơn nó, nó buồn lắm đấy.",
  "5|哈哈|hāhā|Ha ha (tiếng cười)|她难过得很，哈哈。|Nó buồn lắm đấy, ha ha.",
  "5|音乐|yīnyuè|Âm nhạc|不知道你对中国的音乐有没有兴趣？|Không biết em có hứng thú với âm nhạc Trung Quốc không?",
  "5|兴趣|xìngqù|Hứng thú, sở thích|我对中国的音乐很有兴趣。|Em rất có hứng thú với âm nhạc Trung Quốc.",
  "5|会|huì|Buổi tiệc, buổi hòa nhạc, hội|我送你一张明天下午音乐会的门票。|Chị tặng em một vé buổi hòa nhạc chiều mai.",
  "5|结束|jiéshù|Kết thúc|电影还有十分钟就结束了。|Bộ phim còn mười phút nữa là kết thúc.",
  "6|该|gāi|Nên, đến lúc phải|已经很晚了，我该睡觉了。|Đã muộn lắm rồi, tôi nên đi ngủ thôi.",
  "6|打算|dǎsuàn|Dự định, kế hoạch|你打算怎么去上海？|Cậu dự định đi Thượng Hải bằng gì?",
  "6|高铁|gāotiě|Tàu cao tốc|高铁又快又舒服，你一定会喜欢的。|Tàu cao tốc vừa nhanh vừa thoải mái, cậu chắc chắn sẽ thích.",
  "6|行|xíng|Được, ổn|行！怎么买高铁票？|Được! Mua vé tàu cao tốc thế nào?",
  "6|路口|lùkǒu|Ngã tư, giao lộ|过了前面的路口就到高铁站了。|Qua ngã tư phía trước là đến ga tàu cao tốc rồi.",
  "6|小心|xiǎoxīn|Cẩn thận|你一个人开车，路上要小心。|Bạn lái xe một mình, trên đường phải cẩn thận.",
  "6|迟到|chídào|Đến muộn, trễ giờ|你们还有一个小时，应该不会迟到的。|Các em còn một tiếng nữa, chắc không bị muộn đâu.",
  "6|红绿灯|hóng-lǜdēng|Đèn giao thông (đèn xanh đỏ)|我发现这条路车多，红绿灯也多。|Em thấy đường này đông xe mà đèn đỏ cũng nhiều.",
  "6|后来|hòulái|Sau này, sau đó|她开始的时候说要来，后来打电话说不来了。|Ban đầu cô ấy bảo sẽ đến, sau đó gọi điện báo không đến nữa.",
  "6|急|jí|Vội vàng, gấp gáp|前面的路口人很多，你开慢一点儿，别急。|Ngã tư phía trước rất đông người, anh lái chậm chút, đừng vội.",
  "6|如果|rúguǒ|Nếu như|如果没走错，二十分钟以前就到了。|Nếu không đi nhầm thì hai mươi phút trước đã tới rồi.",
  "6|以前|yǐqián|Trước đây, trước khi|不用太早，星期五以前买票就可以。|Không cần quá sớm, mua vé trước thứ Sáu là được.",
  "6|耳机|ěrjī|Tai nghe|李文，我的耳机没电了，你有充电宝吗？|Lý Văn, tai nghe của mình hết pin rồi, cậu có sạc dự phòng không?",
  "6|充电宝|chōngdiànbǎo|Sạc dự phòng|我有充电宝，放在包里了。|Mình có sạc dự phòng, để trong túi ấy.",
  "6|常用|chángyòng|Thường dùng|这些常用的东西我都放在包里了。|Mấy đồ hay dùng này mình đều để trong túi.",
  "6|越|yuè|Càng|前面的人越来越多。|Người phía trước càng lúc càng đông.",
  "6|分开|fēnkāi|Tách ra, chia tay|咱们一起走，别分开。|Chúng mình đi cùng nhau, đừng tách ra nhé.",
  "6|检查|jiǎnchá|Kiểm tra|马上就要出门了，你再检查一下护照带了没？|Sắp ra khỏi nhà rồi, cậu kiểm tra lại xem đã mang hộ chiếu chưa?",
  "6|刷|shuā|Quẹt (thẻ, hộ chiếu)|不用拿票，刷护照就能检票进站。|Không cần lấy vé, quẹt hộ chiếu là có thể soát vé vào ga.",
  "6|检票|jiǎnpiào|Soát vé|检票口在二层，我们坐电梯上去。|Cổng soát vé ở tầng hai, mình đi thang máy lên.",
  "6|电梯|diàntī|Thang máy, thang cuốn|我们一会儿坐电梯上去。|Lát nữa chúng ta đi thang máy lên.",
  "6|放假|fàngjià|Nghỉ lễ, nghỉ hè/đông|这次放假，我去了北京，还去了上海。|Kỳ nghỉ lần này, mình đã đi Bắc Kinh và Thượng Hải.",
  "6|沙发|shāfā|Ghế sô-pha|我觉得坐在高铁上跟坐在家里的沙发上一样。|Mình thấy ngồi trên tàu cao tốc giống như ngồi trên sô-pha ở nhà vậy.",
  "6|安静|ānjìng|Yên tĩnh|高铁上又安静又舒服。|Trên tàu cao tốc vừa yên tĩnh vừa thoải mái.",
  "6|选择|xuǎnzé|Lựa chọn|高铁站比机场近多了，我还是想选择高铁。|Ga tàu cao tốc gần hơn sân bay nhiều, tôi vẫn muốn chọn tàu cao tốc.",
  "6|必须|bìxū|Phải, bắt buộc|我爸妈来中国旅游的时候，必须带他们坐一次高铁。|Khi bố mẹ mình sang Trung Quốc du lịch, nhất định phải đưa họ đi tàu cao tốc một lần.",
  "6|北京南站|Běijīng Nán Zhàn|Ga Nam Bắc Kinh|我是从北京南站坐高铁去的上海。|Mình đi tàu cao tốc từ Ga Nam Bắc Kinh đến Thượng Hải.",
  "7|辆|liàng|Chiếc (lượng từ cho xe cộ)|这辆自行车是小雪八岁的时候买的。|Chiếc xe đạp này mua hồi Tiểu Tuyết tám tuổi.",
  "7|自行车|zìxíngchē|Xe đạp|商场里开了一家自行车店。|Trong trung tâm thương mại mới mở một cửa hàng xe đạp.",
  "7|旧|jiù|Cũ|你的手机很旧，买个新的吧。|Điện thoại của bạn cũ lắm rồi, mua cái mới đi.",
  "7|矮|ǎi|Thấp, lùn|她比我大两岁，但是比我还矮一点儿。|Cô ấy hơn tôi hai tuổi, nhưng lại thấp hơn tôi một chút.",
  "7|试|shì|Thử|上网买东西很方便，你应该试一下。|Mua đồ trên mạng rất tiện, bạn nên thử một lần.",
  "7|黄色|huángsè|Màu vàng|你看我穿这条黄色的短裤好看吗？|Anh xem em mặc chiếc quần đùi màu vàng này có đẹp không?",
  "7|短裤|duǎnkù|Quần đùi, quần soóc|这条短裤比那条更合适。|Chiếc quần soóc này hợp hơn chiếc kia.",
  "7|大小|dàxiǎo|Kích cỡ, lớn nhỏ|大小合适，但我觉得裙子更好看。|Kích cỡ vừa vặn, nhưng anh thấy váy đẹp hơn.",
  "7|合适|héshì|Thích hợp, vừa vặn|我想去看海，不知道这个时间是不是合适。|Tôi muốn đi ngắm biển, không biết thời điểm này có thích hợp không.",
  "7|裙子|qúnzi|Váy|裙子不比短裤贵多少，还是买裙子吧。|Váy không đắt hơn quần soóc bao nhiêu, cứ mua váy đi.",
  "7|更|gèng|Càng, hơn nữa|你穿裙子更好看。|Em mặc váy càng đẹp hơn.",
  "7|决定|juédìng|Quyết định|网上的房子太多了，我还没有决定去看哪一个。|Nhà trên mạng nhiều quá, tôi vẫn chưa quyết định xem căn nào.",
  "7|西瓜|xīguā|Dưa hấu|西瓜又大又新鲜，不甜不要钱！|Dưa hấu vừa to vừa tươi, không ngọt không lấy tiền!",
  "7|新鲜|xīnxiān|Tươi, mới|这些西瓜看起来很新鲜。|Mấy quả dưa hấu này trông rất tươi.",
  "7|甜|tián|Ngọt|您先尝尝这块冰西瓜，甜极了！|Chị nếm thử miếng dưa hấu lạnh này trước đi, ngọt cực kỳ!",
  "7|公斤|gōngjīn|Kilôgam (kg)|西瓜五块钱一公斤。|Dưa hấu năm tệ một cân (kg).",
  "7|冰|bīng|Lạnh, ướp đá; băng|这块冰西瓜甜极了。|Miếng dưa hấu ướp lạnh này ngọt tuyệt.",
  "7|极|jí|Cực kỳ (dùng với 极了)|今年夏天热极了。|Mùa hè năm nay nóng cực kỳ.",
  "7|斤|jīn|Cân Trung Quốc (0,5 kg)|帮我选个大点儿的西瓜，再来两斤香蕉。|Chọn giúp tôi quả dưa to chút, thêm hai cân (1kg) chuối.",
  "7|香蕉|xiāngjiāo|Chuối|香蕉四斤，十二块。|Bốn cân chuối, mười hai tệ.",
  "7|一共|yígòng|Tổng cộng|这些水果一共五十八块五毛。|Chỗ hoa quả này tổng cộng 58 tệ 5 hào.",
  "7|毛|máo|Hào (1/10 tệ)|一共四十六块五毛。|Tổng cộng 46 tệ 5 hào.",
  "7|结婚|jiéhūn|Kết hôn|你们两个准备什么时候结婚？|Hai bạn định bao giờ kết hôn?",
  "7|不但|búdàn|Không những|现在的电视不但便宜，而且用着非常方便。|Ti vi hiện nay không những rẻ mà dùng còn rất tiện.",
  "7|而且|érqiě|Mà còn|家月不但喜欢唱歌，而且唱得很好听。|Gia Nguyệt không những thích hát mà hát còn rất hay.",
  "7|声|shēng|Tiếng, âm thanh|我们都听见了他在教室外面的笑声。|Chúng tôi đều nghe thấy tiếng cười của cậu ấy ngoài lớp học.",
  "7|开机|kāijī|Mở máy, khởi động|有的电视叫它一声就能开机。|Có loại ti vi chỉ cần gọi một tiếng là tự mở máy.",
  "8|最近|zuìjìn|Gần đây|天中，最近常看见你来体育馆。|Thiên Trung, gần đây hay thấy cậu đến nhà thi đấu nhé.",
  "8|常|cháng|Thường|我下课以后常去打羽毛球。|Sau giờ học tôi thường đi đánh cầu lông.",
  "8|体育馆|tǐyùguǎn|Nhà thi đấu, sân vận động trong nhà|我每天下午都来体育馆跑步。|Chiều nào tôi cũng đến nhà thi đấu chạy bộ.",
  "8|习惯|xíguàn|Thói quen; quen với|你的运动习惯真不错。|Thói quen vận động của cậu tốt thật đấy.",
  "8|胖|pàng|Béo, mập|我今年胖了十多斤，不能再胖下去了。|Năm nay tôi tăng hơn mười cân rồi, không thể béo thêm nữa.",
  "8|健康|jiànkāng|Khỏe mạnh, sức khỏe|您一直很健康，有什么好的锻炼方法吗？|Bác luôn rất khỏe mạnh, có phương pháp tập luyện nào hay không?",
  "8|以后|yǐhòu|Sau này, sau khi|回家以后一定会多注意。|Sau khi về nhà nhất định sẽ chú ý nhiều hơn.",
  "8|羽毛球|yǔmáoqiú|Cầu lông|我下课以后常去打羽毛球，你也来玩吧。|Tan học tôi hay đi đánh cầu lông, cậu cũng qua chơi đi.",
  "8|耳朵|ěrduo|Tai|昨天游完泳以后，耳朵一直有点儿疼。|Sau khi bơi hôm qua xong, tai tôi cứ hơi đau mãi.",
  "8|感冒|gǎnmào|Cảm cúm, bị cảm|感冒的时候能吃这种药吗？|Lúc bị cảm có uống được loại thuốc này không?",
  "8|发烧|fāshāo|Sốt|如果下午还发烧，就一定要去看医生。|Nếu buổi chiều vẫn còn sốt thì nhất định phải đi khám bác sĩ.",
  "8|低|dī|Thấp|我好像发低烧了。|Hình như tôi bị sốt nhẹ rồi.",
  "8|关心|guānxīn|Quan tâm|李医生特别关心病人。|Bác sĩ Lý vô cùng quan tâm đến bệnh nhân.",
  "8|注意|zhùyì|Chú ý|谢谢关心，我会注意的。|Cảm ơn đã quan tâm, tôi sẽ chú ý.",
  "8|突然|tūrán|Đột nhiên, bất ngờ|我昨天晚上突然头疼、发烧。|Tối qua tôi đột nhiên bị đau đầu, sốt.",
  "8|住院|zhùyuàn|Nhập viện, nằm viện|你怎么突然住院了？大家都很担心你。|Sao cậu đột nhiên phải nhập viện thế? Mọi người đều lo cho cậu.",
  "8|担心|dānxīn|Lo lắng|别担心！听医生的话，好好休息。|Đừng lo! Nghe lời bác sĩ, nghỉ ngơi cho tốt.",
  "8|腿|tuǐ|Chân|我的腿疼了几个星期了。|Chân tôi đau mấy tuần rồi.",
  "8|病人|bìngrén|Bệnh nhân|你看起来一点儿也不像病人。|Trông cậu chẳng giống bệnh nhân chút nào.",
  "8|差不多|chàbuduō|Khoảng chừng, gần như|我上次来医院已经过去差不多两年了。|Lần trước tôi đến bệnh viện đã cách đây gần hai năm rồi.",
  "8|得|děi|Phải, cần phải|医生说你下个星期得回来检查一下。|Bác sĩ bảo tuần sau bạn phải quay lại kiểm tra.",
  "8|开心|kāixīn|Vui vẻ|有人来看我，我就开心多了。|Có người đến thăm là tôi thấy vui hơn nhiều rồi.",
  "8|出院|chūyuàn|Xuất viện|今天我出院了。|Hôm nay tôi xuất viện rồi.",
  "8|开|kāi|Kê (đơn thuốc)|出院前，医生给我开了几种药。|Trước khi xuất viện, bác sĩ kê cho tôi mấy loại thuốc.",
  "8|种|zhǒng|Loại, kiểu|有一种药需要每天睡前吃一次。|Có một loại thuốc cần uống mỗi ngày một lần trước khi ngủ.",
  "8|方法|fāngfǎ|Phương pháp, cách|医生告诉了我吃药的方法。|Bác sĩ đã dặn tôi cách uống thuốc.",
  "8|其他|qítā|Khác, những cái khác|我下个星期一不来，其他时间都在。|Thứ Hai tuần sau tôi không đến, các thời gian khác đều có mặt.",
  "8|心里|xīnlǐ|Trong lòng, trong tâm trí|医生说的话我都记在心里了。|Lời bác sĩ dặn tôi đều ghi nhớ trong lòng.",
  "9|校园|xiàoyuán|Khuôn viên trường học|对不起，我昨天忘了还你校园卡了。|Xin lỗi, hôm qua mình quên trả thẻ sinh viên cho cậu.",
  "9|卡|kǎ|Thẻ|我的校园卡不见了。|Thẻ trường của tôi bị mất rồi.",
  "9|球场|qiúchǎng|Sân bóng|我正在球场打球呢。|Mình đang đánh bóng ở sân đây.",
  "9|为了|wèile|Để, vì (mục đích)|为了准备运动会，我们每天都练球。|Để chuẩn bị cho hội thao, ngày nào chúng tôi cũng tập bóng.",
  "9|运动会|yùndònghuì|Hội thao, đại hội thể thao|你打算参加运动会吗？|Cậu có định tham gia hội thao không?",
  "9|男生|nánshēng|Nam sinh, bạn nam|你们几个男生每天都练球。|Mấy bạn nam các cậu ngày nào cũng tập bóng.",
  "9|练|liàn|Luyện, tập|运动员们每天要练十多个小时。|Các vận động viên mỗi ngày phải tập hơn mười tiếng.",
  "9|参加|cānjiā|Tham gia|我想参加网球比赛。|Mình muốn tham gia giải đấu quần vợt.",
  "9|网球|wǎngqiú|Quần vợt (tennis)|受到爸爸的影响，我十几岁就开始打网球了。|Chịu ảnh hưởng của bố, tôi bắt đầu chơi tennis từ năm hơn mười tuổi.",
  "9|比赛|bǐsài|Trận đấu, thi đấu|到时候我去看你的比赛。|Đến lúc đó mình sẽ đi xem cậu thi đấu.",
  "9|练习|liànxí|Luyện tập, bài tập|我最近一直在练习打网球。|Gần đây mình vẫn luôn luyện tập đánh tennis.",
  "9|好多|hǎoduō|Rất nhiều|我好多年没打羽毛球了。|Mình rất nhiều năm rồi không đánh cầu lông.",
  "9|几乎|jīhū|Hầu như, gần như|她几乎每天都去游泳。|Cô ấy hầu như ngày nào cũng đi bơi.",
  "9|只是|zhǐshì|Chỉ là|大家打球只是为了锻炼身体。|Mọi người đánh bóng chỉ để rèn luyện sức khỏe thôi.",
  "9|啤酒|píjiǔ|Bia|冰箱里有啤酒和饮料，我去拿一下。|Trong tủ lạnh có bia và nước ngọt, tôi đi lấy một chút.",
  "9|回|huí|Chuyện, lần (trong 怎么回事)|今天怎么回事？总是踢不进去！|Hôm nay làm sao thế nhỉ? Cứ sút mãi không vào!",
  "9|紧张|jǐnzhāng|Căng thẳng, hồi hộp|新球员第一次参加这么重要的比赛，太紧张了。|Cầu thủ mới lần đầu dự trận đấu quan trọng thế này nên căng thẳng quá.",
  "9|主要|zhǔyào|Chủ yếu, chính|主要的球员没参加比赛。|Các cầu thủ trụ cột không tham gia trận đấu.",
  "9|受到|shòudào|Chịu, nhận được (ảnh hưởng...)|受到天气的影响，今天的比赛要晚两个小时开始。|Do chịu ảnh hưởng của thời tiết, trận đấu hôm nay phải bắt đầu muộn hai tiếng.",
  "9|影响|yǐngxiǎng|Ảnh hưởng|奥运会是世界上影响最大的体育比赛。|Thế vận hội là giải đấu thể thao có tầm ảnh hưởng lớn nhất thế giới.",
  "9|得分|défēn|Ghi điểm, điểm số|我不看了，你们告诉我得分吧。|Mình không xem nữa, các cậu báo tỷ số cho mình nhé.",
  "9|体育|tǐyù|Thể thao, thể dục|我喜欢看体育比赛。|Tôi thích xem các trận đấu thể thao.",
  "9|世界|shìjiè|Thế giới|他让世界认识了中国。|Ông ấy đã giúp thế giới biết đến Trung Quốc.",
  "9|运动员|yùndòngyuán|Vận động viên|每次奥运会都有非常多的运动员参加。|Mỗi kỳ Olympic đều có rất nhiều vận động viên tham gia.",
  "9|得到|dédào|Đạt được, nhận được|虽然没有得到好成绩，但是我认识了很多新朋友。|Tuy không đạt thành tích tốt, nhưng tôi quen được rất nhiều bạn mới.",
  "9|成绩|chéngjì|Thành tích, điểm số|运动员们为了得到好成绩非常努力。|Các vận động viên rất nỗ lực để đạt thành tích tốt.",
  "9|奥运会|Àoyùnhuì|Thế vận hội (Olympic)|我最爱看的就是奥运会。|Giải đấu tôi thích xem nhất chính là Olympic.",
  "9|刘长春|Liú Chángchūn|Lưu Trường Xuân (VĐV Olympic đầu tiên của TQ)|第一位参加奥运会的中国运动员是刘长春。|Vận động viên Trung Quốc đầu tiên dự Olympic là Lưu Trường Xuân.",
  "10|数学|shùxué|Toán học|你的数学越来越好，能介绍一下学习方法吗？|Môn Toán của cậu càng ngày càng giỏi, giới thiệu cách học được không?",
  "10|认真|rènzhēn|Chăm chỉ, nghiêm túc|认真听课，认真记笔记。|Nghiêm túc nghe giảng, chăm chỉ ghi chép.",
  "10|笔记|bǐjì|Ghi chép, vở ghi|我每天写作业以前，都要看一遍笔记。|Mỗi ngày trước khi làm bài tập, tôi đều xem lại vở ghi một lượt.",
  "10|清楚|qīngchu|Rõ ràng|老师上课说什么我没听清楚。|Thầy giáo giảng trên lớp tôi chưa nghe rõ.",
  "10|黑板|hēibǎn|Bảng đen|老师写在黑板上的题都很重要。|Những bài thầy viết trên bảng đen đều rất quan trọng.",
  "10|把|bǎ|Đem, lấy (giới từ câu chữ 把)|我会把这些题都记在本子上。|Tôi sẽ ghi hết những câu này vào vở.",
  "10|作业|zuòyè|Bài tập về nhà|今天的作业你写完了吗？|Bài tập hôm nay bạn làm xong chưa?",
  "10|遍|biàn|Lượt, lần (từ đầu đến cuối)|我再说一遍，请大家认真听。|Tôi nói lại một lượt nữa, mọi người chú ý lắng nghe.",
  "10|提高|tígāo|Nâng cao, cải thiện|你有什么提高外语水平的好方法吗？|Bạn có cách nào hay để nâng cao trình độ ngoại ngữ không?",
  "10|历史|lìshǐ|Lịch sử|我觉得昨天的历史考试有点儿难。|Tôi thấy bài thi Lịch sử hôm qua hơi khó.",
  "10|难|nán|Khó|今天这几个题有点儿难，好多同学都没听明白。|Mấy bài hôm nay hơi khó, nhiều bạn chưa nghe hiểu.",
  "10|要求|yāoqiú|Yêu cầu|老师要求写500个字，我只写了一半。|Cô giáo yêu cầu viết 500 chữ, tôi mới viết được một nửa.",
  "10|差|chà|Kém, tệ; thiếu|你的汉字写得太差了，要多练习。|Chữ Hán của bạn viết kém quá, phải luyện tập nhiều hơn.",
  "10|复习|fùxí|Ôn tập|明天还有考试呢，先复习外语吧。|Ngày mai còn thi nữa, ôn ngoại ngữ trước đi.",
  "10|外语|wàiyǔ|Ngoại ngữ|外语作业里有几个问题，我可以问问你吗？|Trong bài tập ngoại ngữ có vài câu hỏi, mình hỏi cậu chút được không?",
  "10|当然|dāngrán|Đương nhiên, tất nhiên|当然可以，遇到什么问题都可以问我。|Đương nhiên rồi, gặp vấn đề gì cứ hỏi mình.",
  "10|遇到|yùdào|Gặp phải|在学习上，遇到什么问题都可以问我。|Trong học tập, gặp khó khăn gì đều có thể hỏi tôi.",
  "10|办公室|bàngōngshì|Văn phòng|咱们一起去办公室问问李老师吧。|Chúng mình cùng sang văn phòng hỏi cô Lý đi.",
  "10|页|yè|Trang (sách)|书上第五页的这个对话我看不懂。|Đoạn hội thoại trang 5 trong sách em đọc không hiểu.",
  "10|对话|duìhuà|Hội thoại, đối thoại|请大家认真读一下这个对话。|Mời mọi người đọc kỹ đoạn hội thoại này.",
  "10|明白|míngbai|Hiểu, rõ|我也明白了，谢谢您，李老师。|Em cũng hiểu rồi ạ, cảm ơn cô Lý.",
  "10|讲|jiǎng|Giảng, giải thích, kể|李老师，可以给我讲一下我做错的这几个题吗？|Cô Lý ơi, cô giảng giúp em mấy câu em làm sai này được không?",
  "10|句|jù|Câu (lượng từ cho câu nói)|我课上讲过这几句话，再给你们讲一遍。|Cô đã giảng mấy câu này trên lớp rồi, giờ giảng lại một lượt nhé.",
  "10|句子|jùzi|Câu văn|这些句子一点儿也不难。|Những câu này chẳng khó chút nào.",
  "10|年级|niánjí|Khối lớp, năm học|我现在上初中二年级，学习越来越忙。|Hiện tại em học lớp 8 (năm 2 cấp 2), việc học càng lúc càng bận.",
  "10|后年|hòunián|Năm kia (2 năm nữa)|我后年就要考高中了。|Năm kia em sẽ thi vào cấp 3 rồi.",
  "10|一般|yìbān|Thông thường, nói chung|中国的学校一般是小学六年，初中三年，高中三年。|Trường học ở Trung Quốc thường là tiểu học 6 năm, cấp 2 ba năm, cấp 3 ba năm.",
  "10|努力|nǔlì|Nỗ lực, cố gắng|为了考上好高中，我现在非常努力。|Để thi đỗ trường cấp 3 tốt, hiện tại em rất cố gắng.",
  "11|会议|huìyì|Cuộc họp, hội nghị|会议下午几点开始？|Cuộc họp chiều nay mấy giờ bắt đầu?",
  "11|经理|jīnglǐ|Giám đốc, quản lý|今天下午经理不在，不开会了。|Chiều nay giám đốc không có mặt, không họp nữa.",
  "11|开会|kāihuì|Họp, mở cuộc họp|那什么时候开会？|Vậy khi nào họp?",
  "11|后天|hòutiān|Ngày kia|后天上午十点开会。|10 giờ sáng ngày kia họp.",
  "11|地点|dìdiǎn|Địa điểm|会议地点换到第一会议室。|Địa điểm họp đổi sang phòng họp số 1.",
  "11|室|shì|Phòng (phòng họp, phòng học...)|请大家到第一会议室开会。|Mời mọi người đến phòng họp số 1 họp.",
  "11|发|fā|Gửi, phát|我正要给大家发邮件。|Tôi đang định gửi email cho mọi người.",
  "11|笔记本(电脑)|bǐjìběn (diànnǎo)|Máy tính xách tay (laptop)|我们用会议室的电脑还是自己的笔记本电脑？|Chúng ta dùng máy tính phòng họp hay laptop cá nhân?",
  "11|或者|huòzhě|Hoặc là (dùng trong câu trần thuật)|会议室的电脑或者自己的电脑都可以。|Máy tính phòng họp hoặc máy tính cá nhân đều được.",
  "11|声音|shēngyīn|Âm thanh, giọng nói|听得见声音，但是声音有点儿小，听不清楚。|Nghe thấy tiếng rồi, nhưng hơi nhỏ, nghe không rõ.",
  "11|看来|kànlái|Xem ra, có vẻ như|看来我没办法解决这个问题。|Xem ra tôi không có cách nào giải quyết vấn đề này.",
  "11|办法|bànfǎ|Cách, biện pháp|每次遇到问题，他都会帮我们一起想办法。|Mỗi lần gặp vấn đề, anh ấy đều giúp chúng tôi cùng nghĩ cách.",
  "11|解决|jiějué|Giải quyết|工作中遇到不能解决的问题，你怎么办？|Trong công việc gặp vấn đề không giải quyết được, bạn làm thế nào?",
  "11|只能|zhǐ néng|Chỉ có thể, đành phải|看来只能找别人来帮帮忙了。|Xem ra chỉ có thể nhờ người khác giúp một tay thôi.",
  "11|别人|biérén|Người khác|这本书被别人借走了。|Quyển sách này bị người khác mượn mất rồi.",
  "11|请假|qǐngjià|Xin nghỉ phép|老张家里有点儿事，所以请假了。|Nhà anh Trương có chút việc nên anh ấy xin nghỉ phép rồi.",
  "11|同事|tóngshì|Đồng nghiệp|好几个同事都休假了。|Mấy đồng nghiệp đều đang nghỉ phép rồi.",
  "11|休假|xiūjià|Nghỉ phép, nghỉ dưỡng|小李上个星期就休假了。|Tiểu Lý đã đi nghỉ phép từ tuần trước rồi.",
  "11|怕|pà|Sợ, e rằng|每次开会我都不说话，因为我总是怕说错话。|Mỗi lần họp tôi đều không nói gì, vì luôn sợ nói sai.",
  "11|邮箱|yóuxiāng|Hộp thư điện tử (email)|明天开会前要发到公司的邮箱里。|Trước cuộc họp ngày mai phải gửi vào email của công ty.",
  "11|老张|Lǎo Zhāng|Lão Trương (anh/chú Trương)|同乐，你看见老张了吗？|Đồng Lạc, cậu có thấy anh Trương không?",
  "11|愿意|yuànyì|Bằng lòng, sẵn lòng, muốn|你愿意去别的城市工作吗？|Bạn có muốn đến thành phố khác làm việc không?",
  "11|城市|chéngshì|Thành phố|我去别的城市工作就要离开家人。|Tôi đến thành phố khác làm việc thì phải xa gia đình.",
  "11|离开|líkāi|Rời khỏi, xa|你为什么要离开现在的公司？|Tại sao bạn muốn rời khỏi công ty hiện tại?",
  "11|机会|jīhuì|Cơ hội|这次去上海开会是个好机会。|Lần này đi Thượng Hải họp là một cơ hội tốt.",
  "11|生活|shēnghuó|Cuộc sống, sinh hoạt; sống|对我来说，生活也很重要。|Đối với tôi, cuộc sống cũng rất quan trọng.",
  "11|为|wèi|Vì, cho|这是同事们为你准备的礼物。|Đây là món quà đồng nghiệp chuẩn bị cho bạn.",
  "11|或|huò|Hoặc|我不愿意为工作或学习离开家人。|Tôi không muốn vì công việc hoặc học tập mà xa gia đình.",
  "12|街|jiē|Đường phố, con phố|这条街上的树都开花了。|Cây trên con phố này đều nở hoa cả rồi.",
  "12|开花|kāihuā|Nở hoa|公园里的花也开了。|Hoa trong công viên cũng nở rồi.",
  "12|公园|gōngyuán|Công viên|下午我也想去公园坐船。|Chiều nay em cũng muốn đi công viên chèo thuyền.",
  "12|船|chuán|Thuyền, tàu thủy|上周我去公园坐船了。|Tuần trước cô đi công viên đi thuyền rồi.",
  "12|工作日|gōngzuòrì|Ngày làm việc (trong tuần)|今天是工作日，人应该不多。|Hôm nay là ngày làm việc, chắc không đông người đâu.",
  "12|地方|dìfang|Nơi, chỗ, địa phương|我在昨天拍照的地方等你，别走错了。|Tôi đợi cậu ở chỗ hôm qua chụp ảnh, đừng đi nhầm nhé.",
  "12|刚才|gāngcái|Vừa nãy, lúc nãy|刚才下大雨了，天气凉快了很多。|Vừa nãy mưa to, thời tiết mát mẻ hơn nhiều rồi.",
  "12|刮|guā|Thổi (gió)|突然刮起风来了，可能会下雨。|Đột nhiên nổi gió lên rồi, có thể sắp mưa.",
  "12|风|fēng|Gió|冬天不但冷，而且风很大。|Mùa đông không những lạnh mà gió còn rất to.",
  "12|新闻|xīnwén|Tin tức, thời sự|好像新闻里说今天有雨。|Hình như trên tin tức nói hôm nay có mưa.",
  "12|伞|sǎn|Ô, dù|我每天书包里都放着雨伞，就今天没带。|Ngày nào trong cặp em cũng để ô, đúng hôm nay lại không mang.",
  "12|借|jiè|Mượn, cho mượn|我可以借给你一把伞。|Cô có thể cho em mượn một chiếc ô.",
  "12|把|bǎ|Chiếc, cái (lượng từ cho vật có cán/tay cầm)|这把雨伞不大不小，可以放在书包里。|Chiếc ô này vừa vặn, có thể bỏ vào cặp sách.",
  "12|雨衣|yǔyī|Áo mưa|我把这件雨衣借给你吧，我开车不需要穿。|Tôi cho bạn mượn chiếc áo mưa này nhé, tôi lái xe không cần mặc.",
  "12|变|biàn|Biến đổi, thay đổi|希望下午天气能变好。|Hy vọng buổi chiều thời tiết có thể khá lên.",
  "12|季节|jìjié|Mùa|这个季节北京不冷不热，很多人来旅游。|Mùa này Bắc Kinh không lạnh không nóng, rất nhiều người đến du lịch.",
  "12|变化|biànhuà|Thay đổi, biến hóa|这个季节天气变化很快。|Mùa này thời tiết thay đổi rất nhanh.",
  "12|冬天|dōngtiān|Mùa đông|我觉得冬天太冷了。|Cô thấy mùa đông lạnh quá.",
  "12|常常|chángcháng|Thường xuyên|北京常常下雪，但今年就下了一次。|Bắc Kinh thường có tuyết rơi, nhưng năm nay mới rơi một lần.",
  "12|关注|guānzhù|Quan tâm, theo dõi|我一直在关注天气，下午是晴天。|Tôi vẫn luôn theo dõi thời tiết, buổi chiều trời nắng.",
  "12|四季|sìjì|Bốn mùa|我还是更喜欢北京的四季。|Tôi vẫn thích bốn mùa ở Bắc Kinh hơn.",
  "12|春天|chūntiān|Mùa xuân|北京的春天最舒服，不冷不热。|Mùa xuân Bắc Kinh dễ chịu nhất, không lạnh không nóng.",
  "12|夏天|xiàtiān|Mùa hè|夏天白天很热，但是晚上比较凉快。|Mùa hè ban ngày rất nóng, nhưng buổi tối khá mát mẻ.",
  "12|凉快|liángkuai|Mát mẻ|下完雨天气凉快多了。|Mưa xong thời tiết mát hơn nhiều rồi.",
  "12|秋天|qiūtiān|Mùa thu|秋天树上的叶子都变成了红色、黄色。|Mùa thu lá trên cây đều chuyển sang màu đỏ, màu vàng.",
  "12|叶子|yèzi|Lá cây|秋天的叶子非常漂亮。|Lá mùa thu rất đẹp.",
  "12|变成|biànchéng|Biến thành, trở thành|这里以前是一片草地，现在变成了学校和医院。|Chỗ này trước đây là bãi cỏ, giờ đã biến thành trường học và bệnh viện.",
  "13|请客|qǐngkè|Mời khách, khao|今天我请客，你们想吃什么就点什么！|Hôm nay tôi mời, mọi người muốn ăn gì cứ gọi!",
  "13|南方|nánfāng|Miền Nam, phương Nam|在南方的一些城市，去别人家做客会先喝茶。|Ở một số thành phố miền Nam, đến nhà người khác chơi sẽ uống trà trước.",
  "13|北方|běifāng|Miền Bắc, phương Bắc|南方菜跟北方菜的做法不同。|Cách nấu món miền Nam và món miền Bắc khác nhau.",
  "13|做法|zuòfǎ|Cách làm, cách chế biến|这家饭馆的鱼做法很特别。|Cách làm món cá của nhà hàng này rất đặc biệt.",
  "13|不同|bù tóng|Khác nhau, không giống|你们国家过生日和这里有什么不同？|Đón sinh nhật ở nước bạn và ở đây có gì khác nhau?",
  "13|加|jiā|Thêm, cộng|咱们只点了一个鸡肉，再加几个肉菜吧。|Chúng ta mới gọi một món gà, gọi thêm vài món thịt nữa đi.",
  "13|的话|dehuà|Nếu như (đặt cuối vế điều kiện)|你们有时间的话，就来我家做客。|Nếu mọi người có thời gian thì đến nhà mình chơi nhé.",
  "13|做客|zuòkè|Làm khách, đến chơi nhà|上周我去邻居家做客了。|Tuần trước tôi đến nhà hàng xóm chơi.",
  "13|邻居|línjū|Hàng xóm|我的新邻居是来自英国的夫妻。|Hàng xóm mới của tôi là một cặp vợ chồng đến từ nước Anh.",
  "13|放心|fàngxīn|Yên tâm|现在你可以放心了，吃的喝的都准备好了。|Giờ em có thể yên tâm rồi, đồ ăn thức uống chuẩn bị xong hết rồi.",
  "13|酒|jiǔ|Rượu|我把饮料和酒都放进冰箱里了。|Anh để nước ngọt và rượu vào tủ lạnh hết rồi.",
  "13|放|fàng|Đặt, để|桌子上放着一些饮料，你们想喝什么就拿。|Trên bàn có để ít đồ uống, mọi người muốn uống gì cứ lấy.",
  "13|客人|kèrén|Khách|客人来了再把饮料拿出来。|Đợi khách đến rồi hẵng lấy đồ uống ra.",
  "13|晚会|wǎnhuì|Tiệc tối, đêm hội|谢谢你们来参加我儿子的生日晚会。|Cảm ơn mọi người đã đến dự tiệc sinh nhật con trai tôi.",
  "13|礼物|lǐwù|Quà tặng|我准备了一个小礼物，希望你喜欢！|Chú chuẩn bị một món quà nhỏ, hy vọng cháu thích!",
  "13|画家|huàjiā|Họa sĩ|我喜欢画画，我想做一名画家。|Cháu thích vẽ tranh, cháu muốn làm một họa sĩ.",
  "13|盘子|pánzi|Cái đĩa|我去把盘子拿过来，咱们一起吃蛋糕。|Tôi đi lấy đĩa lại đây, chúng ta cùng ăn bánh kem.",
  "13|一边|yìbiān|Vừa... vừa...|咱们一边吃蛋糕，一边聊天儿吧。|Chúng ta vừa ăn bánh kem vừa trò chuyện nhé.",
  "13|聊天儿|liáotiānr|Trò chuyện, tán gẫu|我们一边吃饭一边聊天儿，时间过得很快。|Chúng tôi vừa ăn vừa trò chuyện, thời gian trôi rất nhanh.",
  "13|来自|láizì|Đến từ|我的同学们都来自不同的地方。|Các bạn học của tôi đều đến từ những nơi khác nhau.",
  "13|夫妻|fūqī|Vợ chồng|他们是一对很热情的夫妻。|Họ là một cặp vợ chồng rất nhiệt tình.",
  "13|直到|zhídào|Cho đến khi|昨天玩得太开心了，直到十一点我才回家。|Hôm qua chơi vui quá, mãi đến 11 giờ tôi mới về nhà.",
  "13|地图|dìtú|Bản đồ|他家有一张世界地图。|Nhà họ có một tấm bản đồ thế giới.",
  "13|点|diǎn|Chấm, điểm|地图上每一个红点都是他们去过的地方。|Mỗi chấm đỏ trên bản đồ đều là nơi họ từng đi qua.",
  "13|感到|gǎndào|Cảm thấy|他们感到东方的文化很特别。|Họ cảm thấy văn hóa phương Đông rất đặc biệt.",
  "13|东方|dōngfāng|Phương Đông|他们对东方文化很感兴趣。|Họ rất hứng thú với văn hóa phương Đông.",
  "13|文化|wénhuà|Văn hóa|大家的文化都不一样。|Văn hóa của mỗi nơi đều không giống nhau.",
  "13|英国|Yīngguó|Nước Anh|我的新邻居来自英国。|Hàng xóm mới của tôi đến từ nước Anh.",
  "14|词典|cídiǎn|Từ điển|我借的这本词典最好今天还。|Quyển từ điển tôi mượn tốt nhất hôm nay nên trả.",
  "14|最好|zuìhǎo|Tốt nhất là|她读不懂中文报纸，你最好给她讲一下。|Cô ấy đọc không hiểu báo tiếng Trung, tốt nhất bạn giải thích giúp cô ấy.",
  "14|节|jié|Tiết (học)|下午我只有两节课，可以帮你去还书。|Chiều nay mình chỉ có hai tiết, có thể giúp cậu đi trả sách.",
  "14|图书馆|túshūguǎn|Thư viện|我去图书馆借书。|Tôi đi thư viện mượn sách.",
  "14|被|bèi|Bị, được (câu bị động)|这本书被别人借走了。|Quyển sách này bị người khác mượn đi rồi.",
  "14|名人|míngrén|Người nổi tiếng, danh nhân|我想借《名人的故事》这本书。|Tôi muốn mượn quyển 'Câu chuyện danh nhân'.",
  "14|故事|gùshi|Câu chuyện|我很喜欢这个故事。|Tôi rất thích câu chuyện này.",
  "14|然后|ránhòu|Sau đó|我要先去图书馆借书，然后去游泳。|Mình phải đi thư viện mượn sách trước, sau đó đi bơi.",
  "14|报纸|bàozhǐ|Báo giấy|我想去图书馆看看中文报纸。|Mình muốn ra thư viện đọc báo tiếng Trung.",
  "14|忘记|wàngjì|Quên|我刚才想说什么？突然就忘记了。|Vừa nãy mình định nói gì nhỉ? Tự nhiên quên mất tiêu.",
  "14|电子书|diànzǐshū|Sách điện tử (e-book)|进不去图书馆也没关系，上网看看有没有电子书。|Không vào được thư viện cũng không sao, lên mạng xem có sách điện tử không.",
  "14|女生|nǚshēng|Nữ sinh, bạn nữ|我和几个女生要表演一个节目。|Mình và mấy bạn nữ sẽ biểu diễn một tiết mục.",
  "14|表演|biǎoyǎn|Biểu diễn|她学过表演，可以跟你们一起准备节目。|Cô ấy từng học biểu diễn, có thể chuẩn bị tiết mục cùng các bạn.",
  "14|节目|jiémù|Tiết mục, chương trình|每个班级的同学都表演节目了。|Học sinh mỗi lớp đều biểu diễn tiết mục.",
  "14|怎么办|zěnme bàn|Làm sao bây giờ|还没找到人一起表演，不知道怎么办。|Vẫn chưa tìm được người diễn cùng, không biết làm sao bây giờ.",
  "14|校长|xiàozhǎng|Hiệu trưởng|最后老师和校长也被叫起来一块儿跳。|Cuối cùng thầy cô và hiệu trưởng cũng được gọi lên nhảy cùng.",
  "14|面前|miànqián|Trước mặt|我不喜欢在很多人面前表演。|Tôi không thích biểu diễn trước mặt nhiều người.",
  "14|有些|yǒuxiē|Hơi, có chút|你今天看起来有些难过，遇到什么问题了？|Hôm nay trông cậu hơi buồn, gặp chuyện gì thế?",
  "14|相信|xiāngxìn|Tin tưởng|你要相信自己，这次一定能比上次更好！|Cậu phải tin vào bản thân, lần này nhất định sẽ tốt hơn lần trước!",
  "14|新年|xīnnián|Năm mới|昨天是我们学校的新年晚会。|Hôm qua là đêm hội năm mới của trường chúng tôi.",
  "14|班级|bānjí|Lớp học|每个班级的同学都参加了晚会。|Học sinh mỗi lớp đều tham gia đêm hội.",
  "14|跳|tiào|Nhảy|我跟大家一起又唱又跳，开心极了。|Mình cùng mọi người vừa hát vừa nhảy, vui cực kỳ.",
  "14|留学生|liúxuéshēng|Du học sinh|你们学校的留学生多吗？|Du học sinh ở trường các bạn có đông không?",
  "14|最后|zuìhòu|Cuối cùng|希望最后的成绩能好一些！|Hy vọng thành tích cuối cùng có thể tốt hơn chút!",
  "14|一块儿|yíkuàir|Cùng nhau|网站上可以看到晚会的视频了，咱们一块儿看吧。|Trên web đã xem được video đêm hội rồi, chúng mình cùng xem đi.",
  "14|网站|wǎngzhàn|Trang web|过几天学校的网站上会有晚会的视频。|Mấy hôm nữa trên trang web của trường sẽ có video đêm hội.",
  "14|视频|shìpín|Video|我打算再看一遍晚会的视频。|Mình định xem lại video đêm hội một lần nữa.",
  "15|蓝|lán|Màu xanh lam, xanh da trời|您搬到蓝天小区一段时间了，觉得怎么样？|Chị chuyển đến khu Lam Thiên một thời gian rồi, thấy thế nào?",
  "15|段|duàn|Đoạn, quãng (thời gian/đường)|这本书我已经看了一段时间了。|Quyển sách này tôi đã đọc một thời gian rồi.",
  "15|附近|fùjìn|Gần đây, xung quanh|小区附近买东西很方便。|Xung quanh khu chung cư mua sắm rất tiện.",
  "15|马路|mǎlù|Đường lớn, đường cái|过马路就是超市。|Qua đường là tới siêu thị ngay.",
  "15|平时|píngshí|Bình thường, ngày thường|平时人少的时候再去吧。|Đợi ngày thường lúc vắng người hãy đi nhé.",
  "15|放学|fàngxué|Tan học|孩子们放学后就在树下做游戏。|Lũ trẻ sau khi tan học liền chơi trò chơi dưới gốc cây.",
  "15|游戏|yóuxì|Trò chơi|孩子们在树下做游戏。|Lũ trẻ đang chơi trò chơi dưới gốc cây.",
  "15|老人|lǎorén|Người già, người cao tuổi|蓝天小区的老人挺多的。|Người cao tuổi ở khu Lam Thiên khá đông.",
  "15|根据|gēnjù|Căn cứ vào, dựa theo|你可以根据自己的兴趣来选择。|Bạn có thể lựa chọn dựa theo sở thích của bản thân.",
  "15|了解|liǎojiě|Hiểu rõ, tìm hiểu|你对这座城市了解多少？|Bạn hiểu rõ về thành phố này đến mức nào?",
  "15|可是|kěshì|Nhưng, nhưng mà|我早就想去南京旅游了，可是一直没时间去。|Tôi đã muốn đi Nam Kinh du lịch từ lâu rồi, nhưng mãi không có thời gian.",
  "15|以上|yǐshàng|Trở lên, hơn|南京有两千年以上的历史。|Nam Kinh có lịch sử hơn hai nghìn năm.",
  "15|有名|yǒumíng|Nổi tiếng|这家饭馆在我们城市很有名。|Nhà hàng này rất nổi tiếng ở thành phố chúng tôi.",
  "15|景点|jǐngdiǎn|Điểm tham quan, danh lam thắng cảnh|南京有很多有名的景点。|Nam Kinh có rất nhiều điểm tham quan nổi tiếng.",
  "15|游客|yóukè|Du khách, khách du lịch|每年去南京旅游的游客特别多。|Mỗi năm du khách đến Nam Kinh du lịch cực kỳ đông.",
  "15|外地|wàidì|Nơi khác, tỉnh ngoài|他是从外地来的，还不太习惯这里的天气。|Anh ấy từ nơi khác đến, vẫn chưa quen thời tiết ở đây.",
  "15|聊|liáo|Trò chuyện, tán gẫu|下班后我请你吃晚饭，咱们边吃边聊。|Tan làm chị mời em ăn tối, mình vừa ăn vừa trò chuyện.",
  "15|南京|Nánjīng|Nam Kinh|我是在南京上的大学，可以说是半个南京人。|Em học đại học ở Nam Kinh, có thể coi là nửa người Nam Kinh rồi.",
  "15|河|hé|Con sông|中国有一条大河叫黄河。|Trung Quốc có một con sông lớn gọi là Hoàng Hà.",
  "15|关系|guānxì|Mối quan hệ, liên quan|它的名字跟颜色有关系。|Tên của nó có liên quan đến màu sắc.",
  "15|养|yǎng|Nuôi, trồng|我爷爷喜欢养花，他家有很多漂亮的花。|Ông nội tôi thích trồng hoa, nhà ông có rất nhiều hoa đẹp.",
  "15|黄河|Huáng Hé|Sông Hoàng Hà|黄河在历史上很重要。|Sông Hoàng Hà rất quan trọng trong lịch sử.",
  "15|西北|xīběi|Tây Bắc|我小时候住在北京的西北边。|Hồi nhỏ tôi sống ở phía Tây Bắc Bắc Kinh.",
  "15|经过|jīngguò|Đi qua, chảy qua|进东门以后会经过一条很漂亮的小河。|Vào cổng Đông xong sẽ đi qua một con sông nhỏ rất đẹp.",
  "15|草地|cǎodì|Bãi cỏ, thảm cỏ|那里有高高的大树和绿绿的草地。|Ở đó có cây lớn cao vút và bãi cỏ xanh mướt.",
  "15|遇见|yùjiàn|Gặp gỡ, bắt gặp|昨天我在公园遇见了一位老朋友。|Hôm qua tôi gặp một người bạn cũ ở công viên.",
  "16|脏|zāng|Bẩn, dơ|这个饭馆的桌子这么脏，咱们换一家吧。|Bàn ở quán này bẩn thế, mình đổi quán khác đi.",
  "16|可爱|kě'ài|Đáng yêu, dễ thương|这只小猫特别可爱。|Chú mèo nhỏ này cực kỳ đáng yêu.",
  "16|一会儿|yíhuìr|Lúc thì... lúc thì...|它一会儿在你脚边睡觉，一会儿在你身上爬。|Nó lúc thì ngủ bên chân bạn, lúc lại trèo lên người bạn.",
  "16|脚|jiǎo|Bàn chân|小猫在你的脚边睡觉。|Chú mèo nhỏ đang ngủ bên chân bạn.",
  "16|照顾|zhàogù|Chăm sóc|你们把小猫照顾得真好。|Các bạn chăm sóc chú mèo nhỏ tốt thật đấy.",
  "16|好像|hǎoxiàng|Giống như, dường như|它就好像我们的孩子。|Nó cứ như con của chúng tôi vậy.",
  "16|认得|rènde|Nhận ra, biết|我认得它，这是我邻居家的小猫。|Tôi nhận ra nó, đây là mèo nhà hàng xóm tôi.",
  "16|周末|zhōumò|Cuối tuần|我周末带你们去北京动物园看动物吧。|Cuối tuần mẹ đưa các con đi Sở thú Bắc Kinh xem động vật nhé.",
  "16|动物园|dòngwùyuán|Sở thú, vườn bách thú|北京动物园是中国很有名的动物园。|Sở thú Bắc Kinh là sở thú rất nổi tiếng ở Trung Quốc.",
  "16|动物|dòngwù|Động vật|动物园里有很多动物。|Trong sở thú có rất nhiều động vật.",
  "16|大熊猫|dàxióngmāo|Gấu trúc lớn|大人和孩子最喜爱的还是大熊猫。|Người lớn và trẻ em yêu thích nhất vẫn là gấu trúc lớn.",
  "16|奇怪|qíguài|Kỳ lạ, lạ lùng|大熊猫这个名字很奇怪，它们跟猫有什么关系？|Cái tên gấu trúc (đại hùng miêu) thật kỳ lạ, chúng có quan hệ gì với mèo?",
  "16|其实|qíshí|Thực ra, kỳ thực|其实我也不想去，但是妈妈希望我一起去。|Thực ra mình cũng không muốn đi, nhưng mẹ muốn mình đi cùng.",
  "16|竹子|zhúzi|Tre, trúc|大熊猫为什么只吃竹子不吃肉？|Tại sao gấu trúc chỉ ăn trúc mà không ăn thịt?",
  "16|国宝|guóbǎo|Quốc bảo|大熊猫是中国的国宝。|Gấu trúc lớn là quốc bảo của Trung Quốc.",
  "16|全|quán|Toàn bộ, cả|全世界只有中国有野生大熊猫。|Trên toàn thế giới chỉ có Trung Quốc có gấu trúc hoang dã.",
  "16|野生|yěshēng|Hoang dã|中国有野生大熊猫。|Trung Quốc có gấu trúc hoang dã.",
  "16|关于|guānyú|Về, liên quan đến|我想借一本关于动物的书。|Tôi muốn mượn một quyển sách về động vật.",
  "16|饱|bǎo|No|这只大熊猫没吃饱，你看它还在找吃的。|Con gấu trúc này ăn chưa no, nhìn kìa nó vẫn đang tìm đồ ăn.",
  "16|张|zhāng|Mở, há (miệng)|小猫看到妈妈后马上张开嘴要吃的。|Mèo con thấy mẹ liền há miệng đòi ăn ngay.",
  "16|嘴|zuǐ|Miệng|它站起来张着嘴找吃的呢。|Nó đang đứng dậy há miệng tìm đồ ăn kìa.",
  "16|身边|shēnbiān|Bên cạnh, bên mình|它身边那只熊猫半天没动。|Con gấu trúc bên cạnh nó mãi chẳng nhúc nhích.",
  "16|半天|bàntiān|Nửa ngày, một lúc lâu|我的手机不见了，我找了半天也没找到。|Điện thoại tôi mất rồi, tìm cả buổi cũng không thấy.",
  "16|脸|liǎn|Khuôn mặt|我看不见它的脸，可能在睡觉吧。|Mẹ không nhìn thấy mặt nó, chắc đang ngủ rồi.",
  "16|大人|dàren|Người lớn|大人和孩子都很喜欢大熊猫。|Người lớn và trẻ em đều rất thích gấu trúc.",
  "16|喜爱|xǐ'ài|Yêu thích, mến mộ|大熊猫是大家最喜爱的动物。|Gấu trúc là loài động vật được mọi người yêu thích nhất.",
  "17|向|xiàng|Hướng về, về phía|别再向前走了，李老师的办公室已经到了。|Đừng đi về phía trước nữa, đến văn phòng cô Lý rồi.",
  "17|楼梯|lóutī|Cầu thang|你进去吧，我在楼梯那儿等你。|Cậu vào đi, mình đợi cậu ở chỗ cầu thang.",
  "17|害怕|hàipà|Sợ hãi, e sợ|我害怕见李老师。|Mình sợ gặp cô Lý lắm.",
  "17|生气|shēngqì|Tức giận, giận dữ|最近我做错了好几件事，我怕李老师生气。|Gần đây mình làm sai mấy việc liền, sợ cô Lý giận.",
  "17|常见|cháng jiàn|Thường gặp, phổ biến|做错事情是很常见的。|Làm sai chuyện là việc rất thường gặp.",
  "17|聪明|cōngmíng|Thông minh|有的人虽然很聪明，但是会在简单的事情中出错。|Có người tuy rất thông minh nhưng lại hay mắc lỗi ở những việc đơn giản.",
  "17|错|cuò|Lỗi sai, sai lầm|不要在简单的事情中出错。|Đừng mắc lỗi ở những việc đơn giản.",
  "17|认为|rènwéi|Cho rằng, nhận định|我认为汉字有点儿难，但是也非常有意思。|Tôi cho rằng chữ Hán hơi khó nhưng cũng rất thú vị.",
  "17|到处|dàochù|Khắp nơi, đâu đâu cũng|同学们都在到处找工作呢。|Các bạn học đều đang đi tìm việc khắp nơi rồi.",
  "17|继续|jìxù|Tiếp tục|我不想现在就工作，还想继续学习。|Mình chưa muốn đi làm ngay, vẫn muốn tiếp tục học.",
  "17|同意|tóngyì|Đồng ý|他说的话我一句也不同意。|Lời anh ta nói tôi chẳng đồng ý câu nào.",
  "17|可|kě|Nhưng, mà|可我还没想好学什么。|Nhưng mình vẫn chưa nghĩ ra nên học gì.",
  "17|屋子|wūzi|Căn phòng|我记得那个屋子里有些跟电脑有关的书。|Mình nhớ trong căn phòng kia có ít sách liên quan đến máy tính.",
  "17|有关|yǒuguān|Liên quan đến|今天下午的会议跟留学生有关吗？|Cuộc họp chiều nay có liên quan đến du học sinh không?",
  "17|关机|guānjī|Tắt máy (điện thoại)|天中，你的手机怎么关机了？|Thiên Trung, sao điện thoại cậu lại tắt máy?",
  "17|前天|qiántiān|Hôm kia|前天我看见家月了。|Hôm kia mình có gặp Gia Nguyệt.",
  "17|留学|liúxué|Du học|她告诉我你打算继续留学？|Cậu ấy bảo mình cậu định tiếp tục đi du học à?",
  "17|国家|guójiā|Quốc gia, đất nước|我还没想好去哪个国家留学。|Mình vẫn chưa nghĩ ra nên đi du học nước nào.",
  "17|比如|bǐrú|Ví dụ như|中国的很多城市历史都很长，比如北京、南京、西安。|Nhiều thành phố Trung Quốc có lịch sử rất lâu đời, ví dụ như Bắc Kinh, Nam Kinh, Tây An.",
  "17|查|chá|Tra cứu, kiểm tra|好，那我上网查一查。|Được, vậy mình lên mạng tra thử xem.",
  "17|有用|yǒuyòng|Hữu ích, có ích|我给你介绍几个有用的网站。|Mình giới thiệu cho cậu vài trang web hữu ích.",
  "17|容易|róngyì|Dễ dàng|这个问题真不容易回答。|Câu hỏi này thực sự không dễ trả lời.",
  "17|回答|huídá|Trả lời|这个问题我还没想清楚怎么回答他。|Câu hỏi này tôi vẫn chưa nghĩ rõ nên trả lời anh ấy thế nào.",
  "17|方向|fāngxiàng|Phương hướng, định hướng|大学的时候就应该选好以后工作的方向。|Hồi đại học là nên chọn sẵn định hướng công việc sau này rồi.",
  "17|只有|zhǐyǒu|Chỉ có (đi với 才)|只有每天锻炼身体，才会越来越健康。|Chỉ có rèn luyện thân thể mỗi ngày mới ngày càng khỏe mạnh.",
  "17|真正|zhēnzhèng|Thực sự, chân chính|想清楚自己真正喜欢什么。|Nghĩ cho rõ bản thân thực sự thích điều gì.",
  "17|难题|nántí|Bài toán khó, vấn đề nan giải|怎么让父母同意我的选择是一个难题。|Làm sao để bố mẹ đồng ý với lựa chọn của mình là một bài toán khó.",
  "18|怎样|zěnyàng|Như thế nào, ra sao|你想怎样过今年的春节？|Bạn muốn đón Tết năm nay như thế nào?",
  "18|过节|guòjié|Đón lễ, ăn Tết|今年打算回去过节。|Năm nay dự định về nhà đón Tết.",
  "18|节|jié|Ngày lễ, Tết|春节是中国最重要的节。|Tết Nguyên đán là ngày lễ quan trọng nhất của Trung Quốc.",
  "18|节日|jiérì|Ngày lễ|春节是中国最重要的节日。|Tết Nguyên đán là ngày lễ quan trọng nhất của Trung Quốc.",
  "18|联欢|liánhuān|Liên hoan, vui chung|我们一边包饺子，一边看春节联欢晚会。|Nhà mình vừa gói sủi cảo vừa xem chương trình Gala Chào Xuân.",
  "18|大概|dàgài|Khoảng chừng, đại khái|春节大概放七八天假。|Tết Nguyên đán nghỉ khoảng bảy tám ngày.",
  "18|春节|Chūnjié|Tết Nguyên đán (Tết Âm lịch)|我要在中国过春节，真开心。|Mình sắp được đón Tết Nguyên đán ở Trung Quốc, vui quá.",
  "18|阿姨|āyí|Cô, dì|张阿姨，过年好！|Cháu chúc mừng năm mới cô Trương ạ!",
  "18|叔叔|shūshu|Chú, bác trai|李叔叔，这是我准备的礼物。|Chú Lý ơi, đây là món quà cháu chuẩn bị ạ.",
  "18|收|shōu|Nhận|这是我给您准备的小礼物，请您收下。|Đây là món quà nhỏ cháu tặng cô chú, xin cô chú nhận cho ạ.",
  "18|总|zǒng|Luôn luôn|过年的时候，小孩子总会收到大人给的红包。|Dịp Tết, trẻ con luôn nhận được lì xì của người lớn.",
  "18|起|qǐ|Nhắc đến (说起); bắt đầu từ (从...起)|总听小文说起你，今天终于见面了。|Cứ nghe Tiểu Văn nhắc đến cháu mãi, hôm nay cuối cùng cũng được gặp.",
  "18|见面|jiànmiàn|Gặp mặt|春节有时间一定要跟老朋友见面。|Dịp Tết hễ có thời gian nhất định phải gặp mặt bạn cũ.",
  "18|矿泉水|kuàngquánshuǐ|Nước khoáng|桌子上有饮料，还有矿泉水。|Trên bàn có nước ngọt và cả nước khoáng nữa.",
  "18|刚刚|gānggāng|Vừa mới|我刚刚看视频学会了包饺子。|Cháu vừa xem video học được cách gói sủi cảo đấy ạ.",
  "18|出发|chūfā|Xuất phát, khởi hành|这是他从北京出发时，我们全家在机场照的。|Đây là ảnh cả nhà chụp ở sân bay lúc nó xuất phát từ Bắc Kinh.",
  "18|不久|bùjiǔ|Không lâu|时间过得真快，好像是不久前发生的一样。|Thời gian trôi nhanh quá, cứ như mới xảy ra cách đây không lâu vậy.",
  "18|发生|fāshēng|Xảy ra, phát sinh|这一年发生了很多开心的事。|Năm nay đã xảy ra rất nhiều chuyện vui.",
  "18|刚|gāng|Vừa mới|我刚来中国几个月，还没过过春节。|Tôi mới đến Trung Quốc vài tháng, chưa từng đón Tết Nguyên đán.",
  "18|只要|zhǐyào|Chỉ cần (đi với 就)|只要你同意，我们就这么决定了。|Chỉ cần bạn đồng ý, chúng ta cứ quyết định thế nhé.",
  "18|学期|xuéqī|Học kỳ|还有最后一个学期就要毕业了。|Còn một học kỳ cuối cùng nữa là tốt nghiệp rồi.",
  "18|毕业|bìyè|Tốt nghiệp|他毕业后很快就会回来了。|Sau khi tốt nghiệp anh ấy sẽ sớm quay về thôi.",
  "18|出生|chūshēng|Sinh ra, ra đời|他们给我看了李文出生时的照片。|Họ cho mình xem ảnh hồi Lý Văn mới chào đời.",
  "18|过去|guòqù|Quá khứ, trước đây|他们给我讲了很多他过去的故事。|Họ kể cho mình nghe rất nhiều câu chuyện quá khứ của cậu ấy.",
  "18|懂得|dǒngde|Hiểu được, thấm thía|在他身上，我懂得了坚持的重要性。|Ở cậu ấy, mình hiểu được tầm quan trọng của sự kiên trì.",
  "18|坚持|jiānchí|Kiên trì|只要一直坚持，就能完成自己的目标。|Chỉ cần luôn kiên trì thì sẽ hoàn thành được mục tiêu của mình.",
  "18|完成|wánchéng|Hoàn thành|今年的目标还没完成呢。|Mục tiêu năm nay vẫn chưa hoàn thành đâu.",
  "18|目标|mùbiāo|Mục tiêu|我一定会完成自己的目标。|Tôi nhất định sẽ hoàn thành mục tiêu của mình.",
  "18|发展|fāzhǎn|Phát triển|我相信，他以后一定会发展得更好。|Tôi tin sau này anh ấy nhất định sẽ phát triển tốt hơn nữa."
];

export const HSK4_RAW_VOCAB = [
  "1|签证|qiānzhèng|Thị thực (visa)|请把护照、签证和入学通知书给我。|Vui lòng đưa tôi hộ chiếu, visa và giấy báo nhập học.",
  "1|入学|rùxué|Nhập học|我去年九月入学北京大学。|Tôi nhập học Đại học Bắc Kinh tháng 9 năm ngoái.",
  "1|通知|tōngzhī|Thông báo|学校有任何通知，我都会第一时间告诉你。|Trường có bất kỳ thông báo nào tôi sẽ báo bạn ngay.",
  "1|证件|zhèngjiàn|Giấy tờ tùy thân|这是我们的证件和材料。|Đây là giấy tờ và tài liệu của chúng tôi.",
  "1|材料|cáiliào|Tài liệu, hồ sơ|请准备好申请材料。|Vui lòng chuẩn bị sẵn hồ sơ đăng ký.",
  "1|证|zhèng|Giấy chứng nhận, thẻ|这是你们的学生证。|Đây là thẻ sinh viên của các em.",
  "1|任何|rènhé|Bất kỳ|你们以后有任何问题都可以来找我。|Sau này các em có bất kỳ vấn đề gì đều có thể tìm tôi.",
  "1|食堂|shítáng|Nhà ăn, căng tin|学校有好几个食堂。|Trường có mấy nhà ăn liền.",
  "1|座|zuò|Tòa, ngọn (lượng từ cho tòa nhà/núi)|学校就像一座小城市。|Trường học giống như một thành phố nhỏ.",
  "1|申请|shēnqǐng|Đăng ký, nộp đơn xin|咱们可以申请奖学金。|Chúng mình có thể nộp đơn xin học bổng.",
  "1|奖学金|jiǎngxuéjīn|Học bổng|她获得了三年的奖学金。|Cô ấy đã nhận được học bổng ba năm.",
  "1|表现|biǎoxiàn|Biểu hiện, thể hiện|表现好的学生有机会获得奖学金。|Sinh viên thể hiện tốt có cơ hội nhận học bổng.",
  "1|获得|huòdé|Đạt được, giành được|她获得了第一名。|Cô ấy đã giành giải nhất.",
  "1|要是|yàoshi|Nếu như|要是申请到奖学金，就能减轻压力。|Nếu xin được học bổng thì có thể giảm bớt áp lực.",
  "1|减轻|jiǎnqīng|Giảm bớt, làm nhẹ đi|减轻不少经济压力。|Giảm bớt không ít áp lực kinh tế.",
  "1|经济|jīngjì|Kinh tế|我对经济很感兴趣。|Tôi rất hứng thú với kinh tế.",
  "1|压力|yālì|Áp lực|别给自己太大压力。|Đừng tự tạo cho mình quá nhiều áp lực.",
  "1|加油|jiāyóu|Cố lên|我们一起加油吧！|Chúng mình cùng cố lên nhé!",
  "1|随着|suízhe|Cùng với, theo|随着中国的发展，越来越多留学生来中国。|Cùng với sự phát triển của Trung Quốc, ngày càng nhiều du học sinh đến đây.",
  "1|课程|kèchéng|Khóa học, môn học|他们可以先上一年的中文课程。|Họ có thể học khóa tiếng Trung một năm trước.",
  "1|专业|zhuānyè|Chuyên ngành; chuyên nghiệp|你打算学习什么专业？|Bạn định học chuyên ngành gì?",
  "1|本科|běnkē|Đại học (hệ cử nhân)|除了读本科课程，还可以读硕士。|Ngoài học hệ cử nhân còn có thể học thạc sĩ.",
  "1|硕士|shuòshì|Thạc sĩ|她决定参加硕士研究生考试。|Cô ấy quyết định thi cao học thạc sĩ.",
  "1|研究生|yánjiūshēng|Nghiên cứu sinh (sau đại học)|我想申请博士研究生。|Tôi muốn đăng ký nghiên cứu sinh tiến sĩ.",
  "1|博士|bóshì|Tiến sĩ|李文正在攻读医学博士。|Lý Văn đang học tiến sĩ y khoa.",
  "1|研究|yánjiū|Nghiên cứu|我想认真研究中国历史和文化。|Tôi muốn nghiên cứu nghiêm túc lịch sử và văn hóa Trung Quốc.",
  "1|活动|huódòng|Hoạt động|我喜欢参加校园活动。|Tôi thích tham gia các hoạt động ở trường.",
  "1|通过|tōngguò|Thông qua, qua|通过这些交流，能更快适应大学生活。|Thông qua những giao lưu này, có thể thích nghi cuộc sống đại học nhanh hơn.",
  "1|交流|jiāoliú|Giao lưu, trao đổi|多跟中国学生交流。|Giao lưu nhiều hơn với sinh viên Trung Quốc.",
  "1|适应|shìyìng|Thích nghi|她很快就适应了北京的生活。|Cô ấy rất nhanh đã thích nghi với cuộc sống ở Bắc Kinh.",
  "1|将来|jiānglái|Tương lai|你将来想做什么工作？|Tương lai bạn muốn làm công việc gì?",
  "1|国际|guójì|Quốc tế|我想在国际公司工作。|Tôi muốn làm việc ở công ty quốc tế.",
  "1|当|dāng|Làm (nghề nghiệp, vai trò)|她打算回国后当一名医生。|Cô ấy dự định về nước làm bác sĩ.",
  "1|教育|jiàoyù|Giáo dục|她选择国际中文教育专业。|Cô ấy chọn ngành giáo dục tiếng Trung quốc tế.",
  "1|成为|chéngwéi|Trở thành|他想成为一名作家。|Anh ấy muốn trở thành một nhà văn.",
  "1|教师|jiàoshī|Giáo viên, giảng viên|她想当一名中文教师。|Cô ấy muốn làm giảng viên tiếng Trung.",
  "1|贸易|màoyì|Thương mại|我想了解国际贸易知识。|Tôi muốn tìm hiểu kiến thức thương mại quốc tế.",
  "1|方面|fāngmiàn|Phương diện, mặt|在内容方面，您觉得有需要改的吗？|Về mặt nội dung, anh/chị thấy có gì cần sửa không?",
  "1|知识|zhīshi|Kiến thức|学习语言和专业知识。|Học ngôn ngữ và kiến thức chuyên ngành.",
  "1|另|lìng|Khác, một mặt khác|一方面学习，另一方面做准备。|Một mặt học tập, mặt khác chuẩn bị sẵn sàng.",
  "2|房东|fángdōng|Chủ nhà|房东很热情。|Chủ nhà rất nhiệt tình.",
  "2|出租|chūzū|Cho thuê|那个大房间出租。|Căn phòng lớn kia cho thuê.",
  "2|房租|fángzū|Tiền thuê nhà|房租每月5500元。|Tiền thuê nhà mỗi tháng 5500 tệ.",
  "2|收拾|shōushi|Dọn dẹp, thu dọn|现在已经收拾好了。|Hiện tại đã dọn dẹp xong rồi.",
  "2|租|zū|Thuê|我决定租这个房子。|Tôi quyết định thuê căn nhà này.",
  "2|嗯|ng|Ừm, vâng|嗯，这个房间真不小。|Ừm, căn phòng này đúng là không nhỏ.",
  "2|亮|liàng|Sáng sủa|房间很大，还挺亮。|Phòng rất rộng, lại khá sáng sủa.",
  "2|就是|jiùshì|Thế là được, chính là|决定了告诉我就是了。|Quyết định rồi cứ báo tôi là được.",
  "2|种|zhòng|Trồng|小区里种了不少树。|Trong khu dân cư trồng không ít cây.",
  "2|周围|zhōuwéi|Xung quanh|周围环境很安静。|Môi trường xung quanh rất yên tĩnh.",
  "2|不过|búguò|Nhưng mà, tuy nhiên|环境不错，不过有点儿吵。|Môi trường tốt nhưng hơi ồn chút.",
  "2|毕业|bìyè|Tốt nghiệp|很多刚毕业的学生住在这里。|Rất nhiều sinh viên mới tốt nghiệp sống ở đây.",
  "2|恐怕|kǒngpà|E rằng, sợ rằng|恐怕会影响你休息。|E rằng sẽ ảnh hưởng đến việc nghỉ ngơi của bạn.",
  "2|热闹|rènao|Náo nhiệt, đông vui|大家可以一起热闹热闹。|Mọi người có thể cùng nhau vui vẻ náo nhiệt.",
  "2|入住|rùzhù|Dọn vào ở, nhận phòng|明天就入住新家。|Ngày mai sẽ dọn vào nhà mới.",
  "2|日记|rìjì|Nhật ký|她写了一篇日记。|Cô ấy viết một bài nhật ký.",
  "2|顺利|shùnlì|Thuận lợi, suôn sẻ|我顺利租到了合适的房子。|Tôi đã thuê được căn nhà phù hợp một cách thuận lợi.",
  "2|并|bìng|Và, đồng thời; hoàn toàn không|她考上了大学并申请到了奖学金。|Cô ấy đỗ đại học và giành được học bổng.",
  "2|客厅|kètīng|Phòng khách|客厅里有沙发和电视。|Trong phòng khách có sô-pha và tivi.",
  "2|台|tái|Chiếc, cái (lượng từ cho máy móc/thiết bị)|一台大电视和一台空调。|Một chiếc tivi lớn và một chiếc điều hòa.",
  "2|厨房|chúfáng|Nhà bếp|厨房里有冰箱。|Trong bếp có tủ lạnh.",
  "2|平常|píngcháng|Bình thường, ngày thường|我平常在学校食堂吃。|Bình thường tôi ăn ở nhà ăn trường.",
  "2|基本上|jīběnshàng|Về cơ bản|我基本上不做饭。|Về cơ bản tôi không nấu ăn.",
  "2|整个|zhěnggè|Toàn bộ, cả|看完整个房子后，我很满意。|Xem xong cả căn nhà tôi rất hài lòng.",
  "2|毛巾|máojīn|Khăn mặt, khăn tắm|我准备去买几条毛巾。|Tôi định đi mua mấy chiếc khăn.",
  "2|建议|jiànyì|Gợi ý, lời khuyên; đề nghị|根据李文的建议，她先上网看。|Theo lời khuyên của Lý Văn, cô ấy xem trên mạng trước.",
  "2|查看|chákàn|Xem, kiểm tra|在网站上查看有关信息。|Xem thông tin liên quan trên trang web.",
  "2|信息|xìnxī|Thông tin, tin nhắn|这条出租信息很合适。|Thông tin cho thuê này rất phù hợp.",
  "2|查找|cházhǎo|Tìm kiếm|在网上查找合适的房子。|Tìm kiếm căn nhà phù hợp trên mạng.",
  "2|接着|jiēzhe|Tiếp theo, sau đó|接着又去看了看房子。|Tiếp theo lại đi xem thử nhà.",
  "2|同时|tóngshí|Đồng thời|同时了解周围的环境。|Đồng thời tìm hiểu môi trường xung quanh.",
  "2|位置|wèizhì|Vị trí|房子位置很方便。|Vị trí căn nhà rất thuận tiện.",
  "2|价格|jiàgé|Giá cả|价格和环境都合适。|Giá cả và môi trường đều phù hợp.",
  "2|理想|lǐxiǎng|Lý tưởng|租到了理想的房子。|Đã thuê được căn nhà lý tưởng.",
  "2|由于|yóuyú|Do, bởi vì|由于刚工作，工资还不太高。|Do mới đi làm nên lương chưa cao lắm.",
  "2|工资|gōngzī|Tiền lương|他的工资很高。|Lương của anh ấy rất cao.",
  "2|感|gǎn|Cảm giác (hậu tố)|有自己的房子更有安全感。|Có nhà riêng thấy an toàn hơn.",
  "3|十字路口|shízì lùkǒu|Ngã tư|到十字路口不要过马路。|Đến ngã tư đừng băng qua đường.",
  "3|直接|zhíjiē|Trực tiếp, thẳng|直接右转就到了。|Rẽ phải thẳng là tới.",
  "3|转|zhuǎn|Rẽ, chuyển|到路口向右转。|Đến ngã tư rẽ phải.",
  "3|正好|zhènghǎo|Vừa hay, đúng lúc|正好我也去那边，一起走吧。|Vừa hay tôi cũng đi hướng đó, đi cùng nhé.",
  "3|熟悉|shúxi|Quen thuộc|我刚来，不熟悉路。|Tôi mới đến nên chưa quen đường.",
  "3|正|zhèng|Chính (hướng)|北京的路都是正南正北的。|Đường Bắc Kinh đều theo chính Nam chính Bắc.",
  "3|目的地|mùdìdì|Điểm đến|很容易找到目的地。|Rất dễ tìm thấy điểm đến.",
  "3|下载|xiàzài|Tải xuống (download)|他帮我下载了微信和支付宝。|Anh ấy giúp tôi tải WeChat và Alipay.",
  "3|进行|jìnxíng|Tiến hành|用手机进行支付。|Dùng điện thoại để thanh toán.",
  "3|支付|zhīfù|Thanh toán, chi trả|中国人都习惯用手机支付。|Người Trung Quốc đều quen thanh toán bằng điện thoại.",
  "3|软件|ruǎnjiàn|Phần mềm, ứng dụng|这两个软件很好用。|Hai ứng dụng này rất dễ dùng.",
  "3|不仅|bùjǐn|Không những|我不仅会扫码，还会网购了。|Tôi không những biết quét mã mà còn biết mua hàng online.",
  "3|扫码|sǎomǎ|Quét mã QR|在超市扫码结账。|Quét mã tính tiền ở siêu thị.",
  "3|结账|jiézhàng|Tính tiền, thanh toán hóa đơn|我们用手机结账吧。|Chúng ta thanh toán bằng điện thoại đi.",
  "3|购物|gòuwù|Mua sắm|现在很流行网上购物。|Hiện nay rất thịnh hành mua sắm trực tuyến.",
  "3|订|dìng|Đặt (hàng, vé)|我在网上订了一台电脑。|Tôi đã đặt mua một chiếc máy tính trên mạng.",
  "3|快递|kuàidì|Chuyển phát nhanh|快递员要到了，我得回去。|Nhân viên giao hàng sắp tới rồi, tôi phải về.",
  "3|现金|xiànjīn|Tiền mặt|我可以用现金结账吗？|Tôi có thể trả bằng tiền mặt không?",
  "3|网购|wǎnggòu|Mua sắm trực tuyến|中国网购选择多、送货快。|Mua sắm online ở Trung Quốc nhiều lựa chọn, giao hàng nhanh.",
  "3|寄|jì|Gửi (bưu phẩm, thư)|学会了寄快递。|Đã học được cách gửi chuyển phát nhanh.",
  "3|等|děng|Vân vân (liệt kê)|手机、电脑等电子产品。|Điện thoại, máy tính và các sản phẩm điện tử khác.",
  "3|货|huò|Hàng hóa|网购送货很快。|Mua hàng online giao hàng rất nhanh.",
  "3|甚至|shènzhì|Thậm chí|很多留学生甚至改变了购物习惯。|Nhiều du học sinh thậm chí còn thay đổi thói quen mua sắm.",
  "3|改变|gǎibiàn|Thay đổi|改变了自己的习惯。|Đã thay đổi thói quen của mình.",
  "3|手指|shǒuzhǐ|Ngón tay|动动手指就能买到东西。|Chỉ cần chạm ngón tay là mua được đồ.",
  "3|乱|luàn|Bừa bãi, lung tung|担心自己网购时会乱花钱。|Lo lắng khi mua hàng online sẽ tiêu tiền lung tung.",
  "3|管|guǎn|Quản lý, kiềm chế|怎么才能管住自己不乱花钱呢？|Làm sao kiềm chế bản thân không tiêu tiền bừa bãi?",
  "3|提供|tígōng|Cung cấp|订票时需要提供个人信息。|Khi đặt vé cần cung cấp thông tin cá nhân.",
  "3|身份证|shēnfènzhèng|Căn cước công dân / CMND|办入住需要您的身份证。|Làm thủ tục nhận phòng cần căn cước công dân của bạn.",
  "3|个人|gèrén|Cá nhân|保护个人信息安全。|Bảo vệ an toàn thông tin cá nhân.",
  "3|能否|néngfǒu|Có thể hay không|我的信息能否得到保护？|Thông tin của tôi có được bảo vệ hay không?",
  "3|保护|bǎohù|Bảo vệ|法律很好地保护了个人信息。|Pháp luật bảo vệ rất tốt thông tin cá nhân.",
  "3|于是|yúshì|Thế là, vì vậy|大家都在等，于是我先去了。|Mọi người đều đang đợi, thế là tôi đi trước.",
  "3|密码|mìmǎ|Mật khẩu|别把密码随便告诉别人。|Đừng tùy tiện nói mật khẩu cho người khác.",
  "3|随便|suíbiàn|Tùy tiện|不要随便发车票信息。|Đừng tùy tiện đăng thông tin vé tàu.",
  "3|技术|jìshù|Kỹ thuật, công nghệ|网络技术发展很快。|Công nghệ mạng phát triển rất nhanh.",
  "3|法律|fǎlǜ|Pháp luật|通过法律手段保护安全。|Thông qua biện pháp pháp lý để bảo vệ an toàn.",
  "3|手段|shǒuduàn|Biện pháp, thủ đoạn|用技术和法律等手段。|Dùng biện pháp công nghệ và pháp luật.",
  "3|保证|bǎozhèng|Đảm bảo|保证个人信息安全。|Đảm bảo an toàn thông tin cá nhân.",
  "3|网络|wǎngluò|Mạng internet|网络安全很重要。|An ninh mạng rất quan trọng.",
  "4|啊|ā|À, ô (thán từ)|啊，我的手机停机了！|Ôi, điện thoại tôi bị khóa chiều gọi rồi!",
  "4|停|tíng|Dừng, tạm ngừng, khóa (máy)|外面的雨停了。|Mưa bên ngoài tạnh rồi.",
  "4|交|jiāo|Nộp, giao|我忘了交电话费。|Tôi quên nộp tiền điện thoại rồi.",
  "4|费|fèi|Phí, chi phí|电话费和房租。|Tiền điện thoại và tiền nhà.",
  "4|信号|xìnhào|Tín hiệu, sóng|手机没有信号，上不了网。|Điện thoại mất sóng, không lên mạng được.",
  "4|感谢|gǎnxiè|Cảm ơn, biết ơn|太感谢你了！|Cảm ơn bạn nhiều lắm!",
  "4|联系|liánxì|Liên hệ|能不能告诉我你的联系方式？|Bạn có thể cho tôi xin thông tin liên hệ không?",
  "4|方式|fāngshì|Phương thức, cách thức|出行方式越来越多。|Phương thức đi lại ngày càng nhiều.",
  "4|客气|kèqi|Khách sáo|别客气，很高兴能帮到你。|Đừng khách sáo, rất vui được giúp bạn.",
  "4|剩|shèng|Còn lại, thừa|再去车里拿剩下的东西。|Lại ra xe lấy phần đồ còn lại.",
  "4|提|tí|Xách (tay)|我帮您提上去吧。|Cháu xách lên giúp cô nhé.",
  "4|袋子|dàizi|Túi, bao|这几个袋子太重了。|Mấy chiếc túi này nặng quá.",
  "4|重|zhòng|Nặng|这个箱子很重。|Cái vali này rất nặng.",
  "4|算|suàn|Coi như, tính là|提东西就算锻炼身体了。|Xách đồ coi như tập thể dục luôn.",
  "4|再说|zàishuō|Hơn nữa, vả lại|再说邻居之间就是要互相帮助。|Hơn nữa hàng xóm với nhau thì phải giúp đỡ lẫn nhau.",
  "4|之间|zhījiān|Giữa|同学之间要互相学习。|Giữa các bạn học cần học hỏi lẫn nhau.",
  "4|互相|hùxiāng|Lẫn nhau|我们互相帮助。|Chúng ta giúp đỡ lẫn nhau.",
  "4|辛苦|xīnkǔ|Vất vả|那就辛苦你了。|Vậy làm phiền bạn vất vả rồi.",
  "4|出行|chūxíng|Đi lại, di chuyển|短距离出行骑车很方便。|Đi lại cự ly ngắn đi xe đạp rất tiện.",
  "4|距离|jùlí|Khoảng cách|我家到公司的距离不算远。|Khoảng cách từ nhà đến công ty không xa lắm.",
  "4|往往|wǎngwǎng|Thường thường|短距离出行往往选择骑车。|Đi lại cự ly ngắn thường chọn đi xe đạp.",
  "4|既|jì|Vừa... vừa...|既方便又环保。|Vừa tiện lợi lại vừa thân thiện môi trường.",
  "4|电动车|diàndòngchē|Xe điện|他打算买一辆电动车。|Anh ấy định mua một chiếc xe điện.",
  "4|速度|sùdù|Tốc độ|电动车速度快。|Xe điện tốc độ nhanh.",
  "4|充电|chōngdiàn|Sạc điện|电动车充电很方便。|Xe điện sạc pin rất tiện.",
  "4|流行|liúxíng|Thịnh hành, phổ biến|这种衣服今年很流行。|Kiểu áo này năm nay rất thịnh hành.",
  "4|省|shěng|Tiết kiệm|为了省力气，他骑电动车。|Để tiết kiệm sức, anh ấy đi xe điện.",
  "4|力气|lìqi|Sức lực|我一点儿力气也没有了。|Tôi chẳng còn chút sức lực nào nữa.",
  "4|乘客|chéngkè|Hành khách|乘客可以在地铁站买早餐。|Hành khách có thể mua bữa sáng ở ga tàu điện ngầm.",
  "4|购买|gòumǎi|Mua|直接扫码购买食物。|Quét mã QR mua đồ ăn trực tiếp.",
  "4|食物|shíwù|Thức ăn, thực phẩm|站里有各种食物和饮料。|Trong ga có nhiều loại đồ ăn và thức uống.",
  "4|免费|miǎnfèi|Miễn phí|提供免费借雨伞服务。|Cung cấp dịch vụ cho mượn ô miễn phí.",
  "4|早餐|zǎocān|Bữa sáng|工作日站里有早餐车。|Ngày làm việc trong ga có xe bán đồ ăn sáng.",
  "4|来得及|láidejí|Kịp (thời gian)|没来得及吃早饭。|Chưa kịp ăn sáng.",
  "4|鲜花|xiānhuā|Hoa tươi|地铁站里有鲜花店。|Trong ga tàu điện ngầm có tiệm hoa tươi.",
  "4|顺便|shùnbiàn|Tiện thể|下班时顺便买花送给家人。|Tan làm tiện thể mua hoa tặng gia đình.",
  "4|心情|xīnqíng|Tâm trạng|心情变得更加愉快。|Tâm trạng trở nên vui vẻ hơn.",
  "4|更加|gèngjiā|Càng thêm|身体更加健康。|Cơ thể càng thêm khỏe mạnh.",
  "4|愉快|yúkuài|Vui vẻ, dễ chịu|祝你周末愉快！|Chúc bạn cuối tuần vui vẻ!",
  "5|至少|zhìshǎo|Ít nhất|你来中国至少两个月了。|Bạn đến Trung Quốc ít nhất hai tháng rồi.",
  "5|中餐|zhōngcān|Món ăn Trung Quốc|习惯吃中餐了吗？|Đã quen ăn món Trung Quốc chưa?",
  "5|专门|zhuānmén|Chuyên biệt, đặc biệt|这是我专门为你做的。|Đây là món tôi đặc biệt làm riêng cho bạn.",
  "5|煮|zhǔ|Luộc, nấu sôi|先用水把鱼煮熟。|Trước tiên dùng nước luộc chín cá.",
  "5|油|yóu|Dầu ăn|家里没油了，去买一瓶吧。|Nhà hết dầu ăn rồi, đi mua một chai đi.",
  "5|道|dào|Món (lượng từ cho món ăn)|一道菜和一道汤。|Một món ăn và một món canh.",
  "5|熟|shú|Chín; quen thuộc|饺子煮熟了吧？|Sủi cảo luộc chín rồi nhỉ?",
  "5|倒|dào|Rót, đổ, rưới|最后再倒上辣椒油。|Cuối cùng rưới dầu ớt lên.",
  "5|辣椒|làjiāo|Ớt|我不爱吃辣椒。|Tôi không thích ăn ớt.",
  "5|辣|là|Cay|这道菜辣得厉害。|Món này cay quá trời.",
  "5|敢|gǎn|Dám|我不敢吃太辣的菜。|Tôi không dám ăn món quá cay.",
  "5|肚子|dùzi|Bụng|我肚子有点儿不舒服。|Bụng tôi hơi khó chịu.",
  "5|相同|xiāngtóng|Giống nhau, tương đồng|相同的字，顺序一换意思就变了。|Cùng một chữ, đổi thứ tự là nghĩa khác.",
  "5|顺序|shùnxù|Thứ tự|按照顺序排队。|Xếp hàng theo thứ tự.",
  "5|够|gòu|Đủ; thật là|你的中文水平够高的！|Trình độ tiếng Trung của bạn cao thật đấy!",
  "5|不够|búgòu|Không đủ|时间不够了。|Không đủ thời gian nữa rồi.",
  "5|达到|dádào|Đạt tới, đạt được|达到很高的水平。|Đạt đến trình độ rất cao.",
  "5|聚|jù|Tụ họp, gặp gỡ|周末大家聚在一起吃饭。|Cuối tuần mọi người tụ họp ăn cơm.",
  "5|午餐|wǔcān|Bữa trưa|我们一起吃午餐吧。|Chúng mình cùng ăn trưa đi.",
  "5|咸|xián|Mặn|这道菜是不是做得太咸了？|Món này có phải làm mặn quá không?",
  "5|凉|liáng|Nguội, mát|一会儿菜都凉了。|Một lát nữa thức ăn nguội hết bây giờ.",
  "5|酸|suān|Chua|贵州酸汤米线很有名。|Bún nước chua Quý Châu rất nổi tiếng.",
  "5|汤|tāng|Canh, súp|我点了一道汤。|Tôi gọi một món canh.",
  "5|各|gè|Mỗi, từng|大家各付各的更合适。|Mọi người tự trả phần mình thì hợp hơn.",
  "5|付|fù|Trả (tiền)|我把钱转给你付吧。|Tôi chuyển tiền cho bạn trả nhé.",
  "5|聚餐|jùcān|Liên hoan, ăn uống cùng nhau|下次再一起聚餐。|Lần sau lại cùng đi ăn nhé.",
  "5|随意|suíyì|Tùy ý, thoải mái|今天坐得比较随意。|Hôm nay ngồi khá thoải mái.",
  "5|正式|zhèngshì|Chính thức, trang trọng|正式聚餐和普通聚餐不同。|Tiệc chính thức khác với ăn uống bình thường.",
  "5|普通|pǔtōng|Bình thường, phổ thông|他只是个普通人。|Anh ấy chỉ là người bình thường.",
  "5|重视|zhòngshì|Coi trọng|大家越来越重视健康。|Mọi người ngày càng coi trọng sức khỏe.",
  "5|座位|zuòwèi|Chỗ ngồi|请问这个座位有人吗？|Xin hỏi chỗ này có người ngồi chưa?",
  "5|安排|ānpái|Sắp xếp|按照年龄大小安排座位。|Sắp xếp chỗ ngồi theo tuổi tác.",
  "5|按照|ànzhào|Theo, dựa theo|按照医生说的做。|Làm theo lời bác sĩ dặn.",
  "5|年龄|niánlíng|Tuổi tác|不同年龄的客户想法不同。|Khách hàng ở độ tuổi khác nhau có suy nghĩ khác nhau.",
  "5|面对|miànduì|Đối diện, đối mặt|坐在面对门口的座位。|Ngồi ở chỗ đối diện cửa ra vào.",
  "5|主人|zhǔrén|Chủ nhà, chủ tiệc|主人会请客人先坐。|Chủ nhà sẽ mời khách ngồi trước.",
  "5|等|děng|Đợi đến khi|等老人坐下后再坐。|Đợi người lớn tuổi ngồi xuống rồi mới ngồi.",
  "5|尊重|zūnzhòng|Tôn trọng|尊重老人的表现。|Thể hiện sự tôn trọng người lớn tuổi.",
  "6|咳嗽|késou|Ho|我一直咳嗽，咳得很厉害。|Tôi ho suốt, ho rất dữ dội.",
  "6|咳|ké|Ho|他咳得很厉害。|Anh ấy ho rất nặng.",
  "6|厉害|lìhai|Nghiêm trọng, dữ dội, giỏi|今天腿疼得厉害。|Hôm nay chân đau kinh khủng.",
  "6|严重|yánzhòng|Nghiêm trọng|这个问题很严重。|Vấn đề này rất nghiêm trọng.",
  "6|赶快|gǎnkuài|Mau chóng, nhanh lên|赶快去医院检查一下。|Mau đến bệnh viện kiểm tra đi.",
  "6|陪|péi|Đi cùng, ở bên cạnh|我陪你一起去医院。|Tôi đi bệnh viện cùng bạn.",
  "6|翻译|fānyì|Phiên dịch, dịch|我还能帮你翻译。|Tôi còn có thể giúp bạn phiên dịch.",
  "6|护士|hùshi|Y tá|请问护士，看牙去几楼？|Xin hỏi y tá, khám răng lên tầng mấy?",
  "6|表|biǎo|Bảng, mẫu đơn|请在这张表上写信息。|Vui lòng điền thông tin vào mẫu đơn này.",
  "6|性别|xìngbié|Giới tính|填写姓名、性别和年龄。|Điền họ tên, giới tính và tuổi.",
  "6|国籍|guójí|Quốc tịch|请写上您的国籍。|Vui lòng ghi quốc tịch của bạn.",
  "6|地址|dìzhǐ|Địa chỉ|把家庭地址给我。|Đưa tôi địa chỉ nhà bạn.",
  "6|挂号|guàhào|Đăng ký khám (lấy số)|先去排队挂号。|Đi xếp hàng lấy số khám trước.",
  "6|排队|páiduì|Xếp hàng|我在这里排队挂号。|Tôi xếp hàng lấy số ở đây.",
  "6|大厅|dàtīng|Đại sảnh|你先在大厅休息。|Bạn cứ nghỉ ở đại sảnh trước đi.",
  "6|偶尔|ǒu'ěr|Thỉnh thoảng|我偶尔才会生一次病。|Tôi thỉnh thoảng mới ốm một lần.",
  "6|身|shēn|Thân, người|出了一身汗。|Đổ mồ hôi khắp người.",
  "6|结果|jiéguǒ|Kết quả|检查结果出来了。|Kết quả kiểm tra có rồi.",
  "6|性|xìng|Tính (hậu tố)|流行性感冒。|Cảm cúm theo mùa.",
  "6|体温|tǐwēn|Nhiệt độ cơ thể|体温也低了一些。|Thân nhiệt cũng giảm bớt rồi.",
  "6|降|jiàng|Giảm xuống, hạ|把体温降下来。|Hạ nhiệt độ cơ thể xuống.",
  "6|光|guāng|Chỉ|光吃药恐怕不够。|Chỉ uống thuốc e rằng không đủ.",
  "6|打针|dǎzhēn|Tiêm thuốc|打针会更有效。|Tiêm thuốc sẽ hiệu quả hơn.",
  "6|有效|yǒuxiào|Có hiệu quả|这种方法很有效。|Cách này rất hiệu quả.",
  "6|按时|ànshí|Đúng giờ|按时吃药，多休息。|Uống thuốc đúng giờ, nghỉ ngơi nhiều.",
  "6|汗|hàn|Mồ hôi|睡觉时出了一身汗。|Khi ngủ đổ đầy mồ hôi.",
  "6|醒|xǐng|Tỉnh dậy|第二天醒来时好多了。|Hôm sau tỉnh dậy thấy đỡ hơn nhiều.",
  "6|感觉|gǎnjué|Cảm thấy, cảm giác|感觉头不那么疼了。|Cảm thấy đầu không còn đau như vậy nữa.",
  "6|低|dī|Thấp|体温低了一些。|Thân nhiệt hạ một chút rồi.",
  "6|难受|nánshòu|Khó chịu|身体不那么难受了。|Cơ thể không còn khó chịu lắm nữa.",
  "6|通|tōng|Thông, hiểu|担心语言不通。|Lo lắng bất đồng ngôn ngữ.",
  "6|过程|guòchéng|Quá trình|把做菜的过程拍下来。|Quay lại quá trình nấu ăn.",
  "6|部|bù|Khoa, phòng, ban|有的医院有国际部。|Có bệnh viện có khoa quốc tế.",
  "6|收费|shōufèi|Thu phí|国际部的收费比较高。|Khoa quốc tế thu phí khá cao.",
  "6|情况|qíngkuàng|Tình hình, tình trạng|医生会问病人的情况。|Bác sĩ sẽ hỏi tình trạng bệnh nhân.",
  "6|好|hǎo|Để cho, tiện để|好给出合适的治疗方法。|Để đưa ra phương pháp điều trị phù hợp.",
  "6|治疗|zhìliáo|Điều trị|顺利得到治疗。|Được điều trị thuận lợi.",
  "6|步|bù|Bước|按照医生说的一步一步来。|Làm từng bước theo lời bác sĩ dặn.",
  "7|打扰|dǎrǎo|Làm phiền|经理，打扰您一下。|Quản lý ơi, làm phiền chị một chút.",
  "7|市场|shìchǎng|Thị trường|做市场调查。|Làm khảo sát thị trường.",
  "7|调查|diàochá|Điều tra, khảo sát|调查的地点只有超市。|Địa điểm khảo sát chỉ có siêu thị.",
  "7|计划|jìhuà|Kế hoạch|计划书发到您邮箱了。|Bản kế hoạch gửi vào email chị rồi.",
  "7|内容|nèiróng|Nội dung|在内容方面有需要改的吗？|Về nội dung có chỗ nào cần sửa không?",
  "7|改|gǎi|Sửa, thay đổi|我把地址写错了，可以改吗？|Tôi viết nhầm địa chỉ, sửa lại được không?",
  "7|细心|xìxīn|Cẩn thận, chu đáo|做调查的时候要细心。|Khi làm khảo sát phải cẩn thận.",
  "7|客户|kèhù|Khách hàng|了解客户真正的想法。|Hiểu suy nghĩ thực sự của khách hàng.",
  "7|真正|zhēnzhèng|Thực sự|了解真正的原因。|Hiểu rõ nguyên nhân thực sự.",
  "7|想法|xiǎngfǎ|Suy nghĩ, ý tưởng|了解大家的想法。|Hiểu ý kiến của mọi người.",
  "7|任务|rènwù|Nhiệm vụ|按时完成任务。|Hoàn thành nhiệm vụ đúng hạn.",
  "7|及时|jíshí|Kịp thời|发现问题要及时解决。|Phát hiện vấn đề phải giải quyết kịp thời.",
  "7|出差|chūchāi|Đi công tác|下周去上海出差。|Tuần sau đi công tác Thượng Hải.",
  "7|经验|jīngyàn|Kinh nghiệm|积累更多工作经验。|Tích lũy thêm kinh nghiệm làm việc.",
  "7|采访|cǎifǎng|Phỏng vấn|打算采访一些客户。|Dự định phỏng vấn vài khách hàng.",
  "7|产品|chǎnpǐn|Sản phẩm|对新产品的看法。|Ý kiến về sản phẩm mới.",
  "7|看法|kànfǎ|Quan điểm, cách nhìn|谈谈你的看法。|Hãy nói về quan điểm của bạn.",
  "7|提前|tíqián|Trước, sớm hơn|提前准备好问题。|Chuẩn bị trước câu hỏi.",
  "7|便于|biànyú|Thuận tiện cho|便于和客户交流。|Thuận tiện trao đổi với khách hàng.",
  "7|既然|jìrán|Đã... thì...|既然时间不长，就安排好。|Đã không có nhiều thời gian thì sắp xếp cho tốt.",
  "7|谈|tán|Bàn bạc, trò chuyện|谈成了一笔生意。|Đàm phán thành công một thương vụ.",
  "7|笔|bǐ|Khoản (lượng từ cho tiền/giao dịch)|一笔不错的生意。|Một thương vụ khá ổn.",
  "7|生意|shēngyi|Kinh doanh, buôn bán|谈成了一笔生意。|Chốt được một giao dịch kinh doanh.",
  "7|困难|kùnnan|Khó khăn|遇到了一些困难。|Gặp phải một số khó khăn.",
  "7|优点|yōudiǎn|Ưu điểm|把产品的优点说清楚。|Nói rõ ưu điểm của sản phẩm.",
  "7|缺点|quēdiǎn|Nhược điểm|分析优缺点。|Phân tích ưu và nhược điểm.",
  "7|实际|shíjì|Thực tế|实际效果并不理想。|Hiệu quả thực tế không lý tưởng.",
  "7|效果|xiàoguǒ|Hiệu quả, kết quả|效果一下好了很多。|Hiệu quả tốt lên ngay lập tức.",
  "7|点|diǎn|Điểm|客户的关注点不一样。|Điểm khách hàng quan tâm không giống nhau.",
  "7|一下|yíxià|Bỗng nhiên, ngay lập tức|效果一下就好了很多。|Hiệu quả bỗng tốt hơn hẳn.",
  "7|份|fèn|Phần, bản (lượng từ)|下一份工作会更好。|Công việc tiếp theo sẽ tốt hơn.",
  "7|积累|jīlěi|Tích lũy|积累工作经验。|Tích lũy kinh nghiệm làm việc.",
  "7|使|shǐ|Khiến cho, làm cho|使发展受到影响。|Khiến sự phát triển bị ảnh hưởng.",
  "7|进入|jìnrù|Bước vào|刚进入社会时要重视学习。|Mới bước vào xã hội cần coi trọng việc học.",
  "7|社会|shèhuì|Xã hội|了解社会很重要。|Hiểu biết xã hội rất quan trọng.",
  "7|管理|guǎnli|Quản lý|公司的管理方式。|Phương thức quản lý của công ty.",
  "7|基础|jīchǔ|Nền tảng, cơ bản|先把基础打好。|Xây dựng nền tảng cho tốt trước.",
  "7|能力|nénglì|Năng lực, khả năng|提高工作能力。|Nâng cao năng lực làm việc.",
  "7|今后|jīnhòu|Sau này, về sau|今后会有更好的机会。|Sau này sẽ có cơ hội tốt hơn.",
  "8|紧张|jǐnzhāng|Căng thẳng|最近学习太紧张了。|Gần đây học hành căng thẳng quá.",
  "8|放松|fàngsōng|Thư giãn|咱们出去放松放松吧。|Chúng mình ra ngoài thư giãn chút đi.",
  "8|呀|ya|À, ơ (thán từ)|呀，正好我也想出去！|Ơ, đúng lúc tôi cũng muốn ra ngoài!",
  "8|不管|bùguǎn|Bất kể, dù cho|不管去哪儿都行。|Dù đi đâu cũng được.",
  "8|郊区|jiāoqū|Ngoại ô|去郊区游玩。|Đi dạo chơi ở ngoại ô.",
  "8|游玩|yóuwán|Du ngoạn, đi chơi|周末去郊区游玩。|Cuối tuần đi chơi ở ngoại ô.",
  "8|主意|zhǔyi|Ý kiến, chủ ý|好主意！|Ý kiến hay đấy!",
  "8|外出|wàichū|Ra ngoài|外出记得戴帽子。|Ra ngoài nhớ đội mũ.",
  "8|戴|dài|Đội, đeo|我一般不戴手表。|Tôi thường không đeo đồng hồ.",
  "8|帽子|màozi|Cái mũ, nón|戴上帽子防晒。|Đội mũ vào chống nắng.",
  "8|项目|xiàngmù|Dự án|参加了公司的很多项目。|Tham gia nhiều dự án của công ty.",
  "8|加班|jiābān|Làm thêm giờ, tăng ca|最近经常加班。|Gần đây hay phải tăng ca.",
  "8|熬夜|áoyè|Thức khuya|经常熬夜对身体不好。|Hay thức khuya không tốt cho sức khỏe.",
  "8|否则|fǒuzé|Nếu không thì|快吃药吧，否则病会更重。|Mau uống thuốc đi, nếu không bệnh nặng hơn đấy.",
  "8|失去|shīqù|Mất đi|失去健康就不值得了。|Mất đi sức khỏe thì không đáng.",
  "8|值得|zhídé|Đáng giá, xứng đáng|这个地方很值得去。|Nơi này rất đáng đi.",
  "8|暂停|zàntíng|Tạm dừng|暂停下来休息一下。|Tạm dừng lại nghỉ một chút.",
  "8|之后|zhīhòu|Sau đó, sau khi|休息之后效率更高。|Nghỉ xong hiệu suất cao hơn.",
  "8|风景|fēngjǐng|Phong cảnh|好山好水好风景。|Núi đẹp sông đẹp phong cảnh đẹp.",
  "8|效率|xiàolù|Hiệu suất, hiệu quả|工作效率下降了。|Hiệu suất làm việc giảm xuống rồi.",
  "8|下降|xiàjiàng|Giảm xuống|温度下降了。|Nhiệt độ giảm rồi.",
  "8|相比|xiāngbǐ|So với|跟加班相比，休息更重要。|So với tăng ca, nghỉ ngơi quan trọng hơn.",
  "8|因此|yīncǐ|Vì vậy, do đó|因此很多人开始改变。|Vì vậy nhiều người bắt đầu thay đổi.",
  "8|提醒|tíxǐng|Nhắc nhở|提醒自己多多放松。|Nhắc nhở bản thân thư giãn nhiều hơn.",
  "8|与|yǔ|Cùng với, và|与朋友们去郊区。|Cùng bạn bè ra ngoại ô.",
  "8|大自然|dàzìrán|Thiên nhiên|在大自然中放松自己。|Thư giãn giữa thiên nhiên.",
  "8|美丽|měilì|Xinh đẹp|美丽的景色。|Cảnh sắc xinh đẹp.",
  "8|景色|jǐngsè|Cảnh sắc|这里的景色真美。|Cảnh sắc ở đây thật đẹp.",
  "8|首都|shǒudū|Thủ đô|北京是中国的首都。|Bắc Kinh là thủ đô của Trung Quốc.",
  "8|市区|shìqū|Nội thành|在市区公园走走。|Đi dạo trong công viên nội thành.",
  "8|眼前|yǎnqián|Trước mắt|看看眼前的美景。|Ngắm cảnh đẹp trước mắt.",
  "8|美景|měijǐng|Cảnh đẹp|欣赏美景。|Thưởng thức cảnh đẹp.",
  "8|参观|cānguān|Tham quan|参观长城、故宫。|Tham quan Vạn Lý Trường Thành, Cố Cung.",
  "8|景点|jǐngdiǎn|Điểm du lịch, danh thắng|有名的景点。|Điểm du lịch nổi tiếng.",
  "8|交通|jiāotōng|Giao thông|北京交通很方便。|Giao thông Bắc Kinh rất thuận tiện.",
  "8|乘坐|chéngzuò|Đi, ngồi (phương tiện)|乘坐高铁去上海。|Đi tàu cao tốc đến Thượng Hải.",
  "8|十分|shífēn|Vô cùng, rất|住得十分方便。|Ở vô cùng thuận tiện.",
  "8|实际上|shíjìshàng|Thực tế là|实际上都是为了放松。|Thực tế đều là để thư giãn.",
  "9|祝|zhù|Chúc|祝你生日快乐！|Chúc bạn sinh nhật vui vẻ!",
  "9|巧克力|qiǎokèlì|Sô-cô-la|好漂亮的花和巧克力！|Hoa và sô-cô-la đẹp quá!",
  "9|感动|gǎndòng|Cảm động|我都感动得哭了。|Tôi cảm động đến phát khóc.",
  "9|浪漫|làngmàn|Lãng mạn|你真是细心又浪漫。|Anh thật chu đáo và lãng mạn.",
  "9|幽默|yōumò|Hài hước|你的幽默很吸引我。|Sự hài hước của anh rất thu hút em.",
  "9|耐心|nàixīn|Kiên nhẫn|很耐心地给女儿读故事。|Rất kiên nhẫn đọc truyện cho con gái.",
  "9|吸引|xīyǐn|Thu hút|比赛吸引了很多同学。|Cuộc thi thu hút rất nhiều bạn học.",
  "9|当时|dāngshí|Lúc đó, bấy giờ|当时只把你当普通朋友。|Lúc đó chỉ coi anh là bạn bình thường.",
  "9|错过|cuòguò|Bỏ lỡ|我们可能就错过了。|Chúng ta có lẽ đã bỏ lỡ nhau rồi.",
  "9|幸运|xìngyùn|May mắn|遇见你我觉得很幸运。|Gặp được anh em thấy rất may mắn.",
  "9|幸福|xìngfú|Hạnh phúc|祝他们越来越幸福。|Chúc họ ngày càng hạnh phúc.",
  "9|尽管|jǐnguǎn|Mặc dù, dù cho|尽管性格不同，但是爱好共同。|Dù tính cách khác nhau nhưng sở thích giống nhau.",
  "9|性格|xìnggé|Tính cách|她性格很好。|Tính cách cô ấy rất tốt.",
  "9|共同|gòngtóng|Chung|有很多共同爱好。|Có nhiều sở thích chung.",
  "9|责任|zérèn|Trách nhiệm|很有责任感。|Rất có tinh thần trách nhiệm.",
  "9|相互|xiānghù|Lẫn nhau|相互理解、相互支持。|Hiểu nhau, ủng hộ lẫn nhau.",
  "9|理解|lǐjiě|Thấu hiểu, hiểu|彼此理解很重要。|Thấu hiểu lẫn nhau rất quan trọng.",
  "9|支持|zhīchí|Ủng hộ|感谢你的支持。|Cảm ơn sự ủng hộ của bạn.",
  "9|印象|yìnxiàng|Ấn tượng|对他印象非常好。|Ấn tượng về anh ấy rất tốt.",
  "9|实在|shízài|Thật thà, chân thật; thực sự|人很实在，工作负责。|Người rất chân thật, làm việc có trách nhiệm.",
  "9|阳光|yángguāng|Ánh nắng; lạc quan, tươi sáng|性格阳光。|Tính cách tươi sáng, lạc quan.",
  "9|负责|fùzé|Có trách nhiệm|要对自己说的话负责。|Phải chịu trách nhiệm về lời mình nói.",
  "9|积极|jījí|Tích cực|表现非常积极。|Thể hiện rất tích cực.",
  "9|此|cǐ|Này (trang trọng)|此次出差让他们熟悉了。|Chuyến công tác này giúp họ thân thiết hơn.",
  "9|从此|cóngcǐ|Từ đó trở đi|从此成了好朋友。|Từ đó trở thành bạn tốt.",
  "9|产生|chǎnshēng|Nảy sinh, sản sinh|两人慢慢产生了爱情。|Hai người dần nảy sinh tình yêu.",
  "9|爱情|àiqíng|Tình yêu|带来了美好的爱情。|Mang đến tình yêu đẹp đẽ.",
  "9|间|jiān|Giữa|同事间的友情。|Tình bạn giữa các đồng nghiệp.",
  "9|友情|yǒuqíng|Tình bạn|美好的友情还在。|Tình bạn đẹp vẫn còn đó.",
  "9|美好|měihǎo|Tốt đẹp|美好的遇见。|Cuộc gặp gỡ tốt đẹp.",
  "9|人生|rénshēng|Cuộc đời|人生变得更加精彩。|Cuộc đời trở nên đặc sắc hơn.",
  "9|精彩|jīngcǎi|Đặc sắc, tuyệt vời|比赛很精彩。|Trận đấu rất hấp dẫn.",
  "9|感情|gǎnqíng|Tình cảm|感情越来越深。|Tình cảm ngày càng sâu đậm.",
  "9|深|shēn|Sâu sắc, sâu đậm|我对它的印象很深。|Ấn tượng của tôi về nó rất sâu.",
  "9|经营|jīngyíng|Vun đắp, kinh doanh|爱需要共同经营。|Tình yêu cần cùng nhau vun đắp.",
  "9|对方|duìfāng|Đối phương|关注对方的感受。|Quan tâm đến cảm xúc của đối phương.",
  "9|感受|gǎnshòu|Cảm nhận, cảm xúc|你有什么感受？|Bạn có cảm nhận gì?",
  "9|尤其|yóuqí|Đặc biệt là|尤其喜欢吃香蕉。|Đặc biệt thích ăn chuối.",
  "9|日子|rìzi|Ngày tháng, cuộc sống|日子越过越好。|Cuộc sống ngày càng tốt hơn.",
  "9|从来|cónglái|Từ trước tới nay|我从来没见过这种花。|Tôi chưa từng thấy loài hoa này.",
  "10|小伙子|xiǎohuǒzi|Chàng trai trẻ|这个小伙子去哈尔滨出差。|Chàng trai này đi công tác Cáp Nhĩ Tân.",
  "10|气温|qìwēn|Nhiệt độ không khí|气温降到了零下二十度。|Nhiệt độ hạ xuống âm 20 độ.",
  "10|零下|líng xià|Dưới 0 độ (âm)|零下十摄氏度。|Âm 10 độ C.",
  "10|度|dù|Độ|零下二十几度。|Âm hai mươi mấy độ.",
  "10|冻|dòng|Đóng băng, lạnh cóng|把他冻坏了。|Làm anh ấy lạnh cóng.",
  "10|后悔|hòuhuǐ|Hối hận|后悔自己穿少了。|Hối hận vì mặc ít quần áo.",
  "10|就是|jiùshì|Đúng vậy|就是啊，差别很大。|Đúng thế, khác biệt rất lớn.",
  "10|温度|wēndù|Nhiệt độ|北方的温度很低。|Nhiệt độ miền Bắc rất thấp.",
  "10|差别|chābié|Sự khác biệt|南北温度差别很大。|Nhiệt độ Nam Bắc khác biệt rất lớn.",
  "10|厚|hòu|Dày|穿上厚一点儿的衣服。|Mặc áo dày một chút.",
  "10|寒假|hánjià|Kỳ nghỉ đông|寒假你打算做什么？|Kỳ nghỉ đông bạn định làm gì?",
  "10|暖和|nuǎnhuo|Ấm áp|冬天广州比较暖和。|Mùa đông Quảng Châu khá ấm áp.",
  "10|低于|dīyú|Thấp hơn|气温低于零下十度。|Nhiệt độ thấp hơn âm 10 độ.",
  "10|摄氏度|shèshìdù|Độ C (Celsius)|只有零下五摄氏度。|Chỉ âm 5 độ C.",
  "10|受不了|shòubuliǎo|Không chịu nổi|我实在受不了那儿的冷。|Tôi thật sự không chịu nổi cái lạnh ở đó.",
  "10|举办|jǔbàn|Tổ chức|举办很多活动。|Tổ chức rất nhiều hoạt động.",
  "10|各种|gèzhǒng|Các loại|里面有各种植物。|Bên trong có đủ loại thực vật.",
  "10|植物|zhíwù|Thực vật, cây cối|各种植物。|Đủ loại cây cối.",
  "10|公里|gōnglǐ|Kilômét (km)|距离有三千多公里。|Khoảng cách hơn 3000 km.",
  "10|气候|qìhòu|Khí hậu|两地气候大不相同。|Khí hậu hai nơi rất khác nhau.",
  "10|而|ér|Còn, mà (tương phản/liên kết)|广州暖和，而哈尔滨很冷。|Quảng Châu ấm áp, còn Cáp Nhĩ Tân rất lạnh.",
  "10|此外|cǐwài|Ngoài ra|此外，两地语言也不同。|Ngoài ra, ngôn ngữ hai nơi cũng khác.",
  "10|方言|fāngyán|Tiếng địa phương, phương ngữ|很多人都有自己的方言。|Nhiều người có tiếng địa phương riêng.",
  "10|普通话|pǔtōnghuà|Tiếng phổ thông (Trung Quốc)|从小学习普通话。|Từ nhỏ học tiếng phổ thông.",
  "10|较|jiào|Khá, tương đối|差别较大。|Khác biệt khá lớn.",
  "10|使用|shǐyòng|Sử dụng|使用手机支付。|Sử dụng thanh toán di động.",
  "10|引起|yǐnqǐ|Gây ra, dẫn đến|可能会引起误会。|Có thể gây ra hiểu lầm.",
  "10|误会|wùhuì|Hiểu lầm|避免引起误会。|Tránh gây hiểu lầm.",
  "10|亲爱|qīn'ài|Thân yêu, thân mến|亲爱的同学们！|Các bạn học thân mến!",
  "10|再次|zàicì|Một lần nữa, lại|再次感谢您的支持！|Một lần nữa cảm ơn sự ủng hộ của bạn!",
  "10|开展|kāizhǎn|Triển khai, phát động|开展“绿色生活”活动。|Phát động hoạt động 'Sống xanh'.",
  "10|绿色|lǜsè|Xanh (thân thiện môi trường)|绿色出行。|Di chuyển xanh.",
  "10|环保|huánbǎo|Bảo vệ môi trường|从小事做起环保。|Bảo vệ môi trường từ việc nhỏ.",
  "10|拒绝|jùjué|Từ chối|拒绝浪费。|Từ chối lãng phí.",
  "10|浪费|làngfèi|Lãng phí|不要浪费水资源。|Đừng lãng phí tài nguyên nước.",
  "10|节约|jiéyuē|Tiết kiệm|注意节约用水。|Chú ý tiết kiệm nước.",
  "10|资源|zīyuán|Tài nguyên|节约资源。|Tiết kiệm tài nguyên.",
  "10|光|guāng|Hết sạch|餐餐都“光盘”。|Bữa nào cũng ăn sạch đĩa.",
  "10|垃圾|lājī|Rác thải|垃圾分类。|Phân loại rác.",
  "10|分类|fēnlèi|Phân loại|做好垃圾分类。|Làm tốt việc phân loại rác.",
  "10|日常|rìcháng|Hàng ngày|成为日常习惯。|Trở thành thói quen hàng ngày.",
  "11|老年|lǎonián|Tuổi già, người cao tuổi|这里的老年人真不少。|Người cao tuổi ở đây thật không ít.",
  "11|散步|sànbù|Đi dạo|李文和白家月在公园里散步。|Lý Văn và Bạch Gia Nguyệt đi dạo trong công viên.",
  "11|丰富|fēngfù|Phong phú|他们的生活真丰富。|Cuộc sống của họ thật phong phú.",
  "11|羡慕|xiànmù|Ngưỡng mộ, ghen tị|真让人羡慕。|Thật khiến người ta ngưỡng mộ.",
  "11|即使|jíshǐ|Cho dù, dù cho|即使年龄大了，也坚持学习。|Cho dù lớn tuổi rồi vẫn kiên trì học tập.",
  "11|活|huó|Sống; linh hoạt|活到老学到老。|Sống đến già học đến già.",
  "11|继续|jìxù|Tiếp tục|老年人也要继续学习。|Người cao tuổi cũng cần tiếp tục học tập.",
  "11|网友|wǎngyǒu|Bạn trên mạng|上网和网友们聊天儿。|Lên mạng trò chuyện với bạn bè trên mạng.",
  "11|无聊|wúliáo|Nhàm chán, buồn chán|生活一点儿都不无聊。|Cuộc sống chẳng hề nhàm chán chút nào.",
  "11|数字|shùzì|Số, kỹ thuật số|今天在数字教室上课。|Hôm nay học ở phòng học kỹ thuật số.",
  "11|点名|diǎnmíng|Điểm danh|教授在线上点名。|Giáo sư điểm danh trực tuyến.",
  "11|教授|jiàoshòu|Giáo sư|李教授今天讲得很清楚。|Giáo sư Lý hôm nay giảng rất rõ ràng.",
  "11|线上|xiànshàng|Trực tuyến (online)|在线上上课很方便。|Học trực tuyến rất tiện lợi.",
  "11|线下|xiànxià|Trực tiếp (offline)|线下点名比较花时间。|Điểm danh trực tiếp khá tốn thời gian.",
  "11|视频|shìpín|Video|在网站上找到视频记录。|Tìm thấy bản ghi video trên trang web.",
  "11|记录|jìlù|Ghi chép, bản ghi|课后还能看视频记录。|Sau buổi học vẫn xem lại được bản ghi video.",
  "11|资料|zīliào|Tài liệu|网上到处是学习资料。|Trên mạng đâu đâu cũng có tài liệu học tập.",
  "11|自学|zìxué|Tự học|自学也更方便了。|Tự học cũng tiện lợi hơn rồi.",
  "11|口语|kǒuyǔ|Khẩu ngữ, văn nói|和同学一起练口语。|Cùng bạn học luyện khẩu ngữ.",
  "11|科技|kējì|Khoa học công nghệ|科技让获取知识更简单。|Công nghệ giúp tiếp thu tri thức đơn giản hơn.",
  "11|获取|huòqǔ|Thu được, tiếp nhận|获取更多有用的知识。|Thu nhận thêm nhiều kiến thức hữu ích.",
  "11|礼貌|lǐmào|Lễ phép, lịch sự|两个孩子很有礼貌。|Hai đứa trẻ rất lễ phép.",
  "11|打招呼|dǎ zhāohu|Chào hỏi|一进门就和我们打招呼。|Vừa bước vào cửa đã chào hỏi chúng tôi.",
  "11|家长|jiāzhǎng|Phụ huynh|很多家长都关心孩子成绩。|Nhiều phụ huynh đều quan tâm điểm số của con.",
  "11|成功|chénggōng|Thành công|你一定会成功的。|Bạn nhất định sẽ thành công.",
  "11|分数|fēnshù|Điểm số|不要只关心分数。|Đừng chỉ quan tâm đến điểm số.",
  "11|目的|mùdì|Mục đích|教育的目的是养成好习惯。|Mục đích của giáo dục là hình thành thói quen tốt.",
  "11|养成|yǎngchéng|Hình thành, rèn luyện (thói quen)|养成好习惯很重要。|Hình thành thói quen tốt rất quan trọng.",
  "11|留|liú|Dành lại, để lại|每天给孩子留出时间锻炼。|Mỗi ngày dành thời gian cho con vận động.",
  "11|做法|zuòfǎ|Cách làm|我觉得他们的做法真棒。|Tôi thấy cách làm của họ thật tuyệt.",
  "11|棒|bàng|Tuyệt vời, giỏi|你的中文说得真棒！|Tiếng Trung của bạn nói giỏi thật đấy!",
  "11|一生|yìshēng|Cả đời|学习是人一生的事情。|Học tập là việc cả đời của con người.",
  "11|快速|kuàisù|Nhanh chóng|世界在快速变化。|Thế giới đang thay đổi nhanh chóng.",
  "11|优秀|yōuxiù|Xuất sắc, ưu tú|她是一名优秀的律师。|Cô ấy là một luật sư xuất sắc.",
  "11|律师|lǜshī|Luật sư|律师一直在学习新法律。|Luật sư luôn học hỏi pháp luật mới.",
  "11|仍|réng|Vẫn|坚持学习仍很重要。|Kiên trì học tập vẫn rất quan trọng.",
  "11|准时|zhǔnshí|Đúng giờ|每天准时去老年大学上课。|Mỗi ngày đến lớp đại học người cao tuổi đúng giờ.",
  "11|网页|wǎngyè|Trang web|学习怎么做网页。|Học cách làm trang web.",
  "11|弹|tán|Đánh (đàn), gảy|小雪很喜欢弹钢琴。|Tiểu Tuyết rất thích đánh đàn piano.",
  "11|钢琴|gāngqín|Đàn piano|每天练习弹钢琴。|Mỗi ngày luyện đàn piano.",
  "11|重新|chóngxīn|Lại từ đầu, lần nữa|重新当一回学生。|Làm học sinh lại một lần nữa.",
  "12|毛衣|máoyī|Áo len|老妈穿这件毛衣怎么样？|Mẹ mặc chiếc áo len này thế nào?",
  "12|样子|yàngzi|Kiểu dáng, vẻ ngoài|样子不错，就是颜色不太适合。|Kiểu dáng ổn, chỉ là màu sắc không hợp lắm.",
  "12|适合|shìhé|Phù hợp|这种颜色正适合老年人。|Màu này rất hợp với người lớn tuổi.",
  "12|售货员|shòuhuòyuán|Nhân viên bán hàng|售货员服务态度很好。|Thái độ phục vụ của nhân viên bán hàng rất tốt.",
  "12|质量|zhìliàng|Chất lượng|这件衣服质量特别好。|Chiếc áo này chất lượng cực kỳ tốt.",
  "12|强|qiáng|Mạnh, hơn|老妈高兴比什么都强。|Mẹ vui là hơn tất cả mọi thứ.",
  "12|年底|niándǐ|Cuối năm|我们店年底有打折活动。|Cửa hàng chúng tôi cuối năm có giảm giá.",
  "12|全|quán|Toàn bộ, cả|全场打七折。|Toàn bộ cửa hàng giảm 30%.",
  "12|打折|dǎzhé|Giảm giá|今天毛衣打七折呢。|Hôm nay áo len giảm 30% đấy.",
  "12|值|zhí|Đáng, xứng đáng|这么便宜，挺值的。|Rẻ thế này, khá đáng tiền đấy.",
  "12|估计|gūjì|Ước chừng, đoán|估计他们快回来了。|Chắc họ sắp về tới nơi rồi.",
  "12|期|qī|Kỳ, đợt (lượng từ)|举办一期听力保护活动。|Tổ chức một đợt hoạt động bảo vệ thính lực.",
  "12|听力|tīnglì|Thính lực, kỹ năng nghe|注意保护听力。|Chú ý bảo vệ thính lực.",
  "12|烦|fán|Bực bội, phiền muộn|最近要考试，心里有点儿烦。|Gần đây sắp thi, trong lòng hơi bực bội.",
  "12|脱|tuō|Cởi (quần áo, giày)|脱下外套挂起来。|Cởi áo khoác treo lên.",
  "12|挂|guà|Treo, móc|把衣服挂好。|Treo quần áo cho gọn.",
  "12|脾气|píqi|Tính khí, nóng giận|不要对老人发脾气。|Đừng nổi nóng với người lớn tuổi.",
  "12|伤心|shāngxīn|Đau lòng, buồn bã|他这样做老人该伤心了。|Em ấy làm vậy người lớn sẽ buồn lắm.",
  "12|批评|pīpíng|Phê bình, nhắc nhở|妈妈批评了小明。|Mẹ đã phê bình Tiểu Minh.",
  "12|道歉|dàoqiàn|Xin lỗi|放学回来向奶奶道歉。|Đi học về xin lỗi bà nội.",
  "12|老家|lǎojiā|Quê nhà|杨同乐的老家在上海。|Quê của Dương Đồng Lạc ở Thượng Hải.",
  "12|自|zì|Từ (kể từ)|自毕业后一直在北京工作。|Từ sau khi tốt nghiệp luôn làm việc ở Bắc Kinh.",
  "12|父母|fùmǔ|Bố mẹ, cha mẹ|他很关心父母。|Anh ấy rất quan tâm bố mẹ.",
  "12|父子|fùzǐ|Bố con (cha con)|父子关系特别好。|Tình cảm cha con rất tốt.",
  "12|母子|mǔzǐ|Mẹ con|母子俩经常聊天儿。|Hai mẹ con thường xuyên trò chuyện.",
  "12|无论|wúlùn|Bất kể, dù cho|无论多忙都要给父母打电话。|Dù bận đến đâu cũng gọi điện cho bố mẹ.",
  "12|条件|tiáojiàn|Điều kiện|条件允许时会回老家。|Khi điều kiện cho phép sẽ về quê.",
  "12|允许|yǔnxǔ|Cho phép|前面路口不允许右转。|Ngã tư phía trước không cho phép rẽ phải.",
  "12|另外|lìngwài|Ngoài ra, khác|平时另外找时间去看父母。|Ngày thường sắp xếp thời gian khác đi thăm bố mẹ.",
  "12|卫生|wèishēng|Vệ sinh|帮父母打扫卫生。|Giúp bố mẹ dọn dẹp vệ sinh.",
  "12|母亲|mǔqīn|Mẹ (trang trọng)|母亲身体不太好。|Sức khỏe của mẹ không được tốt lắm.",
  "12|待|dāi|Ở lại|父母待在身边很放心。|Bố mẹ ở bên cạnh rất yên tâm.",
  "12|将|jiāng|Đem, lấy (như 把)|将鸡汤热了热。|Đem canh gà hâm nóng lại.",
  "12|闻|wén|Ngửi|闻到熟悉的味道。|Ngửi thấy mùi vị quen thuộc.",
  "12|味道|wèidào|Mùi vị, hương vị|这道菜味道特别好。|Món này hương vị rất ngon.",
  "12|冷静|lěngjìng|Bình tĩnh|遇到任何事都要冷静。|Gặp bất kỳ chuyện gì cũng phải bình tĩnh.",
  "12|鼻子|bízi|Cái mũi|她鼻子还是酸了。|Cô ấy vẫn thấy cay cay sống mũi.",
  "12|父亲|fùqīn|Cha (trang trọng)|父亲选择了最快的快递。|Cha đã chọn dịch vụ giao hàng nhanh nhất.",
  "12|城|chéng|Thành phố|城里最快的快递。|Dịch vụ chuyển phát nhanh nhất thành phố.",
  "12|鲜|xiān|Tươi ngon, đậm đà|这锅鸡汤真鲜！|Nồi canh gà này ngọt thanh thật đấy!",
  "12|暖|nuǎn|Ấm áp|心里感觉很暖。|Trong lòng cảm thấy rất ấm áp.",
  "12|勇敢|yǒnggǎn|Dũng cảm|要勇敢面对困难。|Phải dũng cảm đối mặt khó khăn.",
  "12|商量|shāngliang|Thảo luận, bàn bạc|可以和父母商量。|Có thể bàn bạc với bố mẹ.",
  "13|熊|xióng|Con gấu|熊和老虎都在这儿呢！|Gấu và hổ đều ở đây này!",
  "13|老虎|lǎohǔ|Con hổ|东北虎是保护动物。|Hổ Đông Bắc là động vật được bảo vệ.",
  "13|喊|hǎn|Hét, gọi to|不要一直大喊！|Đừng hét to suốt như vậy!",
  "13|级|jí|Cấp, hạng|国家一级保护动物。|Động vật bảo vệ cấp một quốc gia.",
  "13|树林|shùlín|Rừng cây|那边树林里有很多动物。|Trong rừng cây bên kia có nhiều động vật lắm.",
  "13|景区|jǐngqū|Khu du lịch, danh thắng|这景区真大、真美！|Khu du lịch này rộng thật, đẹp thật!",
  "13|区|qū|Khu vực|进入猛兽区看老虎。|Đi vào khu thú dữ xem hổ.",
  "13|美|měi|Đẹp|景色真美啊！|Cảnh sắc đẹp quá!",
  "13|节假日|jiéjiàrì|Ngày lễ, ngày nghỉ|节假日人特别多。|Ngày lễ người cực kỳ đông.",
  "13|千万|qiānwàn|Nhất định, tuyệt đối|千万别跑丢了！|Tuyệt đối đừng chạy đi lạc nhé!",
  "13|开玩笑|kāi wánxiào|Đùa giỡn|我可不是开玩笑呢。|Mẹ không đùa đâu đấy.",
  "13|月饼|yuèbing|Bánh trung thu|大家快吃月饼吧！|Mọi người mau ăn bánh trung thu đi!",
  "13|葡萄|pútao|Quả nho|这儿还有葡萄和西瓜。|Ở đây còn có nho và dưa hấu.",
  "13|香|xiāng|Thơm|这茶闻着真香！|Trà này ngửi thơm thật đấy!",
  "13|街道|jiēdào|Đường phố|街道上有很多演出活动。|Trên đường phố có nhiều hoạt động biểu diễn.",
  "13|剧院|jùyuàn|Nhà hát|在国家大剧院看京剧。|Xem Kinh kịch ở Nhà hát Lớn Quốc gia.",
  "13|演出|yǎnchū|Biểu diễn|这场演出非常精彩。|Buổi biểu diễn này rất đặc sắc.",
  "13|赶|gǎn|Trùng hợp, bắt kịp|中秋节和生日赶在一块儿了。|Tết Trung thu và sinh nhật trùng vào một ngày.",
  "13|巧|qiǎo|Trùng hợp, khéo|没想到在这儿遇见你，真巧！|Không ngờ gặp bạn ở đây, trùng hợp thật!",
  "13|之中|zhīzhōng|Trong số, ở giữa|生活在幸福之中。|Sống trong niềm hạnh phúc.",
  "13|铁路|tiělù|Đường sắt|铁路工作人员很辛苦。|Nhân viên đường sắt rất vất vả.",
  "13|人员|rényuán|Nhân viên|安全检查人员。|Nhân viên kiểm tra an ninh.",
  "13|反向|fǎnxiàng|Ngược chiều, hướng ngược lại|来一次“反向团圆”。|Làm một chuyến 'đoàn viên ngược chiều'.",
  "13|团圆|tuányuán|Đoàn viên, sum họp|中秋节一家人团圆。|Tết Trung thu cả nhà đoàn viên.",
  "13|左右|zuǒyòu|Khoảng, tầm (sau số/giờ)|早上五点左右出发。|Khoảng 5 giờ sáng xuất phát.",
  "13|大约|dàyuē|Khoảng, đại khái (trước số/giờ)|大约七点到达城市。|Khoảng 7 giờ đến thành phố.",
  "13|烤|kǎo|Nướng|有烤肉和烤鱼。|Có thịt nướng và cá nướng.",
  "13|西红柿|xīhóngshì|Cà chua|西红柿鸡蛋汤很好喝。|Canh cà chua trứng rất ngon.",
  "13|出现|chūxiàn|Xuất hiện|妈妈终于出现在车站出口。|Mẹ cuối cùng cũng xuất hiện ở lối ra nhà ga.",
  "13|作为|zuòwéi|Là, với tư cách là|作为最重要的传统节日。|Là ngày lễ truyền thống quan trọng nhất.",
  "13|传统|chuántǒng|Truyền thống|中国有很多传统节日。|Trung Quốc có nhiều ngày lễ truyền thống.",
  "13|有着|yǒuzhe|Có, mang|有着特别的意义。|Có ý nghĩa đặc biệt.",
  "13|意义|yìyì|Ý nghĩa|很有意义的活动。|Hoạt động rất có ý nghĩa.",
  "13|到来|dàolái|Đến, tới (dịp lễ/thời điểm)|春节到来时大家回家。|Khi Tết đến mọi người đều về nhà.",
  "13|美食|měishí|Ẩm thực, món ngon|准备各种美食。|Chuẩn bị nhiều món ăn ngon.",
  "13|年夜饭|niányèfàn|Bữa cơm tất niên|除夕一家人吃年夜饭。|Đêm giao thừa cả nhà ăn cơm tất niên.",
  "13|回忆|huíyì|Hồi tưởng, nhớ lại|回忆起童年的事情。|Nhớ lại những chuyện thời thơ ấu.",
  "13|童年|tóngnián|Tuổi thơ|童年的记忆很美好。|Ký ức tuổi thơ rất đẹp.",
  "13|记忆|jìyì|Ký ức, trí nhớ|留下了美好的记忆。|Để lại những ký ức đẹp đẽ.",
  "13|已|yǐ|Đã|现在已人到中年。|Bây giờ đã bước sang tuổi trung niên.",
  "13|中年|zhōngnián|Trung niên|人到中年更想家。|Bước vào tuổi trung niên càng nhớ nhà.",
  "13|仍然|réngrán|Vẫn, vẫn cứ|春节仍然是我最喜欢的节日。|Tết vẫn là ngày lễ tôi thích nhất.",
  "13|兄弟|xiōngdì|Anh em|兄弟姐妹都回来了。|Anh chị em đều về cả rồi.",
  "14|茶叶|cháyè|Lá trà, chè|茶叶主要分为红茶、绿茶。|Trà chủ yếu chia thành hồng trà, lục trà.",
  "14|究竟|jiūjìng|Rốt cuộc, chung quy|究竟买哪种好呢？|Rốt cuộc mua loại nào thì tốt nhỉ?",
  "14|分为|fēnwéi|Chia thành|茶叶分为红茶和绿茶。|Trà chia thành hồng trà và lục trà.",
  "14|抱歉|bàoqiàn|Xin lỗi, lấy làm tiếc|抱歉，暂时没有货。|Xin lỗi, tạm thời hết hàng.",
  "14|暂时|zànshí|Tạm thời|暂时没有绿茶。|Tạm thời chưa có trà xanh.",
  "14|满|mǎn|Đủ, đầy|满二两送半两。|Mua đủ 2 lạng tặng nửa lạng.",
  "14|两|liǎng|Lạng (50 gam)|买六两这种绿茶。|Mua sáu lạng trà xanh loại này.",
  "14|超过|chāoguò|Vượt quá|超过半斤再送小礼物。|Vượt quá nửa cân tặng thêm quà nhỏ.",
  "14|盒子|hézi|Cái hộp|买个盒子装进去。|Mua một cái hộp đựng vào.",
  "14|装|zhuāng|Đựng, đóng gói; lắp đặt|请帮我分着装。|Vui lòng giúp tôi gói riêng ra.",
  "14|各位|gèwèi|Các vị, quý vị|各位顾客下午好！|Chào buổi chiều quý khách hàng!",
  "14|顾客|gùkè|Khách hàng|欢迎各位顾客光临。|Chào mừng quý khách đến mua sắm.",
  "14|本|běn|Này (trang trọng)|本商场正在举办促销。|Trung tâm này đang tổ chức khuyến mãi.",
  "14|假日|jiàrì|Ngày nghỉ lễ|假日低价促销活动。|Chương trình khuyến mãi giá rẻ ngày lễ.",
  "14|低价|dījià|Giá thấp, giá rẻ|低价促销运动鞋。|Khuyến mãi giá thấp giày thể thao.",
  "14|促销|cùxiāo|Khuyến mãi|正在举办促销活动。|Đang tổ chức chương trình khuyến mãi.",
  "14|广播|guǎngbō|Phát thanh, loa thông báo|广播里说全场五折。|Trên loa thông báo toàn bộ giảm 50%.",
  "14|减|jiǎn|Giảm|一双减300块。|Một đôi giảm 300 tệ.",
  "14|广告|guǎnggào|Quảng cáo|不能只听广告说什么。|Không thể chỉ nghe quảng cáo nói gì.",
  "14|首先|shǒuxiān|Đầu tiên, trước hết|首先看样子喜不喜欢。|Trước hết xem có thích kiểu dáng không.",
  "14|牌子|páizi|Thương hiệu, nhãn hiệu|这个牌子质量很好。|Thương hiệu này chất lượng rất tốt.",
  "14|降价|jiàngjià|Hạ giá, giảm giá|今天又降价了。|Hôm nay lại giảm giá nữa rồi.",
  "14|样式|yàngshì|Kiểu dáng|这个鞋样式很新。|Đôi giày này kiểu dáng rất mới.",
  "14|价钱|jiàqián|Giá tiền|价钱也不高。|Giá tiền cũng không cao.",
  "14|商业|shāngyè|Thương mại, kinh doanh|在商业区开了家小店。|Mở một cửa hàng nhỏ ở khu thương mại.",
  "14|商品|shāngpǐn|Hàng hóa, sản phẩm|店里商品种类不少。|Các loại hàng hóa trong quán không ít.",
  "14|种类|zhǒnglèi|Chủng loại|商品种类很多。|Chủng loại hàng hóa rất nhiều.",
  "14|盲盒|mánghé|Hộp mù (blind box)|最近很流行盲盒。|Gần đây rất thịnh hành hộp mù.",
  "14|缺|quē|Thiếu, hết|这个商品卖到缺货了。|Món này bán đến hết hàng rồi.",
  "14|许多|xǔduō|Rất nhiều|有许多年轻人喜欢。|Có rất nhiều bạn trẻ thích.",
  "14|表示|biǎoshì|Bày tỏ, cho biết|年轻人表示很开心。|Giới trẻ bày tỏ rất vui.",
  "14|加上|jiāshàng|Thêm vào đó, cộng thêm|加上店员态度友好。|Cộng thêm thái độ nhân viên thân thiện.",
  "14|态度|tàidù|Thái độ|服务态度非常好。|Thái độ phục vụ rất tốt.",
  "14|友好|yǒuhǎo|Thân thiện|店员态度友好。|Nhân viên bán hàng thân thiện.",
  "14|使得|shǐde|Khiến cho|使得生意越来越好。|Khiến việc kinh doanh ngày càng tốt.",
  "14|者|zhě|Người (hậu tố)|冷静购物者。|Người mua sắm lý trí.",
  "14|仔细|zǐxì|Cẩn thận, kỹ lưỡng|仔细比较后才买。|So sánh kỹ lưỡng rồi mới mua.",
  "14|对于|duìyú|Đối với|对于想买的东西。|Đối với món đồ muốn mua.",
  "14|不光|bùguāng|Không chỉ, không những|不光看质量，还看价格。|Không chỉ nhìn chất lượng mà còn xem giá.",
  "14|外套|wàitào|Áo khoác|买了一件外套。|Mua một chiếc áo khoác.",
  "14|袜子|wàzi|Đôi tất, vớ|甚至是一双袜子。|Thậm chí là một đôi tất.",
  "15|期中|qīzhōng|Giữa kỳ|期中考试后没见过你。|Sau kỳ thi giữa kỳ chưa gặp cậu.",
  "15|医药|yīyào|Y dược|去一家医药公司应聘。|Đến một công ty y dược ứng tuyển.",
  "15|应聘|yìngpìn|Ứng tuyển|我去公司应聘了。|Tôi đã đi ứng tuyển ở công ty rồi.",
  "15|招聘|zhāopìn|Tuyển dụng|正在招聘实习生。|Đang tuyển thực tập sinh.",
  "15|实习|shíxí|Thực tập|重视有没有实习经历。|Coi trọng việc có kinh nghiệm thực tập không.",
  "15|考虑|kǎolǜ|Cân nhắc, suy nghĩ|你这么早就考虑实习了？|Cậu tính chuyện thực tập sớm thế à?",
  "15|单位|dānwèi|Cơ quan, đơn vị|现在很多单位都很重视。|Hiện nhiều đơn vị rất coi trọng.",
  "15|毕业生|bìyèshēng|Sinh viên tốt nghiệp|招聘毕业生。|Tuyển dụng sinh viên tốt nghiệp.",
  "15|经历|jīnglì|Kinh nghiệm, trải nghiệm|积累一些工作经历。|Tích lũy một ít kinh nghiệm làm việc.",
  "15|消息|xiāoxi|Tin tức, thông tin|我还在等消息。|Tôi vẫn đang chờ tin tức.",
  "15|报名|bàomíng|Đăng ký|我先在网上报名。|Tôi đăng ký trên mạng trước.",
  "15|填写|tiánxiě|Điền vào|填写个人信息。|Điền thông tin cá nhân.",
  "15|笔试|bǐshì|Thi viết|通知我去参加笔试。|Thông báo tôi đi thi viết.",
  "15|面试|miànshì|Phỏng vấn|他们让我去面试了。|Họ gọi tôi đi phỏng vấn rồi.",
  "15|答|dá|Trả lời|笔试答得不错。|Bài thi viết làm khá ổn.",
  "15|由|yóu|Do, bởi|由部门负责人来面试。|Do trưởng bộ phận trực tiếp phỏng vấn.",
  "15|部门|bùmén|Bộ phận, phòng ban|你是哪个部门的？|Bạn ở bộ phận nào?",
  "15|负责人|fùzérén|Người phụ trách|部门负责人很热情。|Người phụ trách bộ phận rất nhiệt tình.",
  "15|不论|búlùn|Bất luận, dù cho|不论结果怎么样。|Bất luận kết quả thế nào.",
  "15|肯定|kěndìng|Chắc chắn, khẳng định|对我肯定有帮助。|Chắc chắn có ích cho tôi.",
  "15|短信|duǎnxìn|Tin nhắn (SMS)|收到一条短信。|Nhận được một tin nhắn.",
  "15|激动|jīdòng|Xúc động, hào hứng|李文激动得跳了起来。|Lý Văn hào hứng nhảy cẫng lên.",
  "15|扔|rēng|Ném, vứt|把手机扔到床上。|Ném điện thoại lên giường.",
  "15|理发|lǐfà|Cắt tóc|去理发店理了理头发。|Ra tiệm cắt tóc tỉa lại tóc.",
  "15|镜子|jìngzi|Cái gương|在镜子前练自我介绍。|Tập giới thiệu bản thân trước gương.",
  "15|自我|zìwǒ|Bản thân, tự mình|练习自我介绍。|Luyện tập tự giới thiệu bản thân.",
  "15|能够|nénggòu|Có thể|希望能够运用知识。|Hy vọng có thể vận dụng kiến thức.",
  "15|运用|yùnyòng|Vận dụng|运用专业知识完成任务。|Vận dụng kiến thức chuyên môn hoàn thành nhiệm vụ.",
  "15|工厂|gōngchǎng|Nhà máy|实习的地方有公司、工厂。|Nơi thực tập có công ty, nhà máy.",
  "15|规定|guīdìng|Quy định|熟悉单位的管理规定。|Làm quen với quy định quản lý của đơn vị.",
  "15|课堂|kètáng|Lớp học|课堂上学到的知识。|Kiến thức học được trên lớp.",
  "15|完全|wánquán|Hoàn toàn|并不完全一样。|Không hoàn toàn giống nhau.",
  "15|例如|lìrú|Ví dụ như|例如有些细节要注意。|Ví dụ như có vài chi tiết cần chú ý.",
  "15|不如|bùrú|Không bằng|在课本上学不如自己做。|Học trong sách không bằng tự mình làm.",
  "15|细节|xìjié|Chi tiết|有很多细节需要注意。|Có rất nhiều chi tiết cần lưu ý.",
  "15|答案|dá'àn|Đáp án, câu trả lời|书上找不到答案。|Trong sách không tìm thấy câu trả lời.",
  "15|职业|zhíyè|Nghề nghiệp|更清楚自己的职业方向。|Rõ ràng hơn về định hướng nghề nghiệp.",
  "16|本来|běnlái|Vốn dĩ, ban đầu|本来都计划好了。|Ban đầu đều lên kế hoạch xong cả rồi.",
  "16|只好|zhǐhǎo|Đành phải|只好在家复习了。|Đành phải ở nhà ôn tập thôi.",
  "16|赶上|gǎnshàng|Bắt kịp, theo kịp|计划赶不上变化。|Kế hoạch không theo kịp biến hóa.",
  "16|旅行|lǚxíng|Du lịch, du hành|旅行计划只能推迟。|Kế hoạch du lịch đành hoãn lại.",
  "16|推迟|tuīchí|Hoãn lại, dời lại|会议时间推迟到下周。|Thời gian họp dời sang tuần sau.",
  "16|取消|qǔxiāo|Hủy bỏ|我已经把机票取消了。|Tôi đã hủy vé máy bay rồi.",
  "16|可惜|kěxī|Đáng tiếc|虽然有点儿可惜。|Tuy hơi đáng tiếc một chút.",
  "16|确实|quèshí|Quả thực, đúng là|学习确实要放在第一位。|Học tập quả thực phải đặt lên hàng đầu.",
  "16|等到|děngdào|Đợi đến khi|等到考试结束后再去。|Đợi đến khi thi xong rồi đi.",
  "16|早晨|zǎochen|Buổi sáng sớm|明天早晨的会议。|Cuộc họp sáng sớm mai.",
  "16|忽然|hūrán|Đột nhiên, bỗng nhiên|没想到忽然要改时间。|Không ngờ đột nhiên phải đổi giờ.",
  "16|增加|zēngjiā|Tăng thêm|试着增加一些例子。|Thử thêm vào một vài ví dụ.",
  "16|调整|tiáozhěng|Điều chỉnh|会议材料还需要调整吗？|Tài liệu họp có cần điều chỉnh thêm không?",
  "16|错误|cuòwù|Lỗi sai, sai lầm|检查细节上的错误。|Kiểm tra lỗi sai về chi tiết.",
  "16|并且|bìngqiě|Hơn nữa, và|按时完成任务，并且做得很好。|Hoàn thành nhiệm vụ đúng hạn và làm rất tốt.",
  "16|例子|lìzi|Ví dụ|讲课时常用一些例子。|Khi giảng bài thường dùng vài ví dụ.",
  "16|关键|guānjiàn|Then chốt, mấu chốt|关键是我们怎么适应。|Mấu chốt là chúng ta thích nghi ra sao.",
  "16|详细|xiángxì|Chi tiết, tỉ mỉ|按照详细的时间表。|Theo thời gian biểu chi tiết.",
  "16|时间表|shíjiānbiǎo|Thời gian biểu, lịch trình|做好每天的时间表。|Làm tốt thời gian biểu mỗi ngày.",
  "16|把握|bǎwò|Nắm chắc, chắc chắn|这样做更有把握。|Làm như vậy càng chắc chắn hơn.",
  "16|相反|xiāngfǎn|Ngược lại|没想到结果正好相反。|Không ngờ kết quả lại hoàn toàn ngược lại.",
  "16|部分|bùfen|Một phần, bộ phận|有一部分人不爱做计划。|Có một bộ phận người không thích lập kế hoạch.",
  "16|轻松|qīngsōng|Nhẹ nhàng, thoải mái|感觉这样比较轻松。|Cảm thấy như vậy khá nhẹ nhàng.",
  "16|标准|biāozhǔn|Tiêu chuẩn|没有标准答案。|Không có đáp án tiêu chuẩn.",
  "16|严格|yángé|Nghiêm khắc, nghiêm ngặt|严格按照计划做事。|Làm việc nghiêm ngặt theo kế hoạch.",
  "16|取得|qǔdé|Đạt được, giành được|取得不错的效果。|Đạt được hiệu quả khá tốt.",
  "16|说不定|shuōbudìng|Không chừng, biết đâu|说不定也会带来新发现。|Biết đâu lại mang đến phát hiện mới.",
  "16|灵活|línghuó|Linh hoạt|根据情况灵活调整。|Linh hoạt điều chỉnh theo tình hình.",
  "16|一切|yíqiè|Tất cả, mọi thứ|你准备好了一切。|Bạn đã chuẩn bị xong mọi thứ.",
  "16|却|què|Nhưng lại, thế mà|却突然出现了新情况。|Thế mà đột nhiên xuất hiện tình huống mới.",
  "16|不得不|bùdébù|Không thể không, đành phải|不得不改变计划。|Không thể không thay đổi kế hoạch.",
  "16|约|yuē|Hẹn, đặt hẹn|约好见朋友。|Đã hẹn gặp bạn bè.",
  "16|不便|búbiàn|Bất tiện|给我们带来不便。|Mang lại sự bất tiện cho chúng tôi.",
  "16|失望|shīwàng|Thất vọng|甚至让人感到失望。|Thậm chí khiến người ta thấy thất vọng.",
  "16|也许|yěxǔ|Có lẽ|也许会带来新的可能。|Có lẽ sẽ mang đến khả năng mới.",
  "16|逛|guàng|Dạo chơi|在家门口的小公园逛了逛。|Dạo một vòng công viên nhỏ trước cửa nhà.",
  "16|有趣|yǒuqù|Thú vị|发现那里也很有趣。|Phát hiện nơi đó cũng rất thú vị.",
  "16|观看|guānkàn|Xem (phim, biểu diễn)|在家观看了一部电影。|Ở nhà xem một bộ phim.",
  "16|部|bù|Bộ (lượng từ cho phim, sách)|观看了一部电影。|Xem một bộ phim.",
  "16|无法|wúfǎ|Không cách nào, không thể|很多变化无法提前知道。|Nhiều thay đổi không thể biết trước.",
  "16|接受|jiēshòu|Chấp nhận, tiếp nhận|学会接受变化。|Học cách chấp nhận sự thay đổi.",
  "17|路过|lùguò|Đi ngang qua|今天正好路过你家那边。|Hôm nay vừa hay đi ngang qua khu nhà cậu.",
  "17|趟|tàng|Chuyến, lượt (lượng từ)|去一趟健身房。|Đi phòng tập gym một chuyến.",
  "17|健身房|jiànshēnfáng|Phòng tập gym|单位旁边新开了一家健身房。|Cạnh cơ quan mới mở một phòng tập gym.",
  "17|健身|jiànshēn|Tập thể hình, rèn luyện|你什么时候开始健身的？|Cậu bắt đầu tập gym từ khi nào thế?",
  "17|体重|tǐzhòng|Cân nặng|最近体重增加了不少。|Gần đây cân nặng tăng lên không ít.",
  "17|会员|huìyuán|Hội viên, thành viên|办了一张会员卡。|Đăng ký một thẻ hội viên.",
  "17|饼干|bǐnggān|Bánh quy|我带了饼干和酸奶。|Tôi mang theo bánh quy và sữa chua.",
  "17|酸奶|suānnǎi|Sữa chua|早上一般喝杯酸奶。|Buổi sáng thường uống một cốc sữa chua.",
  "17|果汁|guǒzhī|Nước ép trái cây|喝杯果汁放松一下。|Uống cốc nước trái cây thư giãn chút.",
  "17|教练|jiàoliàn|Huấn luyện viên|教练非常专业。|Huấn luyện viên rất chuyên nghiệp.",
  "17|动作|dòngzuò|Động tác|动作讲得很清楚。|Hướng dẫn động tác rất rõ ràng.",
  "17|科学|kēxué|Khoa học|锻炼要科学。|Tập luyện phải khoa học.",
  "17|受伤|shòushāng|Bị thương|否则容易受伤。|Nếu không rất dễ bị thương.",
  "17|操场|cāochǎng|Sân vận động, sân tập|有人爱在操场跑步。|Có người thích chạy bộ ở sân tập.",
  "17|其中|qízhōng|Trong đó|杨同乐就是其中之一。|Dương Đồng Lạc chính là một trong số đó.",
  "17|之|zhī|Của (văn viết)|其中之一。|Một trong số đó.",
  "17|火|huǒ|Hot, thịnh hành; lửa|健身房火起来了。|Phòng tập gym trở nên hot rồi.",
  "17|好处|hǎochù|Lợi ích, điều tốt|运动有很多好处。|Vận động có rất nhiều lợi ích.",
  "17|设备|shèbèi|Thiết bị|环境好、设备全。|Môi trường tốt, thiết bị đầy đủ.",
  "17|全身|quánshēn|Toàn thân|可以锻炼全身。|Có thể tập luyện toàn thân.",
  "17|准确|zhǔnquè|Chính xác|把动作做准确。|Làm động tác cho chính xác.",
  "17|仅仅|jǐnjǐn|Chỉ, vẻn vẹn|仅仅经过一个月。|Chỉ mới qua một tháng.",
  "17|表扬|biǎoyáng|Khen ngợi, biểu dương|教练表扬他进步很大。|Huấn luyện viên khen anh ấy tiến bộ lớn.",
  "17|进步|jìnbù|Tiến bộ|取得了很大的进步。|Đạt được tiến bộ rất lớn.",
  "17|鼓励|gǔlì|Khích lệ, cổ vũ|并鼓励他坚持下去。|Và động viên anh ấy kiên trì.",
  "17|帅|shuài|Đẹp trai|人看起来也会更帅。|Trông người cũng sẽ đẹp trai hơn.",
  "17|乒乓球|pīngpāngqiú|Bóng bàn|中国乒乓球队很有名。|Đội bóng bàn Trung Quốc rất nổi tiếng.",
  "17|队|duì|Đội|进入了学校的乒乓球队。|Đã vào đội bóng bàn của trường.",
  "17|项|xiàng|Hạng mục, môn (lượng từ)|在各项比赛中赢得第一。|Giành giải nhất ở nhiều hạng mục thi đấu.",
  "17|赢得|yíngdé|Giành được, thắng được|赢得比赛第一名。|Giành được giải nhất cuộc thi.",
  "17|叫作|jiàozuò|Được gọi là|被叫作“梦之队”。|Được gọi là 'Đội quân trong mơ'.",
  "17|梦|mèng|Giấc mơ|梦之队。|Đội quân trong mơ.",
  "17|不断|búduàn|Không ngừng|不断提高自己的水平。|Không ngừng nâng cao trình độ bản thân.",
  "17|队员|duìyuán|Thành viên đội, cầu thủ|队员们每天严格训练。|Các thành viên đội tập luyện nghiêm ngặt mỗi ngày.",
  "17|训练|xùnliàn|Huấn luyện, tập luyện|每天都要进行训练。|Mỗi ngày đều phải tập luyện.",
  "17|球队|qiúduì|Đội bóng|为球队赢下比赛。|Giành chiến thắng cho đội bóng.",
  "17|球迷|qiúmí|Người hâm mộ thể thao|获得更多球迷的喜爱。|Nhận được sự yêu mến của nhiều fan hơn.",
  "17|梦想|mèngxiǎng|Ước mơ|许多运动员都有一个梦想。|Nhiều vận động viên đều có một ước mơ.",
  "17|大赛|dàsài|Giải đấu lớn|参加世界大赛。|Tham gia giải đấu lớn thế giới.",
  "17|赢|yíng|Thắng|我们球队最后赢了。|Đội bóng chúng tôi cuối cùng đã thắng.",
  "17|连|lián|Ngay cả|连老人都坚持打球。|Ngay cả người già cũng kiên trì chơi bóng.",
  "18|猜|cāi|Đoán|你们猜我是怎么过来的？|Các cậu đoán xem mình tới bằng gì nào?",
  "18|共享单车|gòngxiǎng dānchē|Xe đạp công cộng (dùng chung)|很多人骑共享单车。|Nhiều người đi xe đạp công cộng.",
  "18|出口|chūkǒu|Lối ra|快到那边那个出口了。|Sắp tới lối ra phía bên kia rồi.",
  "18|推|tuī|Đẩy, dắt (xe)|又推了一小段。|Lại dắt bộ một đoạn ngắn.",
  "18|对|duì|Hướng về, chĩa về|对着二维码扫一下。|Hướng về phía mã QR quét một cái.",
  "18|二维码|èrwéimǎ|Mã QR|扫描单车上的二维码。|Quét mã QR trên xe đạp.",
  "18|注册|zhùcè|Đăng ký (tài khoản)|在App上完成注册。|Hoàn thành đăng ký trên ứng dụng.",
  "18|费用|fèiyong|Chi phí|费用标准App上都有。|Tiêu chuẩn phí trên App đều có cả.",
  "18|说明|shuōmíng|Hướng dẫn, giải thích|App上都有使用说明。|Trên App đều có hướng dẫn sử dụng.",
  "18|办事|bànshì|Làm việc, giải quyết công việc|哪天我出去办事时骑。|Hôm nào ra ngoài giải quyết việc mình sẽ đi.",
  "18|差点儿|chàdiǎnr|Suýt nữa, mém chút nữa|差点儿忘了给你看视频。|Suýt nữa quên cho các cậu xem video.",
  "18|拍|pāi|Quay (video), chụp (ảnh)|老师叫小组拍短视频。|Cô giáo bảo nhóm quay video ngắn.",
  "18|各个|gègè|Mỗi, từng|各个小组都拍了视频。|Từng nhóm đều quay video.",
  "18|小组|xiǎozǔ|Nhóm nhỏ|我们小组讨论后决定。|Nhóm chúng mình thảo luận xong rồi quyết định.",
  "18|讨论|tǎolùn|Thảo luận|大家一起讨论一下。|Mọi người cùng thảo luận chút nhé.",
  "18|演|yǎn|Diễn, đóng vai|由AI小语演厨师。|Do AI Tiểu Ngữ đóng vai đầu bếp.",
  "18|厨师|chúshī|Đầu bếp|做出中国各地小吃。|Làm ra các món ăn vặt khắp nơi ở Trung Quốc.",
  "18|各地|gèdì|Khắp nơi, các nơi|中国各地的著名小吃。|Món ăn vặt nổi tiếng khắp Trung Quốc.",
  "18|著名|zhùmíng|Nổi tiếng|北京有很多著名景点。|Bắc Kinh có nhiều danh thắng nổi tiếng.",
  "18|小吃|xiǎochī|Món ăn vặt, đặc sản địa phương|她很爱吃中国小吃。|Cô ấy rất thích ăn đồ ăn vặt Trung Quốc.",
  "18|互联网|hùliánwǎng|Internet|把视频放到了互联网上。|Đăng video lên mạng internet.",
  "18|点赞|diǎnzàn|Thả tim, ấn thích (like)|很多人都来点赞。|Rất nhiều người vào bấm thích.",
  "18|AI眼镜|AI yǎnjìng|Kính AI|从共享单车聊到AI眼镜。|Nói chuyện từ xe đạp công cộng đến kính AI.",
  "18|3D打印机|3D dǎyìnjī|Máy in 3D|还聊到了3D打印机。|Còn nói tới máy in 3D nữa.",
  "18|上门|shàngmén|Đến tận nhà|提供上门做饭服务。|Cung cấp dịch vụ nấu ăn tận nhà.",
  "18|到底|dàodǐ|Rốt cuộc|科技到底产生了什么影响？|Công nghệ rốt cuộc tạo ra ảnh hưởng gì?",
  "18|仅|jǐn|Chỉ, vẻn vẹn|仅用几天就拍完了。|Chỉ mất mấy ngày là quay xong.",
  "18|多样|duōyàng|Đa dạng|小吃丰富多样。|Đồ ăn vặt phong phú đa dạng.",
  "18|推出|tuīchū|Ra mắt, tung ra|短视频推出后很受欢迎。|Video ngắn tung ra rất được yêu thích.",
  "18|预约|yùyuē|Đặt trước, đặt hẹn|通过网上预约服务。|Đặt dịch vụ qua mạng.",
  "18|取|qǔ|Lấy (đồ, hàng)|我去取个快递。|Tôi đi lấy một kiện hàng.",
  "18|原因|yuányīn|Nguyên nhân, lý do|由于工作等原因经常出差。|Vì lý do công việc nên hay đi công tác.",
  "18|然而|rán'ér|Tuy nhiên|然而又很担心猫的安全。|Tuy nhiên lại rất lo lắng cho sự an toàn của mèo.",
  "18|不必|búbì|Không cần phải|不必再找亲戚帮忙。|Không cần phải nhờ họ hàng giúp nữa.",
  "18|亲戚|qīnqi|Họ hàng, người thân|不必麻烦亲戚朋友。|Không cần làm phiền họ hàng bạn bè.",
  "18|按|àn|Theo, ấn/bấm|按她提出的要求服务。|Phục vụ theo yêu cầu cô ấy đưa ra.",
  "18|提出|tíchū|Đưa ra, đề xuất|提出了很好的建议。|Đưa ra lời khuyên rất hay.",
  "18|大大|dàdà|Rất nhiều, đáng kể|大大减轻了她的压力。|Giảm bớt đáng kể áp lực của cô ấy.",
  "18|现有|xiànyǒu|Hiện có|现有服务人员还不够专业。|Nhân viên hiện có chưa đủ chuyên nghiệp.",
  "19|话剧|huàjù|Kịch nói|你们的话剧排好了吗？|Vở kịch nói của các con tập xong chưa?",
  "19|排|pái|Tập dượt, diễn tập|排一个五分钟的小节目。|Tập một tiết mục nhỏ khoảng năm phút.",
  "19|艺术|yìshù|Nghệ thuật|学校举办艺术节。|Trường tổ chức lễ hội nghệ thuật.",
  "19|内心|nèixīn|Nội tâm, trong lòng|我内心还是有些紧张。|Trong lòng con vẫn hơi căng thẳng.",
  "19|自信|zìxìn|Tự tin|放松些，再自信些！|Thả lỏng chút, tự tin lên nào!",
  "19|少年|shàonián|Thiếu niên|演一个少年歌手。|Đóng vai một ca sĩ thiếu niên.",
  "19|歌手|gēshǒu|Ca sĩ|他是一位年轻歌手。|Cậu ấy là một ca sĩ trẻ.",
  "19|歌声|gēshēng|Tiếng hát|他的歌声美极了！|Tiếng hát của bạn ấy hay cực kỳ!",
  "19|度假|dùjià|Đi nghỉ dưỡng|在加拿大度假时看过京剧。|Lúc đi nghỉ dưỡng ở Canada từng xem Kinh kịch.",
  "19|演员|yǎnyuán|Diễn viên|演员们都非常棒。|Các diễn viên đều rất tuyệt vời.",
  "19|演唱|yǎnchàng|Trình diễn, hát|他们演唱得好听极了。|Họ hát hay tuyệt vời.",
  "19|留下|liúxia|Để lại|给我留下的印象特别深。|Để lại cho tôi ấn tượng vô cùng sâu sắc.",
  "19|青年|qīngnián|Thanh niên, người trẻ|青年演员们演的京剧。|Kinh kịch do các diễn viên trẻ diễn.",
  "19|观众|guānzhòng|Khán giả|观众们不断鼓掌。|Khán giả không ngừng vỗ tay.",
  "19|功课|gōngkè|Bài vở, sự chuẩn bị trước|咱们先做做功课。|Chúng mình tìm hiểu chuẩn bị trước đi.",
  "19|转发|zhuǎnfā|Chuyển tiếp, chia sẻ|查完资料后转发给你们。|Tra tài liệu xong chuyển tiếp cho các cậu.",
  "19|入口|rùkǒu|Lối vào|在大剧院入口见。|Gặp ở lối vào Nhà hát Lớn.",
  "19|入|rù|Vào|入座后开始看演出。|Vào chỗ ngồi rồi bắt đầu xem biểu diễn.",
  "19|指|zhǐ|Chỉ (tay)|李文指着节目表说。|Lý Văn chỉ vào lịch diễn nói.",
  "19|功夫|gōngfu|Công phu, tay nghề|这些演员功夫很深。|Những diễn viên này tay nghề rất cao.",
  "19|获奖|huòjiǎng|Đạt giải, đoạt giải|在比赛中获过很多奖。|Đã đoạt rất nhiều giải trong cuộc thi.",
  "19|奖|jiǎng|Giải thưởng|获得国际大奖。|Giành giải thưởng lớn quốc tế.",
  "19|期待|qīdài|Mong đợi, kỳ vọng|我特别期待这场演出。|Tôi rất mong chờ buổi biểu diễn này.",
  "19|鼓掌|gǔzhǎng|Vỗ tay|观众们不断鼓掌。|Khán giả vỗ tay không ngớt.",
  "19|邀请|yāoqǐng|Mời|演员邀请观众一起庆祝。|Diễn viên mời khán giả cùng ăn mừng.",
  "19|庆祝|qìngzhù|Chúc mừng, ăn mừng|一起庆祝演出成功。|Cùng ăn mừng buổi diễn thành công.",
  "19|点头|diǎntóu|Gật đầu|李文点头说以后还来看。|Lý Văn gật đầu nói sau này lại đi xem.",
  "19|作品|zuòpǐn|Tác phẩm|完成了一部著名作品。|Hoàn thành một tác phẩm nổi tiếng.",
  "19|作者|zuòzhě|Tác giả|作者向世界介绍了中国。|Tác giả giới thiệu Trung Quốc với thế giới.",
  "19|世纪|shìjì|Thế kỷ|13世纪时的中国。|Trung Quốc vào thế kỷ 13.",
  "19|读者|dúzhě|Độc giả|作为读者我很喜欢。|Là một độc giả tôi rất thích.",
  "19|作家|zuòjiā|Nhà văn|我也很想成为作家。|Tôi cũng rất muốn trở thành nhà văn.",
  "19|版|bǎn|Phiên bản, bản in|中文版的游记。|Du ký phiên bản tiếng Trung.",
  "19|文章|wénzhāng|Bài văn, bài viết|把写的文章整理出来。|Sắp xếp lại những bài viết đã viết.",
  "19|全部|quánbù|Toàn bộ|把文章全部整理出来。|Sắp xếp lại toàn bộ bài viết.",
  "19|整理|zhěnglǐ|Sắp xếp, chỉnh lý|整理好日记和图片。|Sắp xếp lại nhật ký và hình ảnh.",
  "19|文字|wénzì|Văn tự, chữ viết|文字加图片的作品。|Tác phẩm kết hợp chữ viết và hình ảnh.",
  "19|图片|túpiàn|Hình ảnh|拍了很多好看的图片。|Chụp rất nhiều hình ảnh đẹp.",
  "19|报考|bàokǎo|Đăng ký thi|报考中国语言文学专业。|Đăng ký thi ngành ngôn ngữ văn học Trung Quốc.",
  "19|文学|wénxué|Văn học|我喜欢中国文学。|Tôi thích văn học Trung Quốc.",
  "20|堵车|dǔchē|Tắc đường, kẹt xe|刚刚路上堵车，差点儿晚了。|Vừa nãy trên đường kẹt xe, suýt nữa trễ.",
  "20|乘|chéng|Đi, ngồi (xe/tàu)|晚了就改乘下一趟。|Trễ thì đổi sang đi chuyến tiếp theo.",
  "20|难道|nándào|Lẽ nào, chẳng lẽ|难道你买的是无座票吗？|Lẽ nào cậu mua vé không chỗ ngồi à?",
  "20|无|wú|Không có|无座票。|Vé không ghế ngồi.",
  "20|动车|dòngchē|Tàu cao tốc (tàu động xe)|坐动车去杭州。|Đi tàu cao tốc đến Hàng Châu.",
  "20|车速|chēsù|Tốc độ xe/tàu|动车车速也挺快啊！|Tốc độ tàu cao tốc nhanh thật đấy!",
  "20|列|liè|Đoàn, chuyến (lượng từ tàu hỏa)|这列车晚上七点到。|Đoàn tàu này 7 giờ tối tới.",
  "20|晚餐|wǎncān|Bữa tối|在车上吃晚餐。|Ăn tối ở trên tàu.",
  "20|夜|yè|Đêm, ban đêm|夜里的西湖更美。|Hồ Tây về đêm càng đẹp hơn.",
  "20|大巴|dàbā|Xe khách, xe buýt đường dài|坐大巴去苏州。|Đi xe khách đến Tô Châu.",
  "20|安检|ānjiǎn|Kiểm tra an ninh|安检完就等着登机了。|Qua cửa an ninh xong chờ lên máy bay thôi.",
  "20|登机|dēngjī|Lên máy bay|请拿好登机牌排队。|Vui lòng cầm thẻ lên máy bay xếp hàng.",
  "20|小说|xiǎoshuō|Tiểu thuyết|我在读老舍的小说。|Tôi đang đọc tiểu thuyết của Lão Xá.",
  "20|航班|hángbān|Chuyến bay|航班的值机员在叫大家。|Nhân viên chuyến bay đang gọi mọi người.",
  "20|值机|zhíjī|Làm thủ tục bay (check-in)|排队办理值机手续。|Xếp hàng làm thủ tục check-in.",
  "20|旅客|lǚkè|Hành khách (du lịch)|去西安的旅客开始登机。|Hành khách đi Tây An bắt đầu lên máy bay.",
  "20|牌|pái|Thẻ, bảng|拿好登机牌。|Cầm kỹ thẻ lên máy bay.",
  "20|靠|kào|Cạnh, sát, dựa vào|我的座位靠窗户。|Chỗ ngồi của tôi cạnh cửa sổ.",
  "20|窗户|chuānghu|Cửa sổ|靠窗户的位置看风景好。|Ngồi cạnh cửa sổ ngắm cảnh đẹp.",
  "20|转机|zhuǎnjī|Quá cảnh, nối chuyến bay|在西安转机去西双版纳。|Quá cảnh ở Tây An rồi đi Tây Song Bản Nạp.",
  "20|从中|cóngzhōng|Từ đó, trong đó|从中了解中国。|Từ đó tìm hiểu về Trung Quốc.",
  "20|总结|zǒngjié|Tổng kết|总结出几点旅行经验。|Tổng kết ra vài kinh nghiệm du lịch.",
  "20|道路|dàolù|Đường sá|了解目的地道路交通。|Tìm hiểu đường sá giao thông điểm đến.",
  "20|特点|tèdiǎn|Đặc điểm|介绍当地的特点。|Giới thiệu đặc điểm địa phương.",
  "20|所有|suǒyǒu|Tất cả, mọi|保证所有人对计划没意见。|Đảm bảo mọi người không ý kiến về kế hoạch.",
  "20|意见|yìjiàn|Ý kiến|你有什么意见吗？|Bạn có ý kiến gì không?",
  "20|细|xì|Kỹ lưỡng, tỉ mỉ; mảnh|准备越细，烦恼越少。|Chuẩn bị càng kỹ, phiền muộn càng ít.",
  "20|烦恼|fánnǎo|Phiền não, lo lắng|减少旅途中的烦恼。|Giảm bớt phiền não trong chuyến đi.",
  "20|百分之|bǎi fēn zhī|Phần trăm (%)|便宜了百分之四十多。|Rẻ hơn hơn bốn mươi phần trăm.",
  "20|节省|jiéshěng|Tiết kiệm|节省下来的钱。|Số tiền tiết kiệm được.",
  "20|当|dàng|Coi như|就当是给自己的红包。|Cứ coi như lì xì cho bản thân.",
  "20|红包|hóngbāo|Bao lì xì|新年收到很多红包。|Tết nhận được rất nhiều lì xì.",
  "20|卷|juàn|Cuốn, quyển|读万卷书，行万里路。|Đọc vạn quyển sách, đi vạn dặm đường.",
  "20|里|lǐ|Dặm (đơn vị đo độ dài Trung Quốc)|行万里路。|Đi vạn dặm đường.",
  "20|要是|yàoshi|Nếu như|要是想多了解中国。|Nếu muốn hiểu thêm về Trung Quốc.",
  "20|少数|shǎoshù|Thiểu số|了解少数民族文化。|Tìm hiểu văn hóa dân tộc thiểu số.",
  "20|民族|mínzú|Dân tộc|中国有56个民族。|Trung Quốc có 56 dân tộc.",
  "20|导游|dǎoyóu|Hướng dẫn viên du lịch|导游向我们解释说。|Hướng dẫn viên giải thích cho chúng tôi.",
  "20|解释|jiěshì|Giải thích|这个问题你解释清楚了。|Vấn đề này bạn đã giải thích rõ rồi.",
  "20|泼|pō|Té, hắt (nước)|被泼的水越多越幸福。|Được té càng nhiều nước càng hạnh phúc.",
  "20|流利|liúli|Lưu loát, trôi chảy|游客能流利说出下句。|Du khách nói trôi chảy câu tiếp theo."
];

export const HSK_RAW_VOCAB = {
  1: HSK1_RAW_VOCAB,
  2: HSK2_RAW_VOCAB,
  3: HSK3_RAW_VOCAB,
  4: HSK4_RAW_VOCAB,
};

export const HSK_TEXTS = {
  "1": [
    {
      "lesson": 1,
      "title": "课文1: AI小语，你好！",
      "lines": [
        "王一飞：AI小语，你好！",
        "小语：王老师，你好！"
      ]
    },
    {
      "lesson": 1,
      "title": "课文2: 大家好！",
      "lines": [
        "王一飞：大家好！",
        "学生们：老师，您好！",
        "小语：你们好！",
        "学生们：你好，小语！"
      ]
    },
    {
      "lesson": 1,
      "title": "课文3: 谢谢！再见！",
      "lines": [
        "学生们：谢谢！",
        "小语：不客气！",
        "王一飞：同学们，再见！",
        "学生们：老师，再见！"
      ]
    },
    {
      "lesson": 2,
      "title": "课文1: 请问，你叫什么名字？",
      "lines": [
        "王一飞：请问，你叫什么名字？",
        "陈天中：我叫陈天中。"
      ]
    },
    {
      "lesson": 2,
      "title": "课文2: 对不起！没关系！",
      "lines": [
        "陈天中：你好，安妮！",
        "白家月：你好，陈天中！我不是安妮，我是白家月。",
        "陈天中：对不起！",
        "白家月：没关系！"
      ]
    },
    {
      "lesson": 2,
      "title": "课文3: 很高兴认识你",
      "lines": [
        "李文：你好！我叫李文。",
        "白家月：你好！我叫白家月。",
        "李文：很高兴认识你。",
        "白家月：认识你我也很高兴。"
      ]
    },
    {
      "lesson": 3,
      "title": "课文1: 我是中国人",
      "lines": [
        "李文：我是中国人。",
        "白家月：我是法国人。我的中文老师也是中国人。"
      ]
    },
    {
      "lesson": 3,
      "title": "课文2: 这是谁？",
      "lines": [
        "安妮：这是谁？",
        "陈天中：这是我女朋友。",
        "安妮：你女朋友是哪国人？",
        "陈天中：她也是泰国人。"
      ]
    },
    {
      "lesson": 3,
      "title": "课文3: 你工作还忙吗？",
      "lines": [
        "王一雪：喂，一飞！",
        "王一飞：姐姐！",
        "王一雪：你工作还忙吗？",
        "王一飞：对，还很忙。你也很忙吗？",
        "王一雪：我不太忙。我们很想你。",
        "王一飞：我也想你们。"
      ]
    },
    {
      "lesson": 4,
      "title": "课文1: 她有多少个学生？",
      "lines": [
        "刘明：一飞忙吗？",
        "王一雪：她很忙。",
        "刘明：她有多少个学生？",
        "王一雪：她有二十个学生。"
      ]
    },
    {
      "lesson": 4,
      "title": "课文2: 你家有几口人？",
      "lines": [
        "王一雪：我有两个哥哥，你呢？",
        "杨同乐：我没有哥哥。",
        "王一雪：你家有几口人？",
        "杨同乐：我家有四口人，爸爸、妈妈、妹妹和我。"
      ]
    },
    {
      "lesson": 4,
      "title": "课文3: 您儿子几岁？",
      "lines": [
        "杨同乐：这是您儿子吗？",
        "王一雪：是的。我有两个孩子，一个儿子，一个女儿。",
        "杨同乐：您儿子几岁？",
        "王一雪：他今年五岁。",
        "杨同乐：您女儿多大？",
        "王一雪：她今年十二。"
      ]
    },
    {
      "lesson": 5,
      "title": "课文1: 今天几号？",
      "lines": [
        "王一雪：今天几号？",
        "刘明：今天9月8号。",
        "王一雪：星期几？",
        "刘明：星期日。今天我休息。"
      ]
    },
    {
      "lesson": 5,
      "title": "课文2: 你会做饭吗？",
      "lines": [
        "王一雪：你会做饭吗？",
        "杨同乐：我会做。",
        "王一雪：你会做什么？",
        "杨同乐：我会做面条儿、饺子，也会做一些菜。星期天我也做饭。"
      ]
    },
    {
      "lesson": 5,
      "title": "课文3: 这是你的新电脑吗？",
      "lines": [
        "王一雪：同乐，下班吗？",
        "杨同乐：下班。",
        "王一雪：这是你的新电脑吗？",
        "杨同乐：是的，是我的新电脑。",
        "王一雪：真好看！",
        "杨同乐：我也很喜欢它。"
      ]
    },
    {
      "lesson": 6,
      "title": "课文1: 你的手机号是多少？",
      "lines": [
        "李文：家月，你的手机号是多少？",
        "白家月：我的手机号是+33 601493190。",
        "李文：我的手机号是+86 13552721160。",
        "白家月：好的。"
      ]
    },
    {
      "lesson": 6,
      "title": "课文2: 明天你去哪儿？",
      "lines": [
        "陈天中：家月，明天你去哪儿？",
        "白家月：我想去超市买东西。",
        "陈天中：你去超市买什么？",
        "白家月：我想买些牛奶。"
      ]
    },
    {
      "lesson": 6,
      "title": "课文3: 星期天我们去哪儿吃晚饭？",
      "lines": [
        "王一雪：星期天我们去哪儿吃晚饭？",
        "刘明：我还想去西安饭店。",
        "刘小雪：那边的包子非常好吃，我想吃包子。",
        "刘小明：妈妈，我想吃米饭，不想吃包子。",
        "王一雪：好的。我们怎么去？",
        "刘明：坐出租车去。"
      ]
    },
    {
      "lesson": 7,
      "title": "课文1: 现在几点？",
      "lines": [
        "白家月：现在几点？",
        "安妮：早上八点四十。",
        "白家月：我上午十点十分有课。",
        "安妮：好的，我们下午两点见吧。"
      ]
    },
    {
      "lesson": 7,
      "title": "课文2: 下午我想去电影院看电影",
      "lines": [
        "李文：下午我想去电影院看电影，你去吗？",
        "白家月：我不想去，下午还有事。",
        "李文：好的。明天呢？",
        "白家月：我明天下午两点还上课呢，四点半下课。"
      ]
    },
    {
      "lesson": 7,
      "title": "课文3: 你在哪儿呢？",
      "lines": [
        "王一雪：喂，你在哪儿呢？",
        "刘明：我在家里呢。",
        "王一雪：我晚上六点半下班。",
        "刘明：我八点去医院上班。",
        "王一雪：好的，你去店里买些菜吧。",
        "刘明：好，我十分钟后去。"
      ]
    },
    {
      "lesson": 8,
      "title": "课文1: 房间外有一只小猫",
      "lines": [
        "白家月：房间外有一只小猫。",
        "陈天中：我没看见，它在哪儿呢？",
        "白家月：它在桌子下呢。",
        "陈天中：这只小猫真漂亮！"
      ]
    },
    {
      "lesson": 8,
      "title": "课文2: 我们在哪儿见呢？",
      "lines": [
        "白家月：我们在哪儿见呢？",
        "李文：在学校书店前见吧。",
        "白家月：好的。下午两点你能到吗？",
        "李文：我能到。我在学校吃午饭。"
      ]
    },
    {
      "lesson": 8,
      "title": "课文3: 我爸爸也在医院工作",
      "lines": [
        "刘明：小胡，还没吃饭呢？",
        "胡医生：没吃呢。",
        "刘明：大医院病人多，医生非常忙。",
        "胡医生：是的。我爸爸也在医院工作，他也非常忙。",
        "刘明：你家有两个医生？",
        "胡医生：对。"
      ]
    },
    {
      "lesson": 9,
      "title": "课文1: 学校前边有一家电影院",
      "lines": [
        "李文：学校前边有一家电影院。",
        "白家月：对。我们晚上去那个电影院看电影吧。",
        "李文：好！我们七点在电影院外边见，好吗？",
        "白家月：好的，晚上七点见！"
      ]
    },
    {
      "lesson": 9,
      "title": "课文2: 椅子上有一本中文书",
      "lines": [
        "白家月：椅子上有一本中文书，那是谁的书？",
        "陈天中：是我的书，谢谢。这是我的第二本中文书。",
        "白家月：不客气。你明天上午在哪儿？",
        "陈天中：我明天上午在学校学习。"
      ]
    },
    {
      "lesson": 9,
      "title": "课文3: 明天星期六，你做什么？",
      "lines": [
        "王一雪：明天星期六，你做什么？",
        "杨同乐：我白天在家里读书，晚上和朋友们去外边唱歌。",
        "王一雪：你唱歌很好听。",
        "杨同乐：谢谢！您星期六做什么？",
        "王一雪：我在家里做饭、看电视，和孩子们、小狗玩。",
        "杨同乐：我也有一只小狗。"
      ]
    },
    {
      "lesson": 10,
      "title": "课文1: 请问，有杯子吗？",
      "lines": [
        "王一雪：请问，有杯子吗？",
        "售货员：有，杯子在这边。",
        "王一雪：多少钱一个？",
        "售货员：这些五块钱一个，那些十块钱一个。",
        "王一雪：我买这个吧。"
      ]
    },
    {
      "lesson": 10,
      "title": "课文2: 这儿的苹果真便宜！",
      "lines": [
        "王一雪：这儿的水果真不少！",
        "售货员：您想买什么？",
        "王一雪：我想买两斤苹果。",
        "售货员：苹果三块五一斤。这些七块二，七块钱吧。",
        "王一雪：好的，这儿的苹果真便宜！"
      ]
    },
    {
      "lesson": 10,
      "title": "课文3: 这件一百元，怎么样？",
      "lines": [
        "王一雪：这家商店衣服真多！这件一百元，怎么样？",
        "刘明：好看，也不贵。",
        "王一雪：小雪能穿，买一件吧。",
        "刘明：好的。小明能穿吗？",
        "王一雪：不能。这些是女孩子穿的衣服，男孩子的衣服在那儿。",
        "刘明：好的。"
      ]
    },
    {
      "lesson": 11,
      "title": "课文1: 你什么时候能到饭店？",
      "lines": [
        "王一飞：喂，李文，你什么时候能到饭店？",
        "李文：还不知道，正在找呢。它是不是在超市后边？",
        "王一飞：是的。你开车没开车？",
        "李文：我没开车，坐车呢。"
      ]
    },
    {
      "lesson": 11,
      "title": "课文2: 我读大学呢",
      "lines": [
        "王一飞：你还在读大学吗？",
        "李文：对，我读大学呢，还是大学生。",
        "王一飞：你们学习忙不忙？",
        "李文：非常忙，我学医，我们的课很多。"
      ]
    },
    {
      "lesson": 11,
      "title": "课文3: 弟弟起床没起床呢？",
      "lines": [
        "刘明：弟弟起床没起床呢？",
        "刘小雪：没起床呢，还在睡觉。",
        "刘明：还睡呢？他今天去不去那里？",
        "刘小雪：去哪里？",
        "刘明：去超市。",
        "刘小雪：我昨天问他，他对我说，他不去，他今天要和小朋友玩。"
      ]
    },
    {
      "lesson": 12,
      "title": "课文1: 今天天气怎么样？",
      "lines": [
        "王一雪：今天天气怎么样？",
        "王一飞：这里的天不太好，下雨了。",
        "王一雪：雨大吗？",
        "王一飞：有点儿大，我觉得很冷。"
      ]
    },
    {
      "lesson": 12,
      "title": "课文2: 昨天下雪了",
      "lines": [
        "王一雪：昨天下雪了。",
        "杨同乐：是的，太冷了。",
        "王一雪：你昨天没来公司，生病了？",
        "杨同乐：对，我昨天去医院看病了。"
      ]
    },
    {
      "lesson": 12,
      "title": "课文3: 医生，我病了",
      "lines": [
        "杨同乐：医生，我病了。",
        "胡医生：我看看。你觉得怎么样？",
        "杨同乐：我很冷。",
        "胡医生：好的，吃一点儿药，今天休息半天吧。",
        "杨同乐：好的。",
        "胡医生：回家后再喝些热水。"
      ]
    },
    {
      "lesson": 13,
      "title": "课文1: 我可以再问您一个问题吗？",
      "lines": [
        "白家月：王老师，我可以再问您一个问题吗？",
        "王一飞：可以。你有什么问题？",
        "白家月：那个小店卖不卖手机？",
        "王一飞：我不知道。你可以打电话问一下。"
      ]
    },
    {
      "lesson": 13,
      "title": "课文2: 请给我一杯牛奶",
      "lines": [
        "服务员：女士，请坐！您喝什么？",
        "王一雪：我看一下。请给我一杯牛奶。",
        "服务员：好的。您还要什么？",
        "王一雪：我还没吃早饭，再要这个面包和鸡蛋吧。"
      ]
    },
    {
      "lesson": 13,
      "title": "课文3: 请给我一杯茶",
      "lines": [
        "服务员：先生，请坐！您要什么？",
        "刘明：我要一斤饺子。",
        "服务员：好的。一斤饺子40个。",
        "刘明：40个太多了，我要一半吧。",
        "服务员：半斤20个。您想喝什么？",
        "刘明：请给我一杯茶吧。"
      ]
    },
    {
      "lesson": 14,
      "title": "课文1: 我看了一个电影",
      "lines": [
        "白家月：你们上火车后看见王老师了吗？",
        "陈天中：没看见。中午车开后，有些人在看书，有些人睡觉了。",
        "白家月：你呢？",
        "陈天中：我看了一个电影。"
      ]
    },
    {
      "lesson": 14,
      "title": "课文2: 你们会写汉字了吗？",
      "lines": [
        "王一飞：你们会说汉语了，也会写汉字了吗？",
        "白家月：我们都会写了。",
        "陈天中：老师，我听不见。",
        "王一飞：请大家不要说话！请听老师的问题：你们都会写哪些汉字了？",
        "陈天中：我会写这些字了，您看！"
      ]
    },
    {
      "lesson": 14,
      "title": "课文3: 明年女儿上中学",
      "lines": [
        "刘明：明年女儿上中学。",
        "王一雪：对。儿子也上小学了。",
        "刘明：我们家有了一个中学生。",
        "王一雪：还有了一个小学生。",
        "刘明：上学后，他们都忙了。",
        "王一雪：是的。太晚了，睡觉吧。"
      ]
    },
    {
      "lesson": 15,
      "title": "课文1: 你们爱吃哪个菜？",
      "lines": [
        "李文：你们爱吃哪个菜？",
        "白家月：我喜欢这个，也喜欢那个。",
        "陈天中：这些菜都好吃，还很好看。",
        "李文：我爱吃中国菜，也喜欢做。大家多吃点儿。"
      ]
    },
    {
      "lesson": 15,
      "title": "课文2: 你们都想去哪儿？",
      "lines": [
        "李文：你们都想去哪儿？",
        "安妮：去年我和男朋友去了西安，今年我想去北京。",
        "白家月：前几年我去了西安，非常好玩儿。今年我也想去北京。",
        "李文：我和王老师都是北京人，北京非常漂亮。"
      ]
    },
    {
      "lesson": 15,
      "title": "课文3: 大兴机场见！",
      "lines": [
        "王一飞：你们的飞机到北京要几个小时？",
        "白家月：九个小时。",
        "王一飞：我家人都在北京，星期天我姐姐也有时间，她可以去机场接你们，你们也可以住我家。",
        "安妮：我们星期日早上八点到大兴机场，早不早？",
        "王一飞：不早。",
        "白家月：谢谢老师！那我们和您姐姐在大兴机场见！"
      ]
    }
  ],
  "2": [
    {
      "lesson": 1,
      "text_no": 1,
      "type": "dialogue",
      "setting": "在机场，王一雪接到了白家月和安妮。",
      "lines": [
        {
          "speaker": "白家月",
          "hanzi": "请问，您是王一飞老师的姐姐吗？",
          "vi": "Xin hỏi, chị có phải là chị của cô Vương Nhất Phi không?"
        },
        {
          "speaker": "王一雪",
          "hanzi": "是的，你们就是她的学生吧？",
          "vi": "Đúng rồi, các em chính là học sinh của cô ấy phải không?"
        },
        {
          "speaker": "白家月",
          "hanzi": "对。我是白家月，她是安妮。",
          "vi": "Vâng ạ. Em là Bạch Gia Nguyệt, còn bạn này là Annie."
        },
        {
          "speaker": "王一雪",
          "hanzi": "你们好，我叫王一雪。一飞给我打电话了，让我来接你们。",
          "vi": "Chào các em, chị tên Vương Nhất Tuyết. Nhất Phi gọi điện nhờ chị ra đón các em."
        },
        {
          "speaker": "白家月/安妮",
          "hanzi": "谢谢您。",
          "vi": "Chúng em cảm ơn chị ạ."
        },
        {
          "speaker": "王一雪",
          "hanzi": "不客气。",
          "vi": "Không có gì đâu."
        }
      ]
    },
    {
      "lesson": 1,
      "text_no": 2,
      "type": "dialogue",
      "setting": "在王一雪的车里，白家月、安妮和王一雪在聊天儿。",
      "lines": [
        {
          "speaker": "王一雪",
          "hanzi": "你们是第一次来北京吗？",
          "vi": "Đây là lần đầu các em đến Bắc Kinh à?"
        },
        {
          "speaker": "白家月",
          "hanzi": "是的，我们都是第一次来。",
          "vi": "Vâng, cả hai chúng em đều là lần đầu đến."
        },
        {
          "speaker": "王一雪",
          "hanzi": "你们是来学中文的吗？",
          "vi": "Các em đến để học tiếng Trung à?"
        },
        {
          "speaker": "安妮",
          "hanzi": "不是，我们是来旅游的。",
          "vi": "Không ạ, chúng em đến để du lịch."
        },
        {
          "speaker": "王一雪",
          "hanzi": "我这几天都不忙，你们有事就找我。",
          "vi": "Mấy hôm nay chị không bận, các em có việc gì cứ tìm chị."
        },
        {
          "speaker": "白家月",
          "hanzi": "好的，谢谢您。",
          "vi": "Vâng, em cảm ơn chị ạ."
        }
      ]
    },
    {
      "lesson": 1,
      "text_no": 3,
      "type": "dialogue",
      "setting": "在王一雪的车上，白家月接了个电话。",
      "lines": [
        {
          "speaker": "陈天中",
          "hanzi": "喂，家月，你明天有时间吗？我想请你帮个忙。",
          "vi": "A lô Gia Nguyệt, mai cậu có rảnh không? Mình muốn nhờ cậu giúp một việc."
        },
        {
          "speaker": "白家月",
          "hanzi": "不好意思，天中，我已经到北京了。",
          "vi": "Ngại quá Thiên Trung ơi, mình đã đến Bắc Kinh rồi."
        },
        {
          "speaker": "陈天中",
          "hanzi": "你是什么时候到的？",
          "vi": "Cậu đến lúc nào thế?"
        },
        {
          "speaker": "白家月",
          "hanzi": "我是今天早上到的。你有事可以叫李文帮忙，他还在学校呢。",
          "vi": "Mình đến sáng nay. Có việc cậu có thể nhờ Lý Văn giúp, cậu ấy vẫn ở trường đấy."
        },
        {
          "speaker": "陈天中",
          "hanzi": "好的，那我给他打个电话。",
          "vi": "Ừ, vậy mình gọi điện cho cậu ấy."
        }
      ]
    },
    {
      "lesson": 1,
      "text_no": 4,
      "type": "passage",
      "setting": "在酒店，白家月给王一飞发信息。",
      "hanzi": "王老师，我们已经到北京了，是您姐姐来接的我们。她请我们吃了北京烤鸭，还给我们介绍了很多东西。我们的中文不太好，有时不太懂她的意思。",
      "vi": "Cô Vương ơi, chúng em đã đến Bắc Kinh rồi, chị của cô ra đón chúng em. Chị ấy mời chúng em ăn vịt quay Bắc Kinh, còn giới thiệu cho chúng em rất nhiều thứ. Tiếng Trung của tụi em chưa tốt lắm nên thỉnh thoảng chưa hiểu hết ý chị ấy."
    },
    {
      "lesson": 2,
      "text_no": 1,
      "type": "dialogue",
      "setting": "在宾馆前台，白家月和安妮向服务员咨询。",
      "lines": [
        {
          "speaker": "白家月",
          "hanzi": "请问，这儿有到北京大学的公交车吗？",
          "vi": "Xin hỏi, ở đây có xe buýt đi Đại học Bắc Kinh không?"
        },
        {
          "speaker": "服务员",
          "hanzi": "有，但车站有点儿远。",
          "vi": "Có, nhưng bến xe hơi xa một chút."
        },
        {
          "speaker": "白家月",
          "hanzi": "这儿好打车吗？",
          "vi": "Ở đây có dễ bắt taxi không?"
        },
        {
          "speaker": "服务员",
          "hanzi": "好打车。",
          "vi": "Dễ bắt taxi lắm."
        },
        {
          "speaker": "白家月",
          "hanzi": "谢谢。安妮，我们还是打车去吧。",
          "vi": "Cảm ơn. Annie, tụi mình bắt taxi đi thôi."
        }
      ]
    },
    {
      "lesson": 2,
      "text_no": 2,
      "type": "dialogue",
      "setting": "在北京大学，白家月和安妮在参观校园。",
      "lines": [
        {
          "speaker": "白家月",
          "hanzi": "学校里人真多啊！",
          "vi": "Trong trường đông người thật đấy!"
        },
        {
          "speaker": "安妮",
          "hanzi": "是啊，北京大学有四万多名学生呢！",
          "vi": "Đúng thế, Đại học Bắc Kinh có hơn bốn vạn sinh viên đấy!"
        },
        {
          "speaker": "白家月",
          "hanzi": "你是怎么知道的？",
          "vi": "Sao cậu biết vậy?"
        },
        {
          "speaker": "安妮",
          "hanzi": "是网上说的，网上还说北京大学有三千多名外国学生。",
          "vi": "Trên mạng nói thế, còn nói có hơn ba nghìn sinh viên nước ngoài nữa."
        },
        {
          "speaker": "白家月",
          "hanzi": "我也想来这儿学习。",
          "vi": "Mình cũng muốn đến đây học quá."
        }
      ]
    },
    {
      "lesson": 2,
      "text_no": 3,
      "type": "dialogue",
      "setting": "在北京大学，白家月和安妮在参观校园。",
      "lines": [
        {
          "speaker": "安妮",
          "hanzi": "家月，你看，学校里有家电影院！",
          "vi": "Gia Nguyệt xem kìa, trong trường có rạp chiếu phim!"
        },
        {
          "speaker": "白家月",
          "hanzi": "是啊，电影院还不小。",
          "vi": "Ừ, rạp chiếu phim cũng không nhỏ đâu."
        },
        {
          "speaker": "安妮",
          "hanzi": "他们卖的电影票也很便宜。有的还不到二十块钱。",
          "vi": "Vé xem phim họ bán cũng rất rẻ. Có vé chưa đến hai mươi tệ."
        },
        {
          "speaker": "白家月",
          "hanzi": "还是别看电影了，北京大学就很好看！",
          "vi": "Thôi đừng xem phim nữa, riêng Đại học Bắc Kinh đã đẹp lắm rồi!"
        }
      ]
    },
    {
      "lesson": 3,
      "text_no": 1,
      "type": "dialogue",
      "setting": "在家门口，刘明开门进到家里。",
      "lines": [
        {
          "speaker": "王一雪",
          "hanzi": "今天回来这么晚啊！",
          "vi": "Hôm nay anh về muộn thế!"
        },
        {
          "speaker": "刘明",
          "hanzi": "工作太多了，下班的时候没做完。",
          "vi": "Việc nhiều quá, lúc tan làm vẫn chưa làm xong."
        },
        {
          "speaker": "王一雪",
          "hanzi": "菜都做好了，过来吃饭吧。",
          "vi": "Thức ăn làm xong cả rồi, lại đây ăn cơm đi."
        }
      ]
    },
    {
      "lesson": 3,
      "text_no": 2,
      "type": "dialogue",
      "setting": "在客厅，刘明和王一雪在聊天儿。",
      "lines": [
        {
          "speaker": "刘明",
          "hanzi": "我们找个时间去旅游，怎么样？",
          "vi": "Mình tìm thời gian đi du lịch đi, thế nào?"
        },
        {
          "speaker": "王一雪",
          "hanzi": "好啊，我也很想一起出去玩。",
          "vi": "Được đấy, em cũng rất muốn cùng ra ngoài chơi."
        },
        {
          "speaker": "刘明",
          "hanzi": "你想去哪儿？",
          "vi": "Em muốn đi đâu?"
        },
        {
          "speaker": "王一雪",
          "hanzi": "我还没想好呢。",
          "vi": "Em vẫn chưa nghĩ ra."
        }
      ]
    },
    {
      "lesson": 3,
      "text_no": 3,
      "type": "dialogue",
      "setting": "在客厅，刘明和王一雪在聊天儿。",
      "lines": [
        {
          "speaker": "刘明",
          "hanzi": "吃个苹果吧，我都洗好了。",
          "vi": "Ăn quả táo đi, anh rửa sạch cả rồi."
        },
        {
          "speaker": "王一雪",
          "hanzi": "我去洗洗手。对了，我们去西安旅游，怎么样？",
          "vi": "Em đi rửa tay chút. À phải rồi, mình đi Tây An du lịch nhé?"
        },
        {
          "speaker": "刘明",
          "hanzi": "为什么想去西安？",
          "vi": "Tại sao em muốn đi Tây An?"
        },
        {
          "speaker": "王一雪",
          "hanzi": "我看了看网上的介绍，这个时候去西安很不错！",
          "vi": "Em xem giới thiệu trên mạng, thời điểm này đi Tây An rất tuyệt!"
        }
      ]
    },
    {
      "lesson": 4,
      "text_no": 1,
      "type": "dialogue",
      "setting": "在商场门口，王一雪和刘小雪在聊天儿。",
      "lines": [
        {
          "speaker": "刘小雪",
          "hanzi": "妈妈，我们来过这家商场吗？",
          "vi": "Mẹ ơi, mình đã từng đến trung tâm thương mại này chưa?"
        },
        {
          "speaker": "王一雪",
          "hanzi": "没来过，这是新开的。",
          "vi": "Chưa từng đến, chỗ này mới mở đấy."
        },
        {
          "speaker": "刘小雪",
          "hanzi": "我们进去看看吧。我想买条裤子。",
          "vi": "Mình vào trong xem đi. Con muốn mua một chiếc quần."
        }
      ]
    },
    {
      "lesson": 4,
      "text_no": 2,
      "type": "dialogue",
      "setting": "在商场，王一雪和刘小雪在看衣服。",
      "lines": [
        {
          "speaker": "刘小雪",
          "hanzi": "妈妈，我想买这条白色的裤子。",
          "vi": "Mẹ ơi, con muốn mua chiếc quần trắng này."
        },
        {
          "speaker": "王一雪",
          "hanzi": "我觉得这条白色的不太好看，你试试那条红色的吧。",
          "vi": "Mẹ thấy chiếc màu trắng này không đẹp lắm, con thử chiếc màu đỏ kia đi."
        },
        {
          "speaker": "刘小雪",
          "hanzi": "我没穿过红色的，红色的好看吗？",
          "vi": "Con chưa từng mặc màu đỏ, có đẹp không mẹ?"
        },
        {
          "speaker": "王一雪",
          "hanzi": "就是因为没穿过，所以要试试啊！",
          "vi": "Chính vì chưa mặc bao giờ nên mới phải thử chứ!"
        }
      ]
    },
    {
      "lesson": 5,
      "text_no": 1,
      "type": "dialogue",
      "setting": "在宾馆楼下，安妮给白家月打电话。",
      "lines": [
        {
          "speaker": "安妮",
          "hanzi": "家月，快下来吧，第一次去中国朋友家，别晚了。",
          "vi": "Gia Nguyệt, mau xuống đi, lần đầu đến nhà bạn Trung Quốc đừng để muộn."
        },
        {
          "speaker": "白家月",
          "hanzi": "还有时间，你上来吧。",
          "vi": "Vẫn còn thời gian, cậu lên đây đi."
        },
        {
          "speaker": "安妮",
          "hanzi": "我不上去了，就在下面等你。",
          "vi": "Mình không lên đâu, đợi cậu ở dưới này thôi."
        }
      ]
    },
    {
      "lesson": 5,
      "text_no": 2,
      "type": "dialogue",
      "setting": "在王一雪家，白家月和安妮来做客。",
      "lines": [
        {
          "speaker": "王一雪",
          "hanzi": "家月、安妮，快进来！这是孩子们的爷爷、奶奶。",
          "vi": "Gia Nguyệt, Annie, mau vào đây! Đây là ông bà nội của các cháu."
        },
        {
          "speaker": "白家月",
          "hanzi": "这是送你们的礼物。",
          "vi": "Đây là quà tụi cháu tặng ông bà ạ."
        },
        {
          "speaker": "刘爷爷",
          "hanzi": "你们太客气了，还拿这么多礼物来！",
          "vi": "Các cháu khách sáo quá, còn mang bao nhiêu quà đến nữa!"
        }
      ]
    },
    {
      "lesson": 5,
      "text_no": 3,
      "type": "dialogue",
      "setting": "在王一雪家，白家月和安妮在吃饭。",
      "lines": [
        {
          "speaker": "王一雪",
          "hanzi": "都12点了，我们吃饭吧。",
          "vi": "Đã 12 giờ rồi, chúng ta ăn cơm thôi."
        },
        {
          "speaker": "白家月",
          "hanzi": "奶茶也很好喝，是您自己做的吗？",
          "vi": "Trà sữa cũng rất ngon, là chị tự làm ạ?"
        },
        {
          "speaker": "王一雪",
          "hanzi": "不是，奶茶是爷爷买的。",
          "vi": "Không, trà sữa là ông nội mua đấy."
        }
      ]
    },
    {
      "lesson": 6,
      "text_no": 1,
      "type": "dialogue",
      "setting": "在家里，刘明和王一雪在聊天儿。",
      "lines": [
        {
          "speaker": "王一雪",
          "hanzi": "明天就是女儿的生日了。",
          "vi": "Ngày mai là sinh nhật con gái rồi."
        },
        {
          "speaker": "刘明",
          "hanzi": "你不说，我还真忘了。我们给她准备个什么礼物呢？",
          "vi": "Em không nói anh quên mất thật. Mình chuẩn bị quà gì cho con nhỉ?"
        },
        {
          "speaker": "王一雪",
          "hanzi": "她喜欢画画，就送画笔吧！",
          "vi": "Con thích vẽ tranh, tặng bút vẽ đi!"
        }
      ]
    },
    {
      "lesson": 6,
      "text_no": 2,
      "type": "dialogue",
      "setting": "在客厅，刘明一家人在给小雪过生日。",
      "lines": [
        {
          "speaker": "刘明",
          "hanzi": "小雪，生日快乐！你打开看看喜欢不喜欢。",
          "vi": "Tiểu Tuyết, sinh nhật vui vẻ! Con mở ra xem có thích không."
        },
        {
          "speaker": "刘小雪",
          "hanzi": "画笔！我很喜欢！",
          "vi": "Bút vẽ! Con thích lắm ạ!"
        },
        {
          "speaker": "王一雪",
          "hanzi": "过生日就要吃好吃的，还要高高兴兴地玩。",
          "vi": "Sinh nhật là phải ăn món ngon, lại còn phải vui vẻ mà chơi nữa."
        }
      ]
    },
    {
      "lesson": 7,
      "text_no": 1,
      "type": "dialogue",
      "setting": "在教室，安妮和陈天中在聊天儿。",
      "lines": [
        {
          "speaker": "陈天中",
          "hanzi": "安妮，你是什么时候从北京回来的？",
          "vi": "Annie, cậu từ Bắc Kinh về khi nào thế?"
        },
        {
          "speaker": "安妮",
          "hanzi": "昨天下午。天中，你怎么一下课就往外跑？",
          "vi": "Chiều hôm qua. Thiên Trung, sao cậu vừa tan học đã chạy ra ngoài thế?"
        },
        {
          "speaker": "陈天中",
          "hanzi": "我跟同学说好了，一起去打篮球。",
          "vi": "Mình hẹn với bạn học rồi, cùng đi chơi bóng rổ."
        }
      ]
    },
    {
      "lesson": 7,
      "text_no": 2,
      "type": "dialogue",
      "setting": "在校园，安妮和陈天中边走边聊。",
      "lines": [
        {
          "speaker": "安妮",
          "hanzi": "天中，你是不是很喜欢打篮球？",
          "vi": "Thiên Trung, cậu rất thích chơi bóng rổ phải không?"
        },
        {
          "speaker": "陈天中",
          "hanzi": "没错。我还喜欢踢足球，一到星期天就跟朋友们去踢球。",
          "vi": "Đúng vậy. Mình còn thích đá bóng, cứ đến Chủ nhật là ra sân đá với bạn bè."
        },
        {
          "speaker": "安妮",
          "hanzi": "你踢得怎么样？",
          "vi": "Cậu đá thế nào?"
        },
        {
          "speaker": "陈天中",
          "hanzi": "我踢得还可以。",
          "vi": "Mình đá cũng tạm được."
        }
      ]
    },
    {
      "lesson": 8,
      "text_no": 1,
      "type": "dialogue",
      "setting": "在商场，王一雪和刘明在购物。",
      "lines": [
        {
          "speaker": "王一雪",
          "hanzi": "你看，这两块手表怎么样？",
          "vi": "Anh xem, hai chiếc đồng hồ này thế nào?"
        },
        {
          "speaker": "刘明",
          "hanzi": "都不错！",
          "vi": "Đều rất đẹp!"
        },
        {
          "speaker": "王一雪",
          "hanzi": "我喜欢左边这个。",
          "vi": "Em thích chiếc bên trái này."
        },
        {
          "speaker": "刘明",
          "hanzi": "我也觉得左边的比右边的好看。",
          "vi": "Anh cũng thấy chiếc bên trái đẹp hơn chiếc bên phải."
        },
        {
          "speaker": "王一雪",
          "hanzi": "你看看要多少钱！",
          "vi": "Anh xem giá bao nhiêu kìa!"
        },
        {
          "speaker": "刘明",
          "hanzi": "真不便宜！八千八！",
          "vi": "Thật chẳng rẻ chút nào! Tám nghìn tám!"
        }
      ]
    },
    {
      "lesson": 8,
      "text_no": 2,
      "type": "dialogue",
      "setting": "在电影院外面，王一雪和刘明在聊天儿。",
      "lines": [
        {
          "speaker": "刘明",
          "hanzi": "今天有不少电影，我们看个电影吧。",
          "vi": "Hôm nay có khá nhiều phim, mình xem một bộ nhé."
        },
        {
          "speaker": "王一雪",
          "hanzi": "好啊！我们看哪个？",
          "vi": "Được đấy! Mình xem phim nào?"
        },
        {
          "speaker": "刘明",
          "hanzi": "我记得你喜欢看爱情片，我们看那个爱情片，怎么样？",
          "vi": "Anh nhớ em thích xem phim tình cảm, mình xem bộ phim tình cảm kia nhé?"
        },
        {
          "speaker": "王一雪",
          "hanzi": "还是看这个吧，我看网上说这个电影比那个爱情片更有意思。",
          "vi": "Hay xem phim này đi, em thấy trên mạng nói phim này hay hơn phim tình cảm kia."
        },
        {
          "speaker": "刘明",
          "hanzi": "好。我去买票。",
          "vi": "Được. Anh đi mua vé."
        },
        {
          "speaker": "王一雪",
          "hanzi": "到网上买吧，网上买比在这里买便宜。",
          "vi": "Mua trên mạng đi, mua trên mạng rẻ hơn mua ở đây."
        }
      ]
    },
    {
      "lesson": 8,
      "text_no": 3,
      "type": "dialogue",
      "setting": "在饭馆，王一雪和刘明在点菜。",
      "lines": [
        {
          "speaker": "刘明",
          "hanzi": "您好！就要这几个菜吧，谢谢！",
          "vi": "Chào bạn! Cho tôi mấy món này nhé, cảm ơn!"
        },
        {
          "speaker": "王一雪",
          "hanzi": "怎么点这么多菜？",
          "vi": "Sao anh gọi nhiều món thế?"
        },
        {
          "speaker": "刘明",
          "hanzi": "你想想，今天是几月几号？",
          "vi": "Em nghĩ xem, hôm nay là ngày mấy tháng mấy?"
        },
        {
          "speaker": "王一雪",
          "hanzi": "8月27号。啊！我的生日！",
          "vi": "Ngày 27 tháng 8. Ôi! Sinh nhật em!"
        },
        {
          "speaker": "刘明",
          "hanzi": "生日快乐！虽然你忘了，但是我记得。看看这是什么？",
          "vi": "Chúc mừng sinh nhật! Tuy em quên, nhưng anh nhớ. Xem đây là gì nào?"
        },
        {
          "speaker": "王一雪",
          "hanzi": "手表！吃饭、看电影、买手表，今天花了不少钱吧？",
          "vi": "Đồng hồ! Ăn cơm, xem phim, mua đồng hồ, hôm nay tiêu không ít tiền nhỉ?"
        },
        {
          "speaker": "刘明",
          "hanzi": "虽然花了一些钱，但是我们过了一个快乐的生日。",
          "vi": "Tuy tốn một ít tiền, nhưng chúng ta đã đón một sinh nhật vui vẻ."
        }
      ]
    },
    {
      "lesson": 8,
      "text_no": 4,
      "type": "passage",
      "setting": "小语在讲述王一雪和刘明的一天。",
      "hanzi": "虽然妻子忘了今天是自己的生日，但是丈夫记得。丈夫请妻子去饭馆吃饭、去电影院看电影，还给妻子买了一块非常漂亮的手表。妻子觉得今天很快乐。",
      "vi": "Tuy người vợ quên hôm nay là sinh nhật mình, nhưng người chồng vẫn nhớ. Chồng mời vợ đi nhà hàng ăn cơm, đi rạp xem phim, còn mua tặng vợ một chiếc đồng hồ rất đẹp. Người vợ cảm thấy hôm nay thật vui vẻ."
    },
    {
      "lesson": 9,
      "text_no": 1,
      "type": "dialogue",
      "setting": "在商店，王一雪和刘明在看裤子。",
      "lines": [
        {
          "speaker": "王一雪",
          "hanzi": "儿子的裤子坏了，我们给他买条新的吧。",
          "vi": "Quần của con trai rách rồi, mình mua cho con chiếc mới đi."
        },
        {
          "speaker": "刘明",
          "hanzi": "好啊。",
          "vi": "Được thôi."
        },
        {
          "speaker": "王一雪",
          "hanzi": "你看这条黑色的怎么样？",
          "vi": "Anh xem chiếc màu đen này thế nào?"
        },
        {
          "speaker": "刘明",
          "hanzi": "没有你上次买的那条好看。",
          "vi": "Không đẹp bằng chiếc lần trước em mua."
        },
        {
          "speaker": "王一雪",
          "hanzi": "旁边那个男孩儿就穿了这样的裤子，我觉得很好看啊！",
          "vi": "Cậu bé bên cạnh mặc chiếc quần như thế này đấy, em thấy rất đẹp mà!"
        },
        {
          "speaker": "刘明",
          "hanzi": "儿子的个子没有他那么高，穿上就不会太好看。",
          "vi": "Con trai mình không cao bằng cậu ấy, mặc vào sẽ không đẹp lắm đâu."
        },
        {
          "speaker": "王一雪",
          "hanzi": "好吧，我们再去那边看看。",
          "vi": "Thôi được, mình sang bên kia xem thêm vậy."
        }
      ]
    },
    {
      "lesson": 9,
      "text_no": 2,
      "type": "dialogue",
      "setting": "在商店门口，王一雪和刘明往外走。",
      "lines": [
        {
          "speaker": "王一雪",
          "hanzi": "门口有家奶茶店。你想喝杯奶茶吗？",
          "vi": "Ở cổng có quán trà sữa. Anh có muốn uống một cốc không?"
        },
        {
          "speaker": "刘明",
          "hanzi": "我想喝咖啡，还是去咖啡店吧。",
          "vi": "Anh muốn uống cà phê, hay là sang quán cà phê đi."
        },
        {
          "speaker": "王一雪",
          "hanzi": "咖啡店离这儿有点儿远。",
          "vi": "Quán cà phê cách đây hơi xa."
        },
        {
          "speaker": "刘明",
          "hanzi": "没关系，那家店的咖啡很好喝。",
          "vi": "Không sao, cà phê quán đó ngon lắm."
        },
        {
          "speaker": "王一雪",
          "hanzi": "那你等一下，我去买杯奶茶。",
          "vi": "Vậy anh đợi một chút, em đi mua cốc trà sữa."
        },
        {
          "speaker": "刘明",
          "hanzi": "你不想喝咖啡吗？",
          "vi": "Em không muốn uống cà phê à?"
        },
        {
          "speaker": "王一雪",
          "hanzi": "喝了咖啡，晚上就别想睡觉了。",
          "vi": "Uống cà phê rồi thì tối khỏi ngủ luôn."
        }
      ]
    },
    {
      "lesson": 9,
      "text_no": 3,
      "type": "dialogue",
      "setting": "在咖啡店门口，王一雪和刘明在聊天儿。",
      "lines": [
        {
          "speaker": "刘明",
          "hanzi": "我们打车回去吧。",
          "vi": "Mình bắt taxi về nhé."
        },
        {
          "speaker": "王一雪",
          "hanzi": "这里离家很近，还是走路吧。",
          "vi": "Chỗ này cách nhà rất gần, đi bộ thôi."
        },
        {
          "speaker": "刘明",
          "hanzi": "要走多长时间？",
          "vi": "Đi bộ mất bao lâu?"
        },
        {
          "speaker": "王一雪",
          "hanzi": "走半个多小时就到了。",
          "vi": "Đi hơn nửa tiếng là tới rồi."
        },
        {
          "speaker": "刘明",
          "hanzi": "好的。每天上下班都坐车，今天运动运动吧。",
          "vi": "Được. Ngày nào đi làm về cũng ngồi xe, hôm nay vận động một chút vậy."
        }
      ]
    },
    {
      "lesson": 9,
      "text_no": 4,
      "type": "passage",
      "setting": "在房间，王一雪在写日记。",
      "hanzi": "这周刘明休息，我下班后跟他去了一家商店。商店里边的衣服没有大商场里的好看。我们没有买到喜欢的衣服，从商店出来就到咖啡店坐了坐。因为想运动运动，所以喝完东西，我们就走回家了。",
      "vi": "Tuần này Lưu Minh nghỉ, tan làm tôi đi cùng anh ấy tới một cửa hàng. Quần áo trong cửa hàng không đẹp bằng trong trung tâm thương mại lớn. Chúng tôi không mua được bộ nào ưng ý, ra khỏi cửa hàng liền ghé quán cà phê ngồi một lát. Vì muốn vận động một chút nên uống xong chúng tôi đi bộ về nhà."
    },
    {
      "lesson": 10,
      "text_no": 1,
      "type": "dialogue",
      "setting": "在房间，刘明在帮刘小明准备东西。",
      "lines": [
        {
          "speaker": "刘明",
          "hanzi": "小明，你们明天开学，你准备好了吗？",
          "vi": "Tiểu Minh, ngày mai các con khai giảng rồi, con chuẩn bị xong chưa?"
        },
        {
          "speaker": "刘小明",
          "hanzi": "明天就开学啊？爸爸，我的书包你看见了吗？",
          "vi": "Mai đã khai giảng rồi ạ? Bố ơi, bố có thấy cặp sách của con không?"
        },
        {
          "speaker": "刘明",
          "hanzi": "书包在门后面。",
          "vi": "Cặp sách ở sau cửa ấy."
        },
        {
          "speaker": "刘小明",
          "hanzi": "书在哪儿呢？笔呢？",
          "vi": "Sách ở đâu ạ? Còn bút nữa?"
        },
        {
          "speaker": "刘明",
          "hanzi": "书在床上，笔在桌子上。",
          "vi": "Sách ở trên giường, bút ở trên bàn."
        },
        {
          "speaker": "刘小明",
          "hanzi": "太好了！现在都准备好了。",
          "vi": "Tuyệt quá! Giờ chuẩn bị xong hết rồi."
        },
        {
          "speaker": "刘明",
          "hanzi": "这次爸爸帮你，下次你自己准备，好不好？",
          "vi": "Lần này bố giúp con, lần sau con tự chuẩn bị nhé?"
        },
        {
          "speaker": "刘小明",
          "hanzi": "好！",
          "vi": "Vâng ạ!"
        }
      ]
    },
    {
      "lesson": 10,
      "text_no": 2,
      "type": "dialogue",
      "setting": "在房间，王一雪和刘小雪在聊学习。",
      "lines": [
        {
          "speaker": "王一雪",
          "hanzi": "小雪，你在做什么呢？",
          "vi": "Tiểu Tuyết, con đang làm gì thế?"
        },
        {
          "speaker": "刘小雪",
          "hanzi": "明天考试，我在看书呢。",
          "vi": "Ngày mai thi rồi, con đang đọc sách ạ."
        },
        {
          "speaker": "王一雪",
          "hanzi": "这些词要好好看看。",
          "vi": "Mấy từ này phải xem cho kỹ."
        },
        {
          "speaker": "刘小雪",
          "hanzi": "我看过了，意思也都懂了。",
          "vi": "Con xem rồi, nghĩa cũng hiểu hết rồi ạ."
        },
        {
          "speaker": "王一雪",
          "hanzi": "你的本子呢？本子上做错的题也要看一看。",
          "vi": "Vở của con đâu? Mấy câu làm sai trong vở cũng phải xem lại nhé."
        },
        {
          "speaker": "刘小雪",
          "hanzi": "妈妈，是您准备考试还是我准备考试？",
          "vi": "Mẹ ơi, là mẹ chuẩn bị thi hay con chuẩn bị thi thế ạ?"
        }
      ]
    },
    {
      "lesson": 10,
      "text_no": 3,
      "type": "dialogue",
      "setting": "在客厅，王一雪和孩子们在聊天儿。",
      "lines": [
        {
          "speaker": "刘小雪",
          "hanzi": "妈妈，我回来了！",
          "vi": "Mẹ ơi, con về rồi!"
        },
        {
          "speaker": "王一雪",
          "hanzi": "我买了奶茶，就在桌子上，自己去拿吧。",
          "vi": "Mẹ mua trà sữa để trên bàn ấy, con tự ra lấy đi."
        },
        {
          "speaker": "刘小雪",
          "hanzi": "谢谢妈妈！",
          "vi": "Con cảm ơn mẹ!"
        },
        {
          "speaker": "王一雪",
          "hanzi": "今天考试考得怎么样？",
          "vi": "Hôm nay con làm bài thi thế nào?"
        },
        {
          "speaker": "刘小雪",
          "hanzi": "我觉得比上次好。",
          "vi": "Con thấy tốt hơn lần trước ạ."
        },
        {
          "speaker": "王一雪",
          "hanzi": "真不错！饭菜快要做好了，你叫弟弟一起去洗手吧。",
          "vi": "Giỏi lắm! Cơm sắp xong rồi, con gọi em trai cùng đi rửa tay đi."
        },
        {
          "speaker": "刘小明",
          "hanzi": "妈妈，我是第一名，姐姐还没洗完呢。",
          "vi": "Mẹ ơi, con đứng nhất, chị vẫn chưa rửa xong đâu."
        },
        {
          "speaker": "王一雪",
          "hanzi": "你洗得真快啊！",
          "vi": "Con rửa nhanh thật đấy!"
        }
      ]
    },
    {
      "lesson": 10,
      "text_no": 4,
      "type": "passage",
      "setting": "在房间，刘小雪在写日记。",
      "hanzi": "快要开学了，爸爸帮弟弟准备书包、本子和笔。我就要考试了，妈妈让我看书、看做错的题。我们上学，爸爸、妈妈比我们还忙。我问他们：“是我和弟弟上学还是你们上学？”我问完，他们都笑了。",
      "vi": "Sắp khai giảng rồi, bố giúp em trai chuẩn bị cặp sách, vở và bút. Mình sắp thi rồi, mẹ bắt mình đọc sách, xem lại các câu làm sai. Chúng mình đi học mà bố mẹ còn bận hơn cả bọn mình. Mình hỏi bố mẹ: 'Là con với em đi học hay bố mẹ đi học thế?' Hỏi xong, cả hai đều bật cười."
    },
    {
      "lesson": 11,
      "text_no": 1,
      "type": "dialogue",
      "setting": "在教室，王一飞和白家月在聊天儿。",
      "lines": [
        {
          "speaker": "王一飞",
          "hanzi": "家月，都下课了，你怎么还不回家？",
          "vi": "Gia Nguyệt, tan học rồi sao em vẫn chưa về nhà?"
        },
        {
          "speaker": "白家月",
          "hanzi": "我头疼，不太舒服。",
          "vi": "Em đau đầu, thấy không được khỏe lắm."
        },
        {
          "speaker": "王一飞",
          "hanzi": "你这几天经常头疼，去医院看看吧。",
          "vi": "Mấy hôm nay em hay đau đầu, đi bệnh viện khám đi."
        },
        {
          "speaker": "白家月",
          "hanzi": "我想休息一下，现在不能动，一动就疼。",
          "vi": "Em muốn nghỉ một chút, giờ không cử động được, cứ cử động là đau."
        },
        {
          "speaker": "王一飞",
          "hanzi": "那你在这儿坐着，我去开车，一会儿送你去医院。",
          "vi": "Vậy em ngồi đây nhé, cô đi lấy xe, lát nữa đưa em đi bệnh viện."
        },
        {
          "speaker": "白家月",
          "hanzi": "谢谢王老师。",
          "vi": "Em cảm ơn cô Vương."
        }
      ]
    },
    {
      "lesson": 11,
      "text_no": 2,
      "type": "dialogue",
      "setting": "在王一飞车里，王一飞和白家月在聊天儿，李文打来一个电话。",
      "lines": [
        {
          "speaker": "王一飞",
          "hanzi": "现在路上车多，还下着雪，我开慢一点儿。",
          "vi": "Giờ trên đường đông xe lại đang có tuyết, cô lái chậm một chút."
        },
        {
          "speaker": "白家月",
          "hanzi": "没问题，现在头没那么疼了。",
          "vi": "Không sao đâu ạ, giờ đầu em không đau như lúc nãy nữa."
        },
        {
          "speaker": "王一飞",
          "hanzi": "好。李文来电话了，你帮我接一下。",
          "vi": "Được. Lý Văn gọi đến kìa, em nghe hộ cô với."
        },
        {
          "speaker": "白家月",
          "hanzi": "喂，李文，王老师开着车呢，你找她有事吗？",
          "vi": "A lô Lý Văn, cô Vương đang lái xe, cậu tìm cô có việc gì không?"
        },
        {
          "speaker": "李文",
          "hanzi": "没什么事。今天雪这么大，你们开车去哪儿啊？",
          "vi": "Không có việc gì quan trọng. Tuyết hôm nay rơi dày thế, mọi người lái xe đi đâu vậy?"
        },
        {
          "speaker": "白家月",
          "hanzi": "去医院，我头有点儿疼。",
          "vi": "Đi bệnh viện, mình hơi đau đầu."
        },
        {
          "speaker": "李文",
          "hanzi": "那我一会儿去看看你。",
          "vi": "Vậy lát nữa mình qua thăm cậu."
        }
      ]
    },
    {
      "lesson": 11,
      "text_no": 3,
      "type": "dialogue",
      "setting": "在房间，李文来看望白家月。",
      "lines": [
        {
          "speaker": "白家月",
          "hanzi": "李文，快请进！",
          "vi": "Lý Văn, mau mời vào!"
        },
        {
          "speaker": "李文",
          "hanzi": "家月，你怎么样了？头还疼吗？",
          "vi": "Gia Nguyệt, cậu sao rồi? Đầu còn đau không?"
        },
        {
          "speaker": "白家月",
          "hanzi": "不那么疼了。医生开了一些药，吃完就好多了。",
          "vi": "Không đau lắm nữa rồi. Bác sĩ kê một ít thuốc, uống xong đỡ hẳn."
        },
        {
          "speaker": "李文",
          "hanzi": "那就好！",
          "vi": "Thế thì tốt rồi!"
        },
        {
          "speaker": "王一飞",
          "hanzi": "家月，你想不想吃点儿东西？",
          "vi": "Gia Nguyệt, em có muốn ăn chút gì không?"
        },
        {
          "speaker": "李文",
          "hanzi": "吃点儿吧，身体不舒服时更要好好吃饭。",
          "vi": "Ăn một chút đi, lúc người không khỏe càng phải ăn uống tử tế."
        },
        {
          "speaker": "白家月",
          "hanzi": "吃点儿什么呢？",
          "vi": "Ăn gì bây giờ nhỉ?"
        },
        {
          "speaker": "王一飞",
          "hanzi": "你最喜欢吃中国菜，我做几个中国菜吧。",
          "vi": "Em thích ăn món Trung nhất, để cô làm vài món Trung nhé."
        },
        {
          "speaker": "白家月",
          "hanzi": "好的，谢谢王老师。",
          "vi": "Vâng ạ, em cảm ơn cô Vương."
        }
      ]
    },
    {
      "lesson": 11,
      "text_no": 4,
      "type": "passage",
      "setting": "在房间，白家月在写日记。",
      "hanzi": "我这几天经常头疼，从药店买了点儿药，没去医院。今天下课后，王老师看我不舒服，就送我去医院了。从医院回来，李文也来看我了。现在他们都回去了，我也要睡觉了。",
      "vi": "Mấy hôm nay mình hay đau đầu, chỉ mua ít thuốc ở hiệu thuốc chứ không đi bệnh viện. Hôm nay tan học, cô Vương thấy mình không khỏe liền đưa đi bệnh viện. Từ bệnh viện về, Lý Văn cũng đến thăm mình. Giờ mọi người về cả rồi, mình cũng đi ngủ đây."
    },
    {
      "lesson": 12,
      "text_no": 1,
      "type": "dialogue",
      "setting": "在房间，王一雪接到白家月的电话。",
      "lines": [
        {
          "speaker": "王一雪",
          "hanzi": "喂，家月，是你啊！有什么事情吗？",
          "vi": "A lô, Gia Nguyệt à, em đấy à! Có chuyện gì thế?"
        },
        {
          "speaker": "白家月",
          "hanzi": "没什么事，就想跟您说说话。",
          "vi": "Không có chuyện gì ạ, em chỉ muốn nói chuyện với chị chút thôi."
        },
        {
          "speaker": "王一雪",
          "hanzi": "好啊。你今天没课吗？",
          "vi": "Được chứ. Hôm nay em không có tiết học à?"
        },
        {
          "speaker": "白家月",
          "hanzi": "下午有课。您那里天气怎么样？",
          "vi": "Buổi chiều có tiết ạ. Thời tiết chỗ chị thế nào?"
        },
        {
          "speaker": "王一雪",
          "hanzi": "北京这几天虽然是晴天，但是有点儿冷。",
          "vi": "Bắc Kinh mấy hôm nay tuy nắng nhưng hơi lạnh."
        },
        {
          "speaker": "白家月",
          "hanzi": "我这里比北京冷多了，外边还正下着雪呢！",
          "vi": "Chỗ em lạnh hơn Bắc Kinh nhiều, bên ngoài còn đang có tuyết rơi nữa!"
        }
      ]
    },
    {
      "lesson": 12,
      "text_no": 2,
      "type": "dialogue",
      "setting": "在客厅，王一雪给王一飞打电话。",
      "lines": [
        {
          "speaker": "王一雪",
          "hanzi": "喂，一飞，听家月说你那边下雪了，下得大不大？",
          "vi": "A lô Nhất Phi, nghe Gia Nguyệt nói bên em có tuyết rơi, rơi có dày không?"
        },
        {
          "speaker": "王一飞",
          "hanzi": "今天不大，昨天比今天下得大。",
          "vi": "Hôm nay không dày lắm, hôm qua rơi dày hơn hôm nay."
        },
        {
          "speaker": "王一雪",
          "hanzi": "天气不好，你去外面的时候多穿点儿衣服。",
          "vi": "Thời tiết xấu, khi ra ngoài em mặc thêm áo vào nhé."
        },
        {
          "speaker": "王一飞",
          "hanzi": "这几天我在网上上课，没出去过。",
          "vi": "Mấy hôm nay em dạy online, chưa ra ngoài lần nào."
        },
        {
          "speaker": "王一雪",
          "hanzi": "那就好，有事记得给我打电话。",
          "vi": "Thế thì tốt, có việc nhớ gọi cho chị."
        },
        {
          "speaker": "王一飞",
          "hanzi": "好的。现在不下雪了，我出去买点儿吃的。",
          "vi": "Vâng. Giờ hết tuyết rồi, em ra ngoài mua ít đồ ăn."
        },
        {
          "speaker": "王一雪",
          "hanzi": "一次多买点儿，阴天下雪什么的就少出去吧。",
          "vi": "Mua nhiều một lần luôn, trời âm u tuyết rơi thì bớt ra ngoài thôi."
        }
      ]
    },
    {
      "lesson": 12,
      "text_no": 3,
      "type": "dialogue",
      "setting": "在房间，李文给白家月打电话。",
      "lines": [
        {
          "speaker": "李文",
          "hanzi": "喂，家月，今天天气不错，我们去跑步吧！",
          "vi": "A lô Gia Nguyệt, hôm nay thời tiết đẹp, mình đi chạy bộ đi!"
        },
        {
          "speaker": "白家月",
          "hanzi": "你跑步跑得比我快，我们能一起跑吗？",
          "vi": "Cậu chạy nhanh hơn mình, tụi mình chạy chung được không?"
        },
        {
          "speaker": "李文",
          "hanzi": "可以的，我慢慢跑，等着你。",
          "vi": "Được chứ, mình chạy chậm thôi, đợi cậu."
        },
        {
          "speaker": "白家月",
          "hanzi": "好吧。你真爱跑步啊！",
          "vi": "Được rồi. Cậu thích chạy bộ thật đấy!"
        },
        {
          "speaker": "李文",
          "hanzi": "我从小就经常跟爸爸跑步，跑步能让人快乐！",
          "vi": "Từ nhỏ mình đã hay chạy bộ với bố, chạy bộ khiến người ta vui vẻ!"
        },
        {
          "speaker": "白家月",
          "hanzi": "好，那我准备一下。",
          "vi": "Ừ, vậy mình chuẩn bị một chút."
        },
        {
          "speaker": "李文",
          "hanzi": "我现在坐地铁去找你，一会儿楼下见。",
          "vi": "Giờ mình đi tàu điện ngầm qua tìm cậu, lát nữa gặp dưới nhà nhé."
        }
      ]
    },
    {
      "lesson": 12,
      "text_no": 4,
      "type": "passage",
      "setting": "在房间，白家月在写日记。",
      "hanzi": "前几天天气不好，我没走路，每天坐两站地铁去学校。今天是个大晴天，李文让我跟他去外面跑步。他小时候经常跑步，跑得比我快，但是他会等我。跟李文一起跑步，我好高兴啊！",
      "vi": "Mấy hôm trước thời tiết xấu nên mình không đi bộ mà mỗi ngày đi hai trạm tàu điện ngầm đến trường. Hôm nay trời nắng đẹp, Lý Văn rủ mình ra ngoài chạy bộ. Hồi nhỏ cậu ấy hay chạy bộ, chạy nhanh hơn mình nhưng luôn đợi mình. Chạy bộ cùng Lý Văn mình vui quá đi!"
    },
    {
      "lesson": 13,
      "text_no": 1,
      "type": "dialogue",
      "setting": "在教室，白家月和陈天中在聊天儿。",
      "lines": [
        {
          "speaker": "白家月",
          "hanzi": "时间过得真快啊！新年就要到了。",
          "vi": "Thời gian trôi nhanh quá! Năm mới sắp đến rồi."
        },
        {
          "speaker": "陈天中",
          "hanzi": "这一年王老师教我们中文，每天工作都很累。",
          "vi": "Năm nay cô Vương dạy tiếng Trung cho chúng ta, ngày nào làm việc cũng vất vả."
        },
        {
          "speaker": "白家月",
          "hanzi": "是啊，她教得很好。因为她，我们都非常爱上中文课。",
          "vi": "Đúng vậy, cô dạy rất hay. Nhờ cô mà chúng ta ai cũng mê giờ học tiếng Trung."
        },
        {
          "speaker": "陈天中",
          "hanzi": "我们给她准备个新年礼物吧。你觉得送给她什么好呢？",
          "vi": "Chúng ta chuẩn bị quà năm mới cho cô nhé. Cậu thấy tặng gì thì hợp?"
        },
        {
          "speaker": "白家月",
          "hanzi": "王老师喜欢花，就送给她花吧。",
          "vi": "Cô Vương thích hoa, tặng hoa cho cô đi."
        },
        {
          "speaker": "陈天中",
          "hanzi": "那我们去花店看看，现在买花的人多，希望花店还有漂亮的花。",
          "vi": "Vậy mình ra tiệm hoa xem thử, giờ nhiều người mua hoa lắm, hy vọng tiệm vẫn còn hoa đẹp."
        }
      ]
    },
    {
      "lesson": 13,
      "text_no": 2,
      "type": "dialogue",
      "setting": "在教室，王一飞在上课。",
      "lines": [
        {
          "speaker": "白家月",
          "hanzi": "王老师，今天的词比昨天多了十个。",
          "vi": "Cô Vương ơi, từ mới hôm nay nhiều hơn hôm qua mười từ ạ."
        },
        {
          "speaker": "王一飞",
          "hanzi": "是啊！你们都学会了吗？",
          "vi": "Đúng thế! Các em đã học thuộc hết chưa?"
        },
        {
          "speaker": "安妮",
          "hanzi": "学会了，没有问题。",
          "vi": "Thuộc rồi ạ, không vấn đề gì."
        },
        {
          "speaker": "王一飞",
          "hanzi": "好。现在我来说，你们在本子上面写。",
          "vi": "Tốt. Giờ cô đọc, các em viết vào vở nhé."
        },
        {
          "speaker": "王一飞",
          "hanzi": "同学们，“洗手间”的“间”字写错了，它的里面是“日”，不是“口”。",
          "vi": "Các em ơi, chữ '间' trong '洗手间' viết sai rồi, bên trong là chữ '日', không phải chữ '口'."
        },
        {
          "speaker": "白家月",
          "hanzi": "“日”比“口”多一笔，写“口”就是“问题”的“问”了。",
          "vi": "Chữ '日' nhiều hơn chữ '口' một nét, viết '口' thì thành chữ '问' trong '问题' rồi."
        },
        {
          "speaker": "王一飞",
          "hanzi": "没错，你说得很对。",
          "vi": "Chuẩn rồi, em nói rất đúng."
        }
      ]
    },
    {
      "lesson": 13,
      "text_no": 3,
      "type": "dialogue",
      "setting": "在教室，安妮和白家月在聊天儿。",
      "lines": [
        {
          "speaker": "安妮",
          "hanzi": "家月，你觉得这个本子怎么样？",
          "vi": "Gia Nguyệt, cậu thấy quyển sổ này thế nào?"
        },
        {
          "speaker": "白家月",
          "hanzi": "很漂亮，多少钱一个？",
          "vi": "Đẹp lắm, bao nhiêu tiền một quyển?"
        },
        {
          "speaker": "安妮",
          "hanzi": "比我们一起买的那个本子贵一点儿。",
          "vi": "Đắt hơn quyển sổ chúng mình cùng mua một chút."
        },
        {
          "speaker": "白家月",
          "hanzi": "这么漂亮的本子，不可能只贵一点儿吧？",
          "vi": "Quyển sổ đẹp thế này, không thể chỉ đắt hơn một chút đâu nhỉ?"
        },
        {
          "speaker": "安妮",
          "hanzi": "我是上网买的，真没那么贵。我买了两个，送你一个。",
          "vi": "Mình mua trên mạng đấy, không đắt thế đâu. Mình mua hai quyển, tặng cậu một quyển."
        },
        {
          "speaker": "白家月",
          "hanzi": "谢谢！那我送给你什么呢？",
          "vi": "Cảm ơn cậu! Thế mình tặng gì cho cậu đây?"
        },
        {
          "speaker": "安妮",
          "hanzi": "咖啡杯吧，我最喜欢喝咖啡了。",
          "vi": "Cốc cà phê đi, mình thích uống cà phê nhất."
        },
        {
          "speaker": "白家月",
          "hanzi": "好，那样我们就都有新年礼物了！",
          "vi": "Được, thế là cả hai chúng ta đều có quà năm mới rồi!"
        }
      ]
    },
    {
      "lesson": 13,
      "text_no": 4,
      "type": "passage",
      "setting": "在房间，白家月在写日记。",
      "hanzi": "新年就要到了，安妮送给我一个新本子。她告诉我是在网上买的，比我的本子贵一点儿。我们班同学也送了王老师漂亮的花，希望她高高兴兴地过个新年。",
      "vi": "Năm mới sắp đến, Annie tặng mình một quyển sổ mới. Cậu ấy bảo mua trên mạng, đắt hơn sổ của mình một chút. Các bạn trong lớp cũng tặng cô Vương hoa đẹp, mong cô đón một năm mới thật vui vẻ."
    },
    {
      "lesson": 14,
      "text_no": 1,
      "type": "dialogue",
      "setting": "在回家路上，李文和王一飞边走边聊。",
      "lines": [
        {
          "speaker": "李文",
          "hanzi": "王老师，你家楼下站着一个人。",
          "vi": "Cô Vương ơi, dưới tòa nhà cô có một người đang đứng."
        },
        {
          "speaker": "王一飞",
          "hanzi": "我家楼下？我看看。",
          "vi": "Dưới nhà cô á? Để cô xem."
        },
        {
          "speaker": "李文",
          "hanzi": "那个人穿着黑色的裤子，手里还拿着一个黑色的包。",
          "vi": "Người đó mặc quần đen, tay còn cầm một chiếc túi màu đen."
        },
        {
          "speaker": "王一飞",
          "hanzi": "我看见那个人了，他是我男朋友。",
          "vi": "Cô thấy rồi, đó là bạn trai cô."
        },
        {
          "speaker": "李文",
          "hanzi": "那我们快过去吧。",
          "vi": "Vậy chúng ta mau qua đó đi."
        }
      ]
    },
    {
      "lesson": 14,
      "text_no": 2,
      "type": "dialogue",
      "setting": "在楼下，王一飞见到杨同乐。",
      "lines": [
        {
          "speaker": "王一飞",
          "hanzi": "同乐，真是你啊！上次打电话，你说有时间过来看我，没想到这么快就来了！",
          "vi": "Đồng Lạc, đúng là anh rồi! Lần trước gọi điện anh bảo có thời gian sẽ qua thăm em, không ngờ đến nhanh thế!"
        },
        {
          "speaker": "杨同乐",
          "hanzi": "就要过年了，你一个人在这儿多没意思啊，所以我就早早过来了。",
          "vi": "Sắp Tết rồi, em ở đây một mình chán lắm nên anh qua sớm."
        },
        {
          "speaker": "王一飞",
          "hanzi": "你能来，我太高兴了！",
          "vi": "Anh đến được em vui quá!"
        },
        {
          "speaker": "杨同乐",
          "hanzi": "一飞，你旁边这位是？",
          "vi": "Nhất Phi, vị bên cạnh em là?"
        },
        {
          "speaker": "王一飞",
          "hanzi": "同乐，这是李文，他在我们学校学医。李文，这是我男朋友杨同乐。",
          "vi": "Đồng Lạc, đây là Lý Văn, cậu ấy học y ở trường em. Lý Văn, đây là bạn trai cô, Dương Đồng Lạc."
        },
        {
          "speaker": "杨同乐",
          "hanzi": "李文，很高兴认识你！",
          "vi": "Lý Văn, rất vui được làm quen với cậu!"
        },
        {
          "speaker": "李文",
          "hanzi": "认识你我也很高兴！我家就在前面那个楼，有时间来玩。",
          "vi": "Rất vui được làm quen với anh! Nhà em ngay tòa nhà phía trước, có thời gian sang chơi nhé."
        }
      ]
    },
    {
      "lesson": 14,
      "text_no": 3,
      "type": "dialogue",
      "setting": "在王一飞家里，王一飞和杨同乐在客厅聊天儿。",
      "lines": [
        {
          "speaker": "杨同乐",
          "hanzi": "一飞，你住的房子真不错，很大，离学校也不远。",
          "vi": "Nhất Phi, căn nhà em ở đẹp thật, rất rộng mà lại không xa trường."
        },
        {
          "speaker": "王一飞",
          "hanzi": "是啊！我楼下还住着一家中国人，他们人很好。",
          "vi": "Đúng vậy! Dưới tầng nhà em còn có một gia đình người Trung Quốc, họ rất tốt bụng."
        },
        {
          "speaker": "杨同乐",
          "hanzi": "这样你有事情就可以找他们帮忙。",
          "vi": "Thế thì có việc gì em có thể nhờ họ giúp."
        },
        {
          "speaker": "王一飞",
          "hanzi": "对，我也帮他们家的小孩儿学中文。",
          "vi": "Vâng, em cũng giúp con nhà họ học tiếng Trung."
        },
        {
          "speaker": "杨同乐",
          "hanzi": "我记得你跟我说过，是个女孩儿，学得也很好。",
          "vi": "Anh nhớ em từng kể, là một bé gái, học cũng rất giỏi."
        },
        {
          "speaker": "王一飞",
          "hanzi": "没错，她经常跑上来找我玩。",
          "vi": "Đúng rồi, bé hay chạy lên tìm em chơi lắm."
        },
        {
          "speaker": "杨同乐",
          "hanzi": "你问问他们什么时候有时间，我请他们吃个饭。",
          "vi": "Em hỏi xem khi nào họ rảnh, anh mời họ ăn một bữa."
        }
      ]
    },
    {
      "lesson": 14,
      "text_no": 4,
      "type": "passage",
      "setting": "在房间，王一飞在写日记。",
      "hanzi": "我男朋友姓杨，叫杨同乐。他高个子、大眼睛，唱歌唱得很好，跳舞跳得也不错。他和我姐姐一起工作，是姐姐介绍我们认识的。他告诉我，从见到我的第一天开始，他就喜欢上我了。",
      "vi": "Bạn trai tôi họ Dương, tên Dương Đồng Lạc. Anh ấy cao ráo, mắt to, hát rất hay, nhảy cũng khá. Anh ấy làm việc cùng chị gái tôi, chính chị giới thiệu chúng tôi quen nhau. Anh ấy bảo từ ngày đầu tiên gặp tôi, anh ấy đã thích tôi rồi."
    },
    {
      "lesson": 15,
      "text_no": 1,
      "type": "dialogue",
      "setting": "在教室，同学们在考试。",
      "lines": [
        {
          "speaker": "王一飞",
          "hanzi": "考试就要开始了，请大家写上姓名，写好后就可以做题了。",
          "vi": "Kỳ thi sắp bắt đầu, mời các em viết họ tên lên, viết xong có thể làm bài."
        },
        {
          "speaker": "白家月",
          "hanzi": "老师，我做完了。",
          "vi": "Thưa cô, em làm xong rồi ạ."
        },
        {
          "speaker": "陈天中",
          "hanzi": "老师，我也做完了。",
          "vi": "Thưa cô, em cũng làm xong rồi ạ."
        },
        {
          "speaker": "王一飞",
          "hanzi": "对了，你们考完试想做什么？",
          "vi": "À, thi xong các em định làm gì?"
        },
        {
          "speaker": "白家月",
          "hanzi": "我很想去中国，虽然去过一次，但是很想再去一次。",
          "vi": "Em rất muốn đi Trung Quốc, tuy đã đi một lần rồi nhưng vẫn muốn đi thêm lần nữa."
        },
        {
          "speaker": "王一飞",
          "hanzi": "不错，到中国后你就可以经常说中文了。",
          "vi": "Hay đấy, sang Trung Quốc em có thể thường xuyên nói tiếng Trung."
        }
      ]
    },
    {
      "lesson": 15,
      "text_no": 2,
      "type": "dialogue",
      "setting": "在咖啡店，李文和白家月在聊天儿。",
      "lines": [
        {
          "speaker": "白家月",
          "hanzi": "考完试了，我现在可以出国旅游了。",
          "vi": "Thi xong rồi, giờ mình có thể ra nước ngoài du lịch rồi."
        },
        {
          "speaker": "李文",
          "hanzi": "你要去哪儿？",
          "vi": "Cậu định đi đâu?"
        },
        {
          "speaker": "白家月",
          "hanzi": "我要再去一次北京。",
          "vi": "Mình muốn đi Bắc Kinh thêm một lần nữa."
        },
        {
          "speaker": "李文",
          "hanzi": "为什么还去北京？",
          "vi": "Sao vẫn đi Bắc Kinh?"
        },
        {
          "speaker": "白家月",
          "hanzi": "因为我想再吃一次烤鸭，再喝一次奶茶，再去北京大学看一次电影……",
          "vi": "Vì mình muốn ăn vịt quay thêm lần nữa, uống trà sữa lần nữa, đến Đại học Bắc Kinh xem phim lần nữa..."
        },
        {
          "speaker": "李文",
          "hanzi": "你想做的事情很多啊！",
          "vi": "Cậu muốn làm nhiều việc thật đấy!"
        },
        {
          "speaker": "白家月",
          "hanzi": "是啊，你看，我还在网上买好颐和园的门票了呢。",
          "vi": "Ừ, xem này, mình còn mua sẵn vé Di Hòa Viên trên mạng rồi."
        },
        {
          "speaker": "李文",
          "hanzi": "我的高中同学就在颐和园上班，可以让他给你好好介绍介绍。",
          "vi": "Bạn cấp ba của mình làm ở Di Hòa Viên, có thể nhờ cậu ấy giới thiệu kỹ cho cậu."
        },
        {
          "speaker": "白家月",
          "hanzi": "太好了！出门旅游，多个朋友多条路。",
          "vi": "Tuyệt quá! Đi du lịch, thêm một người bạn là thêm một con đường."
        }
      ]
    },
    {
      "lesson": 15,
      "text_no": 3,
      "type": "dialogue",
      "setting": "在咖啡店，李文和白家月在聊天儿。",
      "lines": [
        {
          "speaker": "白家月",
          "hanzi": "李文，你有一年没回国了吧？",
          "vi": "Lý Văn, cậu cả năm chưa về nước rồi nhỉ?"
        },
        {
          "speaker": "李文",
          "hanzi": "不到一年。我六月的时候回去了一次。",
          "vi": "Chưa tới một năm. Tháng Sáu mình có về một lần."
        },
        {
          "speaker": "白家月",
          "hanzi": "我怎么忘了？还是我送你去的机场呢。",
          "vi": "Sao mình lại quên nhỉ? Chính mình tiễn cậu ra sân bay cơ mà."
        },
        {
          "speaker": "李文",
          "hanzi": "是啊。",
          "vi": "Đúng thế."
        },
        {
          "speaker": "白家月",
          "hanzi": "我记得你那次的机票很便宜。",
          "vi": "Mình nhớ vé máy bay lần đó của cậu rẻ lắm."
        },
        {
          "speaker": "李文",
          "hanzi": "没错，可能因为那个时候去北京的人不多吧。",
          "vi": "Đúng rồi, chắc do lúc đó không nhiều người đi Bắc Kinh."
        },
        {
          "speaker": "白家月",
          "hanzi": "这次的机票虽然有点儿贵，但想到就要飞北京了，我还是很高兴的。",
          "vi": "Vé lần này tuy hơi đắt, nhưng nghĩ đến sắp bay đi Bắc Kinh là mình vẫn thấy vui lắm."
        }
      ]
    },
    {
      "lesson": 15,
      "text_no": 4,
      "type": "passage",
      "setting": "在房间，李文在写日记。",
      "hanzi": "我六月的时候回过一次北京，现在有半年多没回去了，我有点儿想家。就要过年了，我要回家过年。家月这次也要去北京，我们都是星期五的飞机。家月说我们好像小鸟，一起飞到北京，再一起飞回这里。",
      "vi": "Tháng Sáu mình có về Bắc Kinh một lần, giờ đã hơn nửa năm chưa về, hơi nhớ nhà. Sắp đến Tết rồi, mình sẽ về nhà đón Tết. Lần này Gia Nguyệt cũng đi Bắc Kinh, tụi mình cùng chuyến bay thứ Sáu. Gia Nguyệt bảo chúng mình giống như chim nhỏ, cùng bay đến Bắc Kinh rồi lại cùng bay về đây."
    }
  ],
  "3": [
    {
      "lesson": 1,
      "text_no": 1,
      "type": "dialogue",
      "setting": "刘明和王一雪在看照片聊天儿。",
      "lines": [
        {
          "speaker": "刘明",
          "hanzi": "那是杨同乐吗？他怎么跟白家月在一起？",
          "vi": "Kia có phải Dương Đồng Lạc không? Sao cậu ấy lại đi cùng Bạch Gia Nguyệt?"
        },
        {
          "speaker": "王一雪",
          "hanzi": "那不是杨同乐，那是李文，他是白家月的好朋友。",
          "vi": "Đó không phải Dương Đồng Lạc, là Lý Văn, bạn thân của Bạch Gia Nguyệt đấy."
        },
        {
          "speaker": "刘明",
          "hanzi": "哦，我还以为是同乐呢。他们看上去有点儿像。",
          "vi": "Ồ, anh cứ tưởng Đồng Lạc cơ. Trông họ hơi giống nhau."
        },
        {
          "speaker": "王一雪",
          "hanzi": "是有点儿像，不过他比同乐高，身高有一米八。",
          "vi": "Cũng hơi giống thật, nhưng cậu ấy cao hơn Đồng Lạc, cao một mét tám."
        }
      ]
    },
    {
      "lesson": 1,
      "text_no": 2,
      "type": "dialogue",
      "setting": "在机场，白家月的行李没找到。",
      "lines": [
        {
          "speaker": "白家月",
          "hanzi": "我的行李怎么还没出来？是不是丢了？",
          "vi": "Sao hành lý của mình vẫn chưa ra? Có phải bị mất rồi không?"
        },
        {
          "speaker": "李文",
          "hanzi": "你的箱子是什么样的？",
          "vi": "Va-li của cậu trông như thế nào?"
        },
        {
          "speaker": "白家月",
          "hanzi": "是一个黑色的箱子，上面写着我的名字和电话号码。",
          "vi": "Là một chiếc va-li màu đen, bên trên có ghi tên và số điện thoại của mình."
        },
        {
          "speaker": "李文",
          "hanzi": "别着急，我们拿着护照和机票去服务台问问吧。",
          "vi": "Đừng lo lắng, mình cầm hộ chiếu và vé máy bay ra quầy dịch vụ hỏi thử xem."
        }
      ]
    },
    {
      "lesson": 2,
      "text_no": 1,
      "type": "dialogue",
      "setting": "在饭馆，王一雪请白家月和李文吃饭。",
      "lines": [
        {
          "speaker": "王一雪",
          "hanzi": "家月、李文，你们看看菜单，想吃点儿什么？",
          "vi": "Gia Nguyệt, Lý Văn, các em xem thực đơn đi, muốn ăn chút gì?"
        },
        {
          "speaker": "白家月",
          "hanzi": "飞了这么远，现在还真是又饿又渴。",
          "vi": "Bay xa như vậy, giờ đúng là vừa đói vừa khát."
        },
        {
          "speaker": "王一雪",
          "hanzi": "那多点点儿，别客气。你们喝什么饮料？",
          "vi": "Vậy gọi nhiều chút đi, đừng khách sáo. Các em uống gì?"
        },
        {
          "speaker": "白家月",
          "hanzi": "好久没喝中国茶，也好久没吃饺子了，我想点绿茶和饺子。",
          "vi": "Lâu lắm rồi chưa uống trà Trung Quốc và ăn sủi cảo, em muốn gọi trà xanh và sủi cảo."
        }
      ]
    },
    {
      "lesson": 3,
      "text_no": 1,
      "type": "dialogue",
      "setting": "在家里，王一雪和刘明在商量搬家。",
      "lines": [
        {
          "speaker": "王一雪",
          "hanzi": "小雪的初中离家有点儿远，咱们换一个近点儿的房子吧。",
          "vi": "Trường cấp hai của Tiểu Tuyết cách nhà hơi xa, mình đổi sang căn nhà gần hơn đi."
        },
        {
          "speaker": "刘明",
          "hanzi": "好啊，我上网查查。你觉得这个小区怎么样？",
          "vi": "Được đấy, để anh lên mạng tra thử. Em thấy khu dân cư này thế nào?"
        },
        {
          "speaker": "王一雪",
          "hanzi": "这个小区环境挺好的，离地铁站还不远。",
          "vi": "Môi trường khu này khá tốt, lại không xa ga tàu điện ngầm."
        }
      ]
    },
    {
      "lesson": 4,
      "text_no": 1,
      "type": "dialogue",
      "setting": "杨同乐和王一飞在商量假期旅游。",
      "lines": [
        {
          "speaker": "杨同乐",
          "hanzi": "这个假期咱们去哪儿玩玩吧。你喜欢海，咱们去海边怎么样？",
          "vi": "Kỳ nghỉ này mình đi đâu chơi đi. Em thích biển, mình ra biển nhé?"
        },
        {
          "speaker": "王一飞",
          "hanzi": "现在去海边有点儿冷。",
          "vi": "Giờ đi biển hơi lạnh anh ạ."
        },
        {
          "speaker": "杨同乐",
          "hanzi": "那咱们去草原吧，草原一点儿也不冷。",
          "vi": "Vậy mình đi thảo nguyên đi, thảo nguyên chẳng lạnh chút nào."
        }
      ]
    },
    {
      "lesson": 5,
      "text_no": 1,
      "type": "dialogue",
      "setting": "白家月和李文在聊天儿。",
      "lines": [
        {
          "speaker": "白家月",
          "hanzi": "这个星期总是阴天，今天终于晴了。",
          "vi": "Tuần này trời cứ âm u suốt, hôm nay cuối cùng cũng nắng."
        },
        {
          "speaker": "李文",
          "hanzi": "今天天气很好，我们去爬山怎么样？",
          "vi": "Hôm nay thời tiết đẹp lắm, mình đi leo núi nhé?"
        },
        {
          "speaker": "白家月",
          "hanzi": "这个主意好！又能锻炼身体，又能照好看的照片。",
          "vi": "Ý kiến hay đấy! Vừa rèn luyện sức khỏe, vừa chụp được ảnh đẹp."
        }
      ]
    },
    {
      "lesson": 6,
      "text_no": 1,
      "type": "dialogue",
      "setting": "李文和白家月在买高铁票。",
      "lines": [
        {
          "speaker": "李文",
          "hanzi": "家月，该买去上海的票了。你打算怎么去？",
          "vi": "Gia Nguyệt, đến lúc mua vé đi Thượng Hải rồi. Cậu định đi bằng gì?"
        },
        {
          "speaker": "白家月",
          "hanzi": "我没坐过高铁，我们坐高铁去怎么样？",
          "vi": "Mình chưa đi tàu cao tốc bao giờ, tụi mình đi tàu cao tốc nhé?"
        },
        {
          "speaker": "李文",
          "hanzi": "行！高铁又快又舒服，你一定会喜欢的。",
          "vi": "Được! Tàu cao tốc vừa nhanh vừa thoải mái, cậu chắc chắn sẽ thích."
        }
      ]
    },
    {
      "lesson": 7,
      "text_no": 2,
      "type": "dialogue",
      "setting": "在商场，王一雪和刘明在买衣服。",
      "lines": [
        {
          "speaker": "王一雪",
          "hanzi": "你看我穿这条黄色的短裤好看吗？",
          "vi": "Anh xem em mặc chiếc quần đùi màu vàng này có đẹp không?"
        },
        {
          "speaker": "刘明",
          "hanzi": "大小合适，但我觉得那条裙子比短裤更好看。",
          "vi": "Kích cỡ vừa đấy, nhưng anh thấy chiếc váy kia đẹp hơn quần đùi."
        },
        {
          "speaker": "王一雪",
          "hanzi": "那条裙子比短裤贵一点儿。",
          "vi": "Chiếc váy kia đắt hơn quần đùi một chút."
        }
      ]
    },
    {
      "lesson": 8,
      "text_no": 1,
      "type": "dialogue",
      "setting": "在体育馆，李文遇到了陈天中。",
      "lines": [
        {
          "speaker": "李文",
          "hanzi": "天中，最近常看见你来体育馆。",
          "vi": "Thiên Trung, gần đây hay thấy cậu đến nhà thi đấu nhé."
        },
        {
          "speaker": "陈天中",
          "hanzi": "我每天下午都来这儿跑一个小时步。",
          "vi": "Chiều nào mình cũng đến đây chạy bộ một tiếng."
        },
        {
          "speaker": "李文",
          "hanzi": "你的运动习惯真不错。",
          "vi": "Thói quen vận động của cậu tốt thật đấy."
        }
      ]
    },
    {
      "lesson": 9,
      "text_no": 1,
      "type": "dialogue",
      "setting": "在校园里，李文和白家月在聊运动会。",
      "lines": [
        {
          "speaker": "李文",
          "hanzi": "对不起，我昨天忘了还你校园卡了。",
          "vi": "Xin lỗi, hôm qua mình quên trả thẻ trường cho cậu."
        },
        {
          "speaker": "白家月",
          "hanzi": "没关系。听说你们为了运动会每天都在练球？",
          "vi": "Không sao đâu. Nghe nói các cậu ngày nào cũng tập bóng để chuẩn bị hội thao à?"
        },
        {
          "speaker": "李文",
          "hanzi": "是啊，你打算参加什么比赛？",
          "vi": "Đúng rồi, cậu định tham gia môn thi nào?"
        }
      ]
    },
    {
      "lesson": 10,
      "text_no": 1,
      "type": "dialogue",
      "setting": "刘小雪和同学在聊学习方法。",
      "lines": [
        {
          "speaker": "同学",
          "hanzi": "你的数学越来越好，能介绍一下学习方法吗？",
          "vi": "Môn Toán của cậu càng ngày càng giỏi, giới thiệu cách học được không?"
        },
        {
          "speaker": "刘小雪",
          "hanzi": "没什么特别的，就是上课认真听讲，认真记笔记。",
          "vi": "Chẳng có gì đặc biệt đâu, chỉ là trên lớp chăm chú nghe giảng và ghi chép cẩn thận thôi."
        }
      ]
    },
    {
      "lesson": 11,
      "text_no": 2,
      "type": "dialogue",
      "setting": "在办公室里，王一雪和杨同乐在调试电脑。",
      "lines": [
        {
          "speaker": "王一雪",
          "hanzi": "电脑接好了吗？",
          "vi": "Máy tính cắm xong chưa?"
        },
        {
          "speaker": "杨同乐",
          "hanzi": "已经接好了，您开机看看有没有问题。",
          "vi": "Cắm xong rồi ạ, chị bật máy xem có vấn đề gì không."
        },
        {
          "speaker": "王一雪",
          "hanzi": "现在什么都看不见。",
          "vi": "Hiện tại chẳng nhìn thấy gì cả."
        },
        {
          "speaker": "杨同乐",
          "hanzi": "我检查一下哪里出问题了，您再试一下。",
          "vi": "Để em kiểm tra xem lỗi ở đâu, chị thử lại lần nữa nhé."
        },
        {
          "speaker": "王一雪",
          "hanzi": "看见了，但是听不见声音。",
          "vi": "Thấy rồi, nhưng không nghe thấy âm thanh."
        },
        {
          "speaker": "杨同乐",
          "hanzi": "看来我没办法解决这个问题，只能找别人来帮帮忙了。",
          "vi": "Xem ra em không giải quyết được vấn đề này, đành nhờ người khác giúp thôi."
        }
      ]
    },
    {
      "lesson": 11,
      "text_no": 3,
      "type": "dialogue",
      "setting": "在办公室里，王一雪跟杨同乐在聊天儿。",
      "lines": [
        {
          "speaker": "王一雪",
          "hanzi": "同乐，你看见老张了吗？",
          "vi": "Đồng Lạc, cậu có thấy anh Trương không?"
        },
        {
          "speaker": "杨同乐",
          "hanzi": "老张没来。他说家里有点儿事，所以请假了。",
          "vi": "Anh Trương không đến. Anh ấy bảo nhà có chút việc nên xin nghỉ phép rồi."
        },
        {
          "speaker": "王一雪",
          "hanzi": "好几个同事都休假了，开会前这么多工作我怕干不完。",
          "vi": "Mấy đồng nghiệp đều nghỉ phép cả, trước khi họp nhiều việc thế này chị sợ làm không xong."
        },
        {
          "speaker": "杨同乐",
          "hanzi": "您没看到邮件吗？经理还没回来呢，下周才能开会。",
          "vi": "Chị chưa xem email à? Giám đốc chưa về nên tuần sau mới họp."
        }
      ]
    },
    {
      "lesson": 12,
      "text_no": 1,
      "type": "dialogue",
      "setting": "在街上，王一飞和白家月边走边聊。",
      "lines": [
        {
          "speaker": "白家月",
          "hanzi": "王老师，您看，这条街上的树都开花了。",
          "vi": "Cô Vương xem kìa, cây trên con phố này đều nở hoa cả rồi."
        },
        {
          "speaker": "王一飞",
          "hanzi": "上周我去公园坐船了，公园里的花也开了。",
          "vi": "Tuần trước cô đi công viên chèo thuyền, hoa trong công viên cũng nở rồi."
        },
        {
          "speaker": "白家月",
          "hanzi": "天气这么好，下午我也想去公园坐船。",
          "vi": "Thời tiết đẹp thế này, chiều nay em cũng muốn đi công viên chèo thuyền."
        },
        {
          "speaker": "王一飞",
          "hanzi": "我今天下午有课，不能去太远的地方。",
          "vi": "Chiều nay cô có tiết, không đi xa quá được."
        }
      ]
    },
    {
      "lesson": 12,
      "text_no": 2,
      "type": "dialogue",
      "setting": "在街上，王一飞和白家月一起散步。",
      "lines": [
        {
          "speaker": "白家月",
          "hanzi": "刚才还是大晴天呢，怎么突然就刮起风来了？",
          "vi": "Vừa nãy trời còn nắng to mà, sao tự nhiên lại nổi gió thế?"
        },
        {
          "speaker": "王一飞",
          "hanzi": "好像新闻里说今天有雨。",
          "vi": "Hình như tin tức nói hôm nay có mưa."
        },
        {
          "speaker": "白家月",
          "hanzi": "啊？我每天书包里都放着雨伞，就今天没带。",
          "vi": "Ơ? Ngày nào trong cặp em cũng để ô, đúng hôm nay lại không mang."
        }
      ]
    },
    {
      "lesson": 13,
      "text_no": 1,
      "type": "dialogue",
      "setting": "在饭馆，杨同乐请同事吃饭。",
      "lines": [
        {
          "speaker": "杨同乐",
          "hanzi": "今天我请客，你们想吃什么就点什么！",
          "vi": "Hôm nay em mời, mọi người muốn ăn gì cứ gọi!"
        },
        {
          "speaker": "王一雪",
          "hanzi": "那我就不客气了。听说这家饭馆的鱼做得很特别？",
          "vi": "Vậy chị không khách sáo đâu. Nghe nói món cá quán này làm đặc biệt lắm à?"
        },
        {
          "speaker": "杨同乐",
          "hanzi": "对，南方菜跟你们北方菜的做法不同。",
          "vi": "Đúng rồi, cách nấu món miền Nam khác với miền Bắc của chị."
        }
      ]
    },
    {
      "lesson": 14,
      "text_no": 1,
      "type": "dialogue",
      "setting": "在校园餐厅，李文和白家月在聊天儿。",
      "lines": [
        {
          "speaker": "李文",
          "hanzi": "我借的这本词典最好今天还，但是我没时间去。",
          "vi": "Quyển từ điển mình mượn tốt nhất hôm nay nên trả, nhưng mình không có thời gian đi."
        },
        {
          "speaker": "白家月",
          "hanzi": "下午我只有两节课，可以帮你去图书馆还书。",
          "vi": "Chiều nay mình chỉ có hai tiết, có thể giúp cậu ra thư viện trả sách."
        }
      ]
    },
    {
      "lesson": 15,
      "text_no": 1,
      "type": "dialogue",
      "setting": "在办公室里，王一雪和杨同乐在聊天儿。",
      "lines": [
        {
          "speaker": "杨同乐",
          "hanzi": "您搬到蓝天小区一段时间了，觉得怎么样？",
          "vi": "Chị chuyển đến khu Lam Thiên một thời gian rồi, thấy thế nào?"
        },
        {
          "speaker": "王一雪",
          "hanzi": "小区环境挺好的，附近买东西也很方便，过马路就是超市。",
          "vi": "Môi trường khu này khá tốt, xung quanh mua đồ cũng tiện, qua đường là siêu thị."
        }
      ]
    },
    {
      "lesson": 16,
      "text_no": 2,
      "type": "dialogue",
      "setting": "在动物园，王一雪和孩子们边走边聊。",
      "lines": [
        {
          "speaker": "刘小明",
          "hanzi": "妈妈，大熊猫这个名字很奇怪，它们跟猫有什么关系？",
          "vi": "Mẹ ơi, tên gấu trúc kỳ lạ quá, chúng có quan hệ gì với mèo ạ?"
        },
        {
          "speaker": "王一雪",
          "hanzi": "它们跟猫没什么关系，其实应该叫大猫熊。",
          "vi": "Chúng chẳng liên quan gì đến mèo đâu, thực ra phải gọi là đại miêu hùng."
        }
      ]
    },
    {
      "lesson": 17,
      "text_no": 1,
      "type": "dialogue",
      "setting": "在教学楼里，刘小雪和同学边走边聊。",
      "lines": [
        {
          "speaker": "刘小雪",
          "hanzi": "别再向前走了，李老师的办公室已经到了。",
          "vi": "Đừng đi tiếp nữa, đến văn phòng cô Lý rồi."
        },
        {
          "speaker": "同学",
          "hanzi": "你进去吧，我在楼梯那儿等你。我害怕见李老师。",
          "vi": "Cậu vào đi, mình đợi cậu ở cầu thang. Mình sợ gặp cô Lý lắm."
        }
      ]
    },
    {
      "lesson": 18,
      "text_no": 1,
      "type": "dialogue",
      "setting": "在飞机上，白家月和李文在聊天儿。",
      "lines": [
        {
          "speaker": "白家月",
          "hanzi": "我要在中国过年，真开心。",
          "vi": "Mình sắp được đón Tết ở Trung Quốc, vui quá đi."
        },
        {
          "speaker": "李文",
          "hanzi": "第一次请外国朋友来家里过春节，我也很高兴。",
          "vi": "Lần đầu mời bạn nước ngoài về nhà đón Tết, mình cũng rất vui."
        }
      ]
    }
  ],
  "4": [
    {
      "lesson": 1,
      "text_no": 1,
      "type": "dialogue",
      "setting": "在学院办公室，白家月和陈天中在办理入学手续。",
      "lines": [
        {
          "speaker": "老师",
          "hanzi": "你们好，欢迎来到中国留学！请把护照、签证和入学通知书给我。",
          "vi": "Chào các em, chào mừng đến Trung Quốc du học! Đưa cô hộ chiếu, visa và giấy báo nhập học nhé."
        },
        {
          "speaker": "白家月",
          "hanzi": "好的。这是我们的证件和材料。",
          "vi": "Vâng ạ. Đây là giấy tờ và tài liệu của chúng em."
        },
        {
          "speaker": "老师",
          "hanzi": "办好了，这是你们的学生证，下周一开始上课。你们以后有任何问题都可以来找我。",
          "vi": "Làm xong rồi, đây là thẻ sinh viên của các em, thứ Hai tuần sau bắt đầu học. Sau này có bất kỳ vấn đề gì đều có thể tìm cô."
        }
      ]
    },
    {
      "lesson": 2,
      "text_no": 1,
      "type": "dialogue",
      "setting": "白家月想租房，李文陪白家月去看房。",
      "lines": [
        {
          "speaker": "房东",
          "hanzi": "请进！这个房子有两个房间，那个大房间出租，房租每月5500元。",
          "vi": "Mời vào! Căn này có hai phòng, phòng lớn kia cho thuê, tiền thuê mỗi tháng 5500 tệ."
        },
        {
          "speaker": "白家月",
          "hanzi": "嗯，这个房间真不小，还挺亮。小区离我们学校也不远。",
          "vi": "Ừm, phòng này đúng là không nhỏ, lại khá sáng sủa. Khu này cách trường mình cũng không xa."
        }
      ]
    },
    {
      "lesson": 3,
      "text_no": 2,
      "type": "dialogue",
      "setting": "白家月和陈天中在学校食堂聊天儿。",
      "lines": [
        {
          "speaker": "陈天中",
          "hanzi": "李文帮我下载了微信和支付宝，教我用手机进行支付。",
          "vi": "Lý Văn giúp mình tải WeChat và Alipay, dạy mình thanh toán bằng điện thoại."
        },
        {
          "speaker": "白家月",
          "hanzi": "现在我不仅会扫码结账，还会用手机在网上购物了。",
          "vi": "Giờ mình không những biết quét mã tính tiền mà còn biết mua hàng online trên điện thoại rồi."
        }
      ]
    },
    {
      "lesson": 4,
      "text_no": 1,
      "type": "dialogue",
      "setting": "在地铁站，陈天中准备买票进站。",
      "lines": [
        {
          "speaker": "陈天中",
          "hanzi": "啊，我的手机停机了！我忘了交电话费，买不了地铁票了。",
          "vi": "Ôi, điện thoại mình bị khóa chiều gọi rồi! Quên nộp tiền điện thoại nên không mua được vé tàu điện ngầm."
        },
        {
          "speaker": "路人",
          "hanzi": "你要去哪儿？我帮你买张票。别客气，很高兴能帮到你。",
          "vi": "Bạn định đi đâu? Tôi mua giúp bạn một vé. Đừng khách sáo, rất vui được giúp bạn."
        }
      ]
    },
    {
      "lesson": 5,
      "text_no": 1,
      "type": "dialogue",
      "setting": "在刘明和王一雪家，请白家月和李文吃饭。",
      "lines": [
        {
          "speaker": "刘明",
          "hanzi": "家月，你来中国至少两个月了，习惯吃中餐了吗？",
          "vi": "Gia Nguyệt, em đến Trung Quốc ít nhất hai tháng rồi, đã quen ăn món Trung chưa?"
        },
        {
          "speaker": "白家月",
          "hanzi": "习惯了，而且我很喜欢吃中国菜。",
          "vi": "Quen rồi ạ, hơn nữa em rất thích ăn món Trung Quốc."
        }
      ]
    },
    {
      "lesson": 6,
      "text_no": 1,
      "type": "dialogue",
      "setting": "白家月生病了，给李文打电话。",
      "lines": [
        {
          "speaker": "白家月",
          "hanzi": "喂，李文，我身体不舒服，还发烧，一直咳嗽。",
          "vi": "A lô Lý Văn, mình thấy trong người không khỏe, còn sốt và ho suốt nữa."
        },
        {
          "speaker": "李文",
          "hanzi": "没关系，我陪你一起去医院，还能帮你翻译。",
          "vi": "Không sao, mình đi bệnh viện cùng cậu, còn có thể giúp cậu phiên dịch."
        }
      ]
    },
    {
      "lesson": 11,
      "text_no": 1,
      "type": "dialogue",
      "setting": "李文和白家月在公园里散步聊天儿。",
      "lines": [
        {
          "speaker": "白家月",
          "hanzi": "这里的老年人真不少，他们的生活真丰富，让人羡慕。",
          "vi": "Người cao tuổi ở đây thật không ít, cuộc sống của họ thật phong phú, khiến người ta ngưỡng mộ."
        },
        {
          "speaker": "李文",
          "hanzi": "是的。有些人即使年龄大了，也坚持去老年班学习。",
          "vi": "Đúng vậy. Có người dù lớn tuổi rồi vẫn kiên trì đi học lớp người cao tuổi."
        }
      ]
    },
    {
      "lesson": 15,
      "text_no": 1,
      "type": "dialogue",
      "setting": "李文来到陈天中的学校，跟他边走边聊。",
      "lines": [
        {
          "speaker": "李文",
          "hanzi": "我最近去一家医药公司应聘了，他们正在招聘实习生。",
          "vi": "Gần đây mình vừa đi ứng tuyển ở một công ty y dược, họ đang tuyển thực tập sinh."
        },
        {
          "speaker": "陈天中",
          "hanzi": "那现在有结果了吗？",
          "vi": "Vậy giờ có kết quả chưa?"
        }
      ]
    },
    {
      "lesson": 18,
      "text_no": 1,
      "type": "dialogue",
      "setting": "安妮骑共享单车到白家月和陈天中的学校。",
      "lines": [
        {
          "speaker": "安妮",
          "hanzi": "我先坐的公交车，然后骑共享单车过来的。",
          "vi": "Mình đi xe buýt trước, sau đó đạp xe đạp công cộng tới đây."
        },
        {
          "speaker": "陈天中",
          "hanzi": "对着二维码扫一下，在App上完成注册就可以了。",
          "vi": "Hướng về phía mã QR quét một cái, hoàn thành đăng ký trên App là được."
        }
      ]
    },
    {
      "lesson": 20,
      "text_no": 1,
      "type": "dialogue",
      "setting": "白家月、安妮和陈天中坐动车去杭州、苏州游玩。",
      "lines": [
        {
          "speaker": "安妮",
          "hanzi": "终于上车了，刚刚路上堵车，差点儿晚了。",
          "vi": "Cuối cùng cũng lên tàu rồi, vừa nãy trên đường kẹt xe, suýt nữa thì trễ."
        },
        {
          "speaker": "白家月",
          "hanzi": "中国太大了！真是看也看不完啊。",
          "vi": "Trung Quốc rộng lớn quá! Đúng là xem mãi cũng không hết."
        }
      ]
    }
  ]
};

export const HSK_EXERCISES = {
  "1": [
    {
      "lesson": 3,
      "type": "fill_blank",
      "q": "你工作忙____？",
      "options": [
        "哪",
        "吗",
        "谁",
        "中国人",
        "想"
      ],
      "answer": "吗"
    },
    {
      "lesson": 3,
      "type": "fill_blank",
      "q": "我很____你们。",
      "options": [
        "哪",
        "吗",
        "谁",
        "中国人",
        "想"
      ],
      "answer": "想"
    },
    {
      "lesson": 3,
      "type": "fill_blank",
      "q": "白家月：你是____国人？",
      "options": [
        "哪",
        "吗",
        "谁",
        "中国人",
        "想"
      ],
      "answer": "哪"
    },
    {
      "lesson": 3,
      "type": "fill_blank",
      "q": "李文：我是____。",
      "options": [
        "哪",
        "吗",
        "谁",
        "中国人",
        "想"
      ],
      "answer": "中国人"
    },
    {
      "lesson": 3,
      "type": "fill_blank",
      "q": "白家月：她是____？ 安妮：她是陈天中的女朋友。",
      "options": [
        "哪",
        "吗",
        "谁",
        "中国人",
        "想"
      ],
      "answer": "谁"
    },
    {
      "lesson": 4,
      "type": "fill_blank",
      "q": "王一飞老师有____个学生。",
      "options": [
        "呢",
        "二十",
        "没",
        "口",
        "大"
      ],
      "answer": "二十"
    },
    {
      "lesson": 4,
      "type": "fill_blank",
      "q": "杨同乐家有四____人。",
      "options": [
        "呢",
        "二十",
        "没",
        "口",
        "大"
      ],
      "answer": "口"
    },
    {
      "lesson": 4,
      "type": "fill_blank",
      "q": "王一雪：我有两个孩子，你____？",
      "options": [
        "呢",
        "二十",
        "没",
        "口",
        "大"
      ],
      "answer": "呢"
    },
    {
      "lesson": 4,
      "type": "fill_blank",
      "q": "杨同乐：我____孩子。",
      "options": [
        "呢",
        "二十",
        "没",
        "口",
        "大"
      ],
      "answer": "没"
    },
    {
      "lesson": 4,
      "type": "fill_blank",
      "q": "杨同乐：您女儿今年多____？",
      "options": [
        "呢",
        "二十",
        "没",
        "口",
        "大"
      ],
      "answer": "大"
    },
    {
      "lesson": 5,
      "type": "fill_blank",
      "q": "今天____。",
      "options": [
        "菜",
        "喜欢",
        "6月22号",
        "新",
        "真"
      ],
      "answer": "6月22号"
    },
    {
      "lesson": 5,
      "type": "fill_blank",
      "q": "杨同乐有一个____电脑。",
      "options": [
        "菜",
        "喜欢",
        "6月22号",
        "新",
        "真"
      ],
      "answer": "新"
    },
    {
      "lesson": 5,
      "type": "fill_blank",
      "q": "王一雪：你会做这两个____吗？",
      "options": [
        "菜",
        "喜欢",
        "6月22号",
        "新",
        "真"
      ],
      "answer": "菜"
    },
    {
      "lesson": 5,
      "type": "fill_blank",
      "q": "王一雪：你的电脑____好看！",
      "options": [
        "菜",
        "喜欢",
        "6月22号",
        "新",
        "真"
      ],
      "answer": "真"
    },
    {
      "lesson": 5,
      "type": "fill_blank",
      "q": "杨同乐：我也很____它。",
      "options": [
        "菜",
        "喜欢",
        "6月22号",
        "新",
        "真"
      ],
      "answer": "喜欢"
    },
    {
      "lesson": 6,
      "type": "fill_blank",
      "q": "我想____超市买牛奶。",
      "options": [
        "多少",
        "买",
        "米饭",
        "坐",
        "去"
      ],
      "answer": "去"
    },
    {
      "lesson": 6,
      "type": "fill_blank",
      "q": "我想去超市____牛奶。",
      "options": [
        "多少",
        "买",
        "米饭",
        "坐",
        "去"
      ],
      "answer": "买"
    },
    {
      "lesson": 6,
      "type": "fill_blank",
      "q": "我们____出租车去西安饭店吃晚饭。",
      "options": [
        "多少",
        "买",
        "米饭",
        "坐",
        "去"
      ],
      "answer": "坐"
    },
    {
      "lesson": 6,
      "type": "fill_blank",
      "q": "妈妈：你想吃什么？ 孩子：我想吃____。",
      "options": [
        "多少",
        "买",
        "米饭",
        "坐",
        "去"
      ],
      "answer": "米饭"
    },
    {
      "lesson": 6,
      "type": "fill_blank",
      "q": "老师：你的手机号是____？",
      "options": [
        "多少",
        "买",
        "米饭",
        "坐",
        "去"
      ],
      "answer": "多少"
    },
    {
      "lesson": 7,
      "type": "fill_blank",
      "q": "她星期天没有____。",
      "options": [
        "医院",
        "十二点半",
        "课",
        "现在",
        "见"
      ],
      "answer": "课"
    },
    {
      "lesson": 7,
      "type": "fill_blank",
      "q": "我们中午____下课，下午两点见吧。",
      "options": [
        "医院",
        "十二点半",
        "课",
        "现在",
        "见"
      ],
      "answer": "十二点半"
    },
    {
      "lesson": 7,
      "type": "fill_blank",
      "q": "我们下午两点____吧。",
      "options": [
        "医院",
        "十二点半",
        "课",
        "现在",
        "见"
      ],
      "answer": "见"
    },
    {
      "lesson": 7,
      "type": "fill_blank",
      "q": "白家月：对不起，我____有事呢，你去吧。",
      "options": [
        "医院",
        "十二点半",
        "课",
        "现在",
        "见"
      ],
      "answer": "现在"
    },
    {
      "lesson": 7,
      "type": "fill_blank",
      "q": "王一雪：你今天晚上几点去____上班？",
      "options": [
        "医院",
        "十二点半",
        "课",
        "现在",
        "见"
      ],
      "answer": "医院"
    },
    {
      "lesson": 8,
      "type": "fill_blank",
      "q": "胡医生的爸爸____医院工作。",
      "options": [
        "哪儿",
        "在",
        "桌子",
        "书店",
        "能"
      ],
      "answer": "在"
    },
    {
      "lesson": 8,
      "type": "fill_blank",
      "q": "我下午两点____到学校。",
      "options": [
        "哪儿",
        "在",
        "桌子",
        "书店",
        "能"
      ],
      "answer": "能"
    },
    {
      "lesson": 8,
      "type": "fill_blank",
      "q": "陈天中：小猫在____呢？",
      "options": [
        "哪儿",
        "在",
        "桌子",
        "书店",
        "能"
      ],
      "answer": "哪儿"
    },
    {
      "lesson": 8,
      "type": "fill_blank",
      "q": "白家月：小猫在____下。",
      "options": [
        "哪儿",
        "在",
        "桌子",
        "书店",
        "能"
      ],
      "answer": "桌子"
    },
    {
      "lesson": 8,
      "type": "fill_blank",
      "q": "白家月：我们去____，你去吗？",
      "options": [
        "哪儿",
        "在",
        "桌子",
        "书店",
        "能"
      ],
      "answer": "书店"
    },
    {
      "lesson": 9,
      "type": "fill_blank",
      "q": "____上有一只小猫。",
      "options": [
        "是",
        "好听",
        "在学校",
        "今天上午",
        "椅子"
      ],
      "answer": "椅子"
    },
    {
      "lesson": 9,
      "type": "fill_blank",
      "q": "她____在家里学习。",
      "options": [
        "是",
        "好听",
        "在学校",
        "今天上午",
        "椅子"
      ],
      "answer": "今天上午"
    },
    {
      "lesson": 9,
      "type": "fill_blank",
      "q": "王一雪：你唱歌很____！ 杨同乐：谢谢！",
      "options": [
        "是",
        "好听",
        "在学校",
        "今天上午",
        "椅子"
      ],
      "answer": "好听"
    },
    {
      "lesson": 9,
      "type": "fill_blank",
      "q": "安妮：我下午还____上课。",
      "options": [
        "是",
        "好听",
        "在学校",
        "今天上午",
        "椅子"
      ],
      "answer": "在学校"
    },
    {
      "lesson": 10,
      "type": "fill_blank",
      "q": "请问，这本书____钱？",
      "options": [
        "杯子",
        "怎么样",
        "多少",
        "这些",
        "块"
      ],
      "answer": "多少"
    },
    {
      "lesson": 10,
      "type": "fill_blank",
      "q": "这个____不便宜，六十五块钱一个。",
      "options": [
        "杯子",
        "怎么样",
        "多少",
        "这些",
        "块"
      ],
      "answer": "杯子"
    },
    {
      "lesson": 10,
      "type": "fill_blank",
      "q": "售货员：____苹果很好吃，你买一些吧。",
      "options": [
        "杯子",
        "怎么样",
        "多少",
        "这些",
        "块"
      ],
      "answer": "这些"
    },
    {
      "lesson": 10,
      "type": "fill_blank",
      "q": "安妮：这件衣服____？ 白家月：很好看。",
      "options": [
        "杯子",
        "怎么样",
        "多少",
        "这些",
        "块"
      ],
      "answer": "怎么样"
    },
    {
      "lesson": 11,
      "type": "fill_blank",
      "q": "你____超市？",
      "options": [
        "那里",
        "睡觉",
        "去不去",
        "要",
        "正在"
      ],
      "answer": "去不去"
    },
    {
      "lesson": 11,
      "type": "fill_blank",
      "q": "她没在看电视，____学习呢。",
      "options": [
        "那里",
        "睡觉",
        "去不去",
        "要",
        "正在"
      ],
      "answer": "正在"
    },
    {
      "lesson": 11,
      "type": "fill_blank",
      "q": "弟弟：姐姐，我们去____玩吧，好不好？",
      "options": [
        "那里",
        "睡觉",
        "去不去",
        "要",
        "正在"
      ],
      "answer": "那里"
    },
    {
      "lesson": 11,
      "type": "fill_blank",
      "q": "妈妈：爸爸在做什么？ 孩子：他在____呢。",
      "options": [
        "那里",
        "睡觉",
        "去不去",
        "要",
        "正在"
      ],
      "answer": "睡觉"
    },
    {
      "lesson": 12,
      "type": "fill_blank",
      "q": "外边正在下____，太冷了！",
      "options": [
        "怎么样",
        "雪",
        "了",
        "看",
        "太"
      ],
      "answer": "雪"
    },
    {
      "lesson": 12,
      "type": "fill_blank",
      "q": "他去公司工作____。",
      "options": [
        "怎么样",
        "雪",
        "了",
        "看",
        "太"
      ],
      "answer": "了"
    },
    {
      "lesson": 12,
      "type": "fill_blank",
      "q": "医生：你觉得____？ 杨同乐：我很冷。",
      "options": [
        "怎么样",
        "雪",
        "了",
        "看",
        "太"
      ],
      "answer": "怎么样"
    },
    {
      "lesson": 12,
      "type": "fill_blank",
      "q": "王一雪：你昨天去医院____病了吗？",
      "options": [
        "怎么样",
        "雪",
        "了",
        "看",
        "太"
      ],
      "answer": "看"
    },
    {
      "lesson": 13,
      "type": "fill_blank",
      "q": "请____我一杯热水。",
      "options": [
        "一下",
        "可以",
        "给",
        "问题",
        "要"
      ],
      "answer": "给"
    },
    {
      "lesson": 13,
      "type": "fill_blank",
      "q": "我们____一斤饺子。",
      "options": [
        "一下",
        "可以",
        "给",
        "问题",
        "要"
      ],
      "answer": "要"
    },
    {
      "lesson": 13,
      "type": "fill_blank",
      "q": "A：我____坐这儿吗？ B：没问题，请坐。",
      "options": [
        "一下",
        "可以",
        "给",
        "问题",
        "要"
      ],
      "answer": "可以"
    },
    {
      "lesson": 13,
      "type": "fill_blank",
      "q": "A：这个商店卖不卖手机？ B：你可以去问____。",
      "options": [
        "一下",
        "可以",
        "给",
        "问题",
        "要"
      ],
      "answer": "一下"
    },
    {
      "lesson": 14,
      "type": "fill_blank",
      "q": "我写____很多汉字。",
      "options": [
        "上学",
        "了",
        "都",
        "听见",
        "有的"
      ],
      "answer": "了"
    },
    {
      "lesson": 14,
      "type": "fill_blank",
      "q": "他没____老师说什么。",
      "options": [
        "上学",
        "了",
        "都",
        "听见",
        "有的"
      ],
      "answer": "听见"
    },
    {
      "lesson": 14,
      "type": "fill_blank",
      "q": "陈天中：我看了一本书，____人在睡觉。",
      "options": [
        "上学",
        "了",
        "都",
        "听见",
        "有的"
      ],
      "answer": "有的"
    },
    {
      "lesson": 14,
      "type": "fill_blank",
      "q": "刘明：明年____后，他们都忙了。",
      "options": [
        "上学",
        "了",
        "都",
        "听见",
        "有的"
      ],
      "answer": "上学"
    },
    {
      "lesson": 15,
      "type": "fill_blank",
      "q": "我的家人都____喝茶。",
      "options": [
        "爱",
        "时间",
        "早不早",
        "都",
        "飞机"
      ],
      "answer": "爱"
    },
    {
      "lesson": 15,
      "type": "fill_blank",
      "q": "陈天中：我们明天晚上六点到，你觉得____？",
      "options": [
        "爱",
        "时间",
        "早不早",
        "都",
        "飞机"
      ],
      "answer": "早不早"
    },
    {
      "lesson": 15,
      "type": "fill_blank",
      "q": "王一飞：她们想坐____去北京，你们呢？",
      "options": [
        "爱",
        "时间",
        "早不早",
        "都",
        "飞机"
      ],
      "answer": "飞机"
    },
    {
      "lesson": 15,
      "type": "fill_blank",
      "q": "陈天中：我们没有____，不能出去玩。",
      "options": [
        "爱",
        "时间",
        "早不早",
        "都",
        "飞机"
      ],
      "answer": "时间"
    }
  ],
  "2": [
    {
      "lesson": 1,
      "type": "fill_blank",
      "q": "我____去电影院看个电影。",
      "options": [
        "帮忙",
        "已经",
        "意思",
        "介绍",
        "有时"
      ],
      "answer": "有时"
    },
    {
      "lesson": 1,
      "type": "fill_blank",
      "q": "上课要多听、多说，你懂我的____吗？",
      "options": [
        "帮忙",
        "已经",
        "意思",
        "介绍",
        "有时"
      ],
      "answer": "意思"
    },
    {
      "lesson": 1,
      "type": "fill_blank",
      "q": "我很喜欢北京，这____是我第三次来北京了。",
      "options": [
        "帮忙",
        "已经",
        "意思",
        "介绍",
        "有时"
      ],
      "answer": "已经"
    },
    {
      "lesson": 1,
      "type": "fill_blank",
      "q": "A：安妮，我给你____一下，这是我的中国朋友李文。",
      "options": [
        "帮忙",
        "已经",
        "意思",
        "介绍",
        "有时"
      ],
      "answer": "介绍"
    },
    {
      "lesson": 1,
      "type": "fill_blank",
      "q": "B：那你找个人来____吧。",
      "options": [
        "帮忙",
        "已经",
        "意思",
        "介绍",
        "有时"
      ],
      "answer": "帮忙"
    },
    {
      "lesson": 2,
      "type": "fill_blank",
      "q": "你家太远了，我们是____过来的。",
      "options": [
        "但",
        "间",
        "车站",
        "打车",
        "过来"
      ],
      "answer": "打车"
    },
    {
      "lesson": 2,
      "type": "fill_blank",
      "q": "那是一____大教室，我们明天要去那儿上课。",
      "options": [
        "但",
        "间",
        "车站",
        "打车",
        "过来"
      ],
      "answer": "间"
    },
    {
      "lesson": 2,
      "type": "fill_blank",
      "q": "李文让我去接他的朋友，____我太忙了，没时间。",
      "options": [
        "但",
        "间",
        "车站",
        "打车",
        "过来"
      ],
      "answer": "但"
    },
    {
      "lesson": 2,
      "type": "fill_blank",
      "q": "A：请问，去北京大学的____在哪儿？",
      "options": [
        "但",
        "间",
        "车站",
        "打车",
        "过来"
      ],
      "answer": "车站"
    },
    {
      "lesson": 2,
      "type": "fill_blank",
      "q": "A：家月，我想请你____帮个忙，你有时间吗？",
      "options": [
        "但",
        "间",
        "车站",
        "打车",
        "过来"
      ],
      "answer": "过来"
    },
    {
      "lesson": 3,
      "type": "fill_blank",
      "q": "已经下班了，你为什么还不____？",
      "options": [
        "一起",
        "送",
        "回去",
        "拿",
        "累"
      ],
      "answer": "回去"
    },
    {
      "lesson": 3,
      "type": "fill_blank",
      "q": "他每天早上都____女朋友去上班。",
      "options": [
        "一起",
        "送",
        "回去",
        "拿",
        "累"
      ],
      "answer": "送"
    },
    {
      "lesson": 3,
      "type": "fill_blank",
      "q": "爸爸____了一些水果给孩子们吃。",
      "options": [
        "一起",
        "送",
        "回去",
        "拿",
        "累"
      ],
      "answer": "拿"
    },
    {
      "lesson": 3,
      "type": "fill_blank",
      "q": "A：我昨天晚上没睡好，今天觉得很____。",
      "options": [
        "一起",
        "送",
        "回去",
        "拿",
        "累"
      ],
      "answer": "累"
    },
    {
      "lesson": 3,
      "type": "fill_blank",
      "q": "B：认识啊，我们每天____坐公交车来学校。",
      "options": [
        "一起",
        "送",
        "回去",
        "拿",
        "累"
      ],
      "answer": "一起"
    },
    {
      "lesson": 4,
      "type": "fill_blank",
      "q": "我看见老师在教室里，你____找她吧。",
      "options": [
        "进去",
        "书包",
        "颜色",
        "条",
        "商场"
      ],
      "answer": "进去"
    },
    {
      "lesson": 4,
      "type": "fill_blank",
      "q": "你已经有一____黑色的裤子了，别买了。",
      "options": [
        "进去",
        "书包",
        "颜色",
        "条",
        "商场"
      ],
      "answer": "条"
    },
    {
      "lesson": 4,
      "type": "fill_blank",
      "q": "我来过这家____，它是今年一月新开的。",
      "options": [
        "进去",
        "书包",
        "颜色",
        "条",
        "商场"
      ],
      "answer": "商场"
    },
    {
      "lesson": 4,
      "type": "fill_blank",
      "q": "A：妈妈，你看见我的____了吗？",
      "options": [
        "进去",
        "书包",
        "颜色",
        "条",
        "商场"
      ],
      "answer": "书包"
    },
    {
      "lesson": 4,
      "type": "fill_blank",
      "q": "A：你想买件什么____的衣服？",
      "options": [
        "进去",
        "书包",
        "颜色",
        "条",
        "商场"
      ],
      "answer": "颜色"
    },
    {
      "lesson": 5,
      "type": "fill_blank",
      "q": "你喝过____吗？好不好喝？",
      "options": [
        "奶茶",
        "下面",
        "等",
        "走",
        "跟"
      ],
      "answer": "奶茶"
    },
    {
      "lesson": 5,
      "type": "fill_blank",
      "q": "桌子____有一个绿色的书包。",
      "options": [
        "奶茶",
        "下面",
        "等",
        "走",
        "跟"
      ],
      "answer": "下面"
    },
    {
      "lesson": 5,
      "type": "fill_blank",
      "q": "同学们，____我来。看，这是我们的新教室。",
      "options": [
        "奶茶",
        "下面",
        "等",
        "走",
        "跟"
      ],
      "answer": "跟"
    },
    {
      "lesson": 5,
      "type": "fill_blank",
      "q": "A：家月，我不想打车，想____回学校。",
      "options": [
        "奶茶",
        "下面",
        "等",
        "走",
        "跟"
      ],
      "answer": "走"
    },
    {
      "lesson": 5,
      "type": "fill_blank",
      "q": "B：再____一下吧。",
      "options": [
        "奶茶",
        "下面",
        "等",
        "走",
        "跟"
      ],
      "answer": "等"
    },
    {
      "lesson": 6,
      "type": "fill_blank",
      "q": "明天10点去小雪家，你别____了。",
      "options": [
        "忘",
        "快乐",
        "打开",
        "画",
        "床"
      ],
      "answer": "忘"
    },
    {
      "lesson": 6,
      "type": "fill_blank",
      "q": "衣服在____上，你看看想穿哪一件？",
      "options": [
        "忘",
        "快乐",
        "打开",
        "画",
        "床"
      ],
      "answer": "床"
    },
    {
      "lesson": 6,
      "type": "fill_blank",
      "q": "看，这是我妹妹____的，漂亮不漂亮？",
      "options": [
        "忘",
        "快乐",
        "打开",
        "画",
        "床"
      ],
      "answer": "画"
    },
    {
      "lesson": 6,
      "type": "fill_blank",
      "q": "B：送你的礼物，快____看看。",
      "options": [
        "忘",
        "快乐",
        "打开",
        "画",
        "床"
      ],
      "answer": "打开"
    },
    {
      "lesson": 6,
      "type": "fill_blank",
      "q": "A：今天我过了一个非常____的生日！",
      "options": [
        "忘",
        "快乐",
        "打开",
        "画",
        "床"
      ],
      "answer": "快乐"
    },
    {
      "lesson": 7,
      "type": "fill_blank",
      "q": "你看过她____吗？游得怎么样？",
      "options": [
        "跑步",
        "运动",
        "从",
        "开始",
        "游泳"
      ],
      "answer": "游泳"
    },
    {
      "lesson": 7,
      "type": "fill_blank",
      "q": "我们9点____上课，你别来晚了。",
      "options": [
        "跑步",
        "运动",
        "从",
        "开始",
        "游泳"
      ],
      "answer": "开始"
    },
    {
      "lesson": 7,
      "type": "fill_blank",
      "q": "你____跑得快不快？我想跟你一起去运动。",
      "options": [
        "跑步",
        "运动",
        "从",
        "开始",
        "游泳"
      ],
      "answer": "跑步"
    },
    {
      "lesson": 7,
      "type": "fill_blank",
      "q": "A：你喜欢什么____？ B：足球、篮球什么的都喜欢。",
      "options": [
        "跑步",
        "运动",
        "从",
        "开始",
        "游泳"
      ],
      "answer": "运动"
    },
    {
      "lesson": 7,
      "type": "fill_blank",
      "q": "B：喜欢，我8岁就____学中文了。",
      "options": [
        "跑步",
        "运动",
        "从",
        "开始",
        "游泳"
      ],
      "answer": "从"
    },
    {
      "lesson": 8,
      "type": "fill_blank",
      "q": "我的____在哪儿？你看见了吗？",
      "options": [
        "左边",
        "记得",
        "手表",
        "有意思",
        "花"
      ],
      "answer": "手表"
    },
    {
      "lesson": 8,
      "type": "fill_blank",
      "q": "我____那个超市卖画笔，我们过去看看。",
      "options": [
        "左边",
        "记得",
        "手表",
        "有意思",
        "花"
      ],
      "answer": "记得"
    },
    {
      "lesson": 8,
      "type": "fill_blank",
      "q": "我们在商场买了很多东西，____了很多钱。",
      "options": [
        "左边",
        "记得",
        "手表",
        "有意思",
        "花"
      ],
      "answer": "花"
    },
    {
      "lesson": 8,
      "type": "fill_blank",
      "q": "A: 我昨天看的那个电影很____。 B: 有时间我也去看看。",
      "options": [
        "左边",
        "记得",
        "手表",
        "有意思",
        "花"
      ],
      "answer": "有意思"
    },
    {
      "lesson": 8,
      "type": "fill_blank",
      "q": "A: ____这个人是你妹妹吗？ B: 是我姐姐，她比我大。",
      "options": [
        "左边",
        "记得",
        "手表",
        "有意思",
        "花"
      ],
      "answer": "左边"
    },
    {
      "lesson": 8,
      "type": "listening_mcq",
      "q": "王一雪和刘明在看什么？",
      "options": [
        "钱",
        "手表",
        "裤子"
      ],
      "answer": "手表"
    },
    {
      "lesson": 8,
      "type": "listening_mcq",
      "q": "王一雪和刘明看的东西多少钱？",
      "options": [
        "5800元",
        "6800元",
        "8800元"
      ],
      "answer": "8800元"
    },
    {
      "lesson": 8,
      "type": "listening_mcq",
      "q": "王一雪要在哪儿买票？",
      "options": [
        "网上",
        "电影院",
        "商场里"
      ],
      "answer": "网上"
    },
    {
      "lesson": 8,
      "type": "listening_mcq",
      "q": "今天是几月几号？",
      "options": [
        "1月21号",
        "1月27号",
        "8月27号"
      ],
      "answer": "8月27号"
    },
    {
      "lesson": 9,
      "type": "fill_blank",
      "q": "你女儿十多岁，____这么高啊！",
      "options": [
        "旁边",
        "走路",
        "那么",
        "个子",
        "这样"
      ],
      "answer": "个子"
    },
    {
      "lesson": 9,
      "type": "fill_blank",
      "q": "咖啡店不远，我们是____过去的。",
      "options": [
        "旁边",
        "走路",
        "那么",
        "个子",
        "这样"
      ],
      "answer": "走路"
    },
    {
      "lesson": 9,
      "type": "fill_blank",
      "q": "我们住的酒店____有个公交站，那儿有到火车站的公交车。",
      "options": [
        "旁边",
        "走路",
        "那么",
        "个子",
        "这样"
      ],
      "answer": "旁边"
    },
    {
      "lesson": 9,
      "type": "fill_blank",
      "q": "A: 我也喜欢____的茶杯，你是在哪儿买的？",
      "options": [
        "旁边",
        "走路",
        "那么",
        "个子",
        "这样"
      ],
      "answer": "这样"
    },
    {
      "lesson": 9,
      "type": "fill_blank",
      "q": "A: 虽然今天的工作也不少，但是我觉得没有昨天____累。",
      "options": [
        "旁边",
        "走路",
        "那么",
        "个子",
        "这样"
      ],
      "answer": "那么"
    },
    {
      "lesson": 9,
      "type": "listening_mcq",
      "q": "王一雪为什么想给儿子买裤子？",
      "options": [
        "儿子的裤子坏了",
        "儿子喜欢新裤子",
        "儿子明天过生日"
      ],
      "answer": "儿子的裤子坏了"
    },
    {
      "lesson": 9,
      "type": "listening_mcq",
      "q": "王一雪想喝什么？",
      "options": [
        "牛奶",
        "奶茶",
        "咖啡"
      ],
      "answer": "奶茶"
    },
    {
      "lesson": 9,
      "type": "listening_mcq",
      "q": "走路回家要多长时间？",
      "options": [
        "半个多小时",
        "一个多小时",
        "一个半小时"
      ],
      "answer": "半个多小时"
    },
    {
      "lesson": 10,
      "type": "fill_blank",
      "q": "看到生日礼物，儿子高兴地____了。",
      "options": [
        "后面",
        "错",
        "帮",
        "考试",
        "笑"
      ],
      "answer": "笑"
    },
    {
      "lesson": 10,
      "type": "fill_blank",
      "q": "小雪，你们什么时候____？你准备好了吗？",
      "options": [
        "后面",
        "错",
        "帮",
        "考试",
        "笑"
      ],
      "answer": "考试"
    },
    {
      "lesson": 10,
      "type": "fill_blank",
      "q": "我们公司____有一个商店，下班后我就去那儿买东西。",
      "options": [
        "后面",
        "错",
        "帮",
        "考试",
        "笑"
      ],
      "answer": "后面"
    },
    {
      "lesson": 10,
      "type": "fill_blank",
      "q": "A: 不好意思，你能____我叫一下白家月吗？",
      "options": [
        "后面",
        "错",
        "帮",
        "考试",
        "笑"
      ],
      "answer": "帮"
    },
    {
      "lesson": 10,
      "type": "fill_blank",
      "q": "A: 这个字写____了，左边是“口”，不是“日”。",
      "options": [
        "后面",
        "错",
        "帮",
        "考试",
        "笑"
      ],
      "answer": "错"
    },
    {
      "lesson": 10,
      "type": "listening_mcq",
      "q": "书包在哪儿？",
      "options": [
        "床上",
        "桌子上",
        "门后面"
      ],
      "answer": "门后面"
    },
    {
      "lesson": 10,
      "type": "listening_mcq",
      "q": "做错的题在哪儿？",
      "options": [
        "书上",
        "本子上",
        "书包里"
      ],
      "answer": "本子上"
    },
    {
      "lesson": 10,
      "type": "listening_mcq",
      "q": "刘小雪考试考得怎么样？",
      "options": [
        "很不好",
        "没上次好",
        "比上次好"
      ],
      "answer": "比上次好"
    },
    {
      "lesson": 11,
      "type": "fill_blank",
      "q": "____车多人多，你慢点儿开。",
      "options": [
        "经常",
        "慢",
        "时",
        "身体",
        "路上"
      ],
      "answer": "路上"
    },
    {
      "lesson": 11,
      "type": "fill_blank",
      "q": "他今天____不舒服，所以没来上课。",
      "options": [
        "经常",
        "慢",
        "时",
        "身体",
        "路上"
      ],
      "answer": "身体"
    },
    {
      "lesson": 11,
      "type": "fill_blank",
      "q": "我游泳游得很____，但我跑步跑得很快。",
      "options": [
        "经常",
        "慢",
        "时",
        "身体",
        "路上"
      ],
      "answer": "慢"
    },
    {
      "lesson": 11,
      "type": "fill_blank",
      "q": "A: 星期天我____跟朋友去踢球。",
      "options": [
        "经常",
        "慢",
        "时",
        "身体",
        "路上"
      ],
      "answer": "经常"
    },
    {
      "lesson": 11,
      "type": "fill_blank",
      "q": "B: 是啊，我到家____都快9点了。",
      "options": [
        "经常",
        "慢",
        "时",
        "身体",
        "路上"
      ],
      "answer": "时"
    },
    {
      "lesson": 11,
      "type": "listening_mcq",
      "q": "白家月现在在哪儿？",
      "options": [
        "医院",
        "家里",
        "教室"
      ],
      "answer": "教室"
    },
    {
      "lesson": 11,
      "type": "listening_mcq",
      "q": "今天天气怎么样？",
      "options": [
        "很好",
        "下雨",
        "下雪"
      ],
      "answer": "下雪"
    },
    {
      "lesson": 11,
      "type": "listening_mcq",
      "q": "白家月是在哪儿买的药？",
      "options": [
        "医院",
        "药店",
        "商店"
      ],
      "answer": "药店"
    },
    {
      "lesson": 12,
      "type": "fill_blank",
      "q": "你看，前边的那个人____高啊！",
      "options": [
        "事情",
        "正",
        "从小",
        "外面",
        "好"
      ],
      "answer": "好"
    },
    {
      "lesson": 12,
      "type": "fill_blank",
      "q": "今天的天气没有昨天好，____正下着雨呢。",
      "options": [
        "事情",
        "正",
        "从小",
        "外面",
        "好"
      ],
      "answer": "外面"
    },
    {
      "lesson": 12,
      "type": "fill_blank",
      "q": "对不起，公司这几天____很多，太忙了，所以忘了你的生日。",
      "options": [
        "事情",
        "正",
        "从小",
        "外面",
        "好"
      ],
      "answer": "事情"
    },
    {
      "lesson": 12,
      "type": "fill_blank",
      "q": "A: 我____就爱动，经常跟朋友一起踢球、跑步。",
      "options": [
        "事情",
        "正",
        "从小",
        "外面",
        "好"
      ],
      "answer": "从小"
    },
    {
      "lesson": 12,
      "type": "fill_blank",
      "q": "B: 快要考试了，她____看书呢。",
      "options": [
        "事情",
        "正",
        "从小",
        "外面",
        "好"
      ],
      "answer": "正"
    },
    {
      "lesson": 12,
      "type": "listening_mcq",
      "q": "白家月今天什么时候有课？",
      "options": [
        "上午",
        "下午",
        "晚上"
      ],
      "answer": "下午"
    },
    {
      "lesson": 12,
      "type": "listening_mcq",
      "q": "李文怎么去找白家月？",
      "options": [
        "跑步",
        "打车",
        "坐地铁"
      ],
      "answer": "坐地铁"
    },
    {
      "lesson": 13,
      "type": "fill_blank",
      "q": "你们____有多少学生？",
      "options": [
        "上网",
        "可能",
        "班",
        "告诉",
        "里面"
      ],
      "answer": "班"
    },
    {
      "lesson": 13,
      "type": "fill_blank",
      "q": "我经常____听歌、看电影。",
      "options": [
        "上网",
        "可能",
        "班",
        "告诉",
        "里面"
      ],
      "answer": "上网"
    },
    {
      "lesson": 13,
      "type": "fill_blank",
      "q": "教室的门开着，但是____没有人。",
      "options": [
        "上网",
        "可能",
        "班",
        "告诉",
        "里面"
      ],
      "answer": "里面"
    },
    {
      "lesson": 13,
      "type": "fill_blank",
      "q": "B: ____去洗手间了。她回来后，我让她去找你。",
      "options": [
        "上网",
        "可能",
        "班",
        "告诉",
        "里面"
      ],
      "answer": "可能"
    },
    {
      "lesson": 13,
      "type": "fill_blank",
      "q": "A: 姐姐，家月____我你已经接到她们了。谢谢你！",
      "options": [
        "上网",
        "可能",
        "班",
        "告诉",
        "里面"
      ],
      "answer": "告诉"
    },
    {
      "lesson": 13,
      "type": "listening_mcq",
      "q": "同学们想送给王老师什么？",
      "options": [
        "花",
        "衣服",
        "中文书"
      ],
      "answer": "花"
    },
    {
      "lesson": 13,
      "type": "listening_mcq",
      "q": "今天的词比昨天多多少？",
      "options": [
        "四个",
        "七个",
        "十个"
      ],
      "answer": "十个"
    },
    {
      "lesson": 13,
      "type": "listening_mcq",
      "q": "安妮让白家月送给她什么礼物？",
      "options": [
        "本子",
        "咖啡",
        "咖啡杯"
      ],
      "answer": "咖啡杯"
    },
    {
      "lesson": 14,
      "type": "fill_blank",
      "q": "他儿子的____大大的，很漂亮。",
      "options": [
        "位",
        "过年",
        "跳舞",
        "姓",
        "眼睛"
      ],
      "answer": "眼睛"
    },
    {
      "lesson": 14,
      "type": "fill_blank",
      "q": "他已经几年没回国了，今年想回国____。",
      "options": [
        "位",
        "过年",
        "跳舞",
        "姓",
        "眼睛"
      ],
      "answer": "过年"
    },
    {
      "lesson": 14,
      "type": "fill_blank",
      "q": "我从小就跟老师学____，学了十多年了。",
      "options": [
        "位",
        "过年",
        "跳舞",
        "姓",
        "眼睛"
      ],
      "answer": "跳舞"
    },
    {
      "lesson": 14,
      "type": "fill_blank",
      "q": "B: 我____李，叫李明，是从上海来的。",
      "options": [
        "位",
        "过年",
        "跳舞",
        "姓",
        "眼睛"
      ],
      "answer": "姓"
    },
    {
      "lesson": 14,
      "type": "fill_blank",
      "q": "A: 您好！请问，就您一____吗？",
      "options": [
        "位",
        "过年",
        "跳舞",
        "姓",
        "眼睛"
      ],
      "answer": "位"
    },
    {
      "lesson": 14,
      "type": "listening_mcq",
      "q": "那个人手里拿着什么？",
      "options": [
        "黑色的包",
        "黑色的裤子",
        "黑色的本子"
      ],
      "answer": "黑色的包"
    },
    {
      "lesson": 14,
      "type": "listening_mcq",
      "q": "杨同乐为什么来找王一飞？",
      "options": [
        "跟她一起过年",
        "来见她的朋友",
        "送给她新年礼物"
      ],
      "answer": "跟她一起过年"
    },
    {
      "lesson": 14,
      "type": "listening_mcq",
      "q": "是谁介绍王一飞和杨同乐认识的？",
      "options": [
        "他们的朋友",
        "王一飞的姐姐",
        "杨同乐的姐姐"
      ],
      "answer": "王一飞的姐姐"
    },
    {
      "lesson": 15,
      "type": "fill_blank",
      "q": "你看，那只小____多漂亮啊！",
      "options": [
        "出国",
        "姓名",
        "门票",
        "鸟",
        "机票"
      ],
      "answer": "鸟"
    },
    {
      "lesson": 15,
      "type": "fill_blank",
      "q": "我记得这里的____不到10块钱，现在怎么这么贵了？",
      "options": [
        "出国",
        "姓名",
        "门票",
        "鸟",
        "机票"
      ],
      "answer": "门票"
    },
    {
      "lesson": 15,
      "type": "fill_blank",
      "q": "儿子就要____上大学了，你给他准备了什么东西啊？",
      "options": [
        "出国",
        "姓名",
        "门票",
        "鸟",
        "机票"
      ],
      "answer": "出国"
    },
    {
      "lesson": 15,
      "type": "fill_blank",
      "q": "A: 你买的是什么时候的____？ B: 明天早上的。",
      "options": [
        "出国",
        "姓名",
        "门票",
        "鸟",
        "机票"
      ],
      "answer": "机票"
    },
    {
      "lesson": 15,
      "type": "fill_blank",
      "q": "A: 请您说一下他的____，我看看有没有这个人。",
      "options": [
        "出国",
        "姓名",
        "门票",
        "鸟",
        "机票"
      ],
      "answer": "姓名"
    },
    {
      "lesson": 15,
      "type": "listening_mcq",
      "q": "白家月去过几次中国？",
      "options": [
        "一次",
        "两次",
        "七次"
      ],
      "answer": "一次"
    },
    {
      "lesson": 15,
      "type": "listening_mcq",
      "q": "李文的高中同学在哪儿工作？",
      "options": [
        "饭店",
        "电影院",
        "颐和园"
      ],
      "answer": "颐和园"
    },
    {
      "lesson": 15,
      "type": "listening_mcq",
      "q": "李文坐什么时候的飞机？",
      "options": [
        "星期五",
        "星期六",
        "星期天"
      ],
      "answer": "星期五"
    }
  ],
  "3": [
    {
      "lesson": 1,
      "type": "fill_blank",
      "q": "服务台____在前面，我们过去问问吧。",
      "options": [
        "带",
        "接",
        "丢",
        "重要",
        "应该"
      ],
      "answer": "应该"
    },
    {
      "lesson": 1,
      "type": "fill_blank",
      "q": "他已经到了，我们快出去____他吧。",
      "options": [
        "带",
        "接",
        "丢",
        "重要",
        "应该"
      ],
      "answer": "接"
    },
    {
      "lesson": 1,
      "type": "fill_blank",
      "q": "我的护照不见了，是不是在机场____了？",
      "options": [
        "带",
        "接",
        "丢",
        "重要",
        "应该"
      ],
      "answer": "丢"
    },
    {
      "lesson": 1,
      "type": "fill_blank",
      "q": "行李票很____，你们出机场的时候有人看。",
      "options": [
        "带",
        "接",
        "丢",
        "重要",
        "应该"
      ],
      "answer": "重要"
    },
    {
      "lesson": 1,
      "type": "fill_blank",
      "q": "我____了两个行李箱和一个大包，所以走得非常慢。",
      "options": [
        "带",
        "接",
        "丢",
        "重要",
        "应该"
      ],
      "answer": "带"
    },
    {
      "lesson": 1,
      "type": "fill_blank",
      "q": "我____这个是你，你们长得太像了。",
      "options": [
        "发现",
        "以为",
        "好像",
        "年轻",
        "帮助"
      ],
      "answer": "以为"
    },
    {
      "lesson": 1,
      "type": "fill_blank",
      "q": "我____坐飞机来北京的人非常多。",
      "options": [
        "发现",
        "以为",
        "好像",
        "年轻",
        "帮助"
      ],
      "answer": "发现"
    },
    {
      "lesson": 1,
      "type": "fill_blank",
      "q": "你们很像，你哥哥看起来也很____。",
      "options": [
        "发现",
        "以为",
        "好像",
        "年轻",
        "帮助"
      ],
      "answer": "年轻"
    },
    {
      "lesson": 1,
      "type": "fill_blank",
      "q": "对，太好了！谢谢您的____。",
      "options": [
        "发现",
        "以为",
        "好像",
        "年轻",
        "帮助"
      ],
      "answer": "帮助"
    },
    {
      "lesson": 1,
      "type": "fill_blank",
      "q": "____是吧，我也不知道。",
      "options": [
        "发现",
        "以为",
        "好像",
        "年轻",
        "帮助"
      ],
      "answer": "好像"
    },
    {
      "lesson": 2,
      "type": "fill_blank",
      "q": "我觉得____筷子吃饭更方便。",
      "options": [
        "尝",
        "只",
        "菜单",
        "记",
        "用"
      ],
      "answer": "用"
    },
    {
      "lesson": 2,
      "type": "fill_blank",
      "q": "你____住那个饭馆的名字了吗？",
      "options": [
        "尝",
        "只",
        "菜单",
        "记",
        "用"
      ],
      "answer": "记"
    },
    {
      "lesson": 2,
      "type": "fill_blank",
      "q": "她现在很饿，早上____吃了一块蛋糕。",
      "options": [
        "尝",
        "只",
        "菜单",
        "记",
        "用"
      ],
      "answer": "只"
    },
    {
      "lesson": 2,
      "type": "fill_blank",
      "q": "____上有好几个新菜，你看看我们吃哪个？",
      "options": [
        "尝",
        "只",
        "菜单",
        "记",
        "用"
      ],
      "answer": "菜单"
    },
    {
      "lesson": 2,
      "type": "fill_blank",
      "q": "我妈妈会做中国菜，下次你们来我家____一下她做的菜。",
      "options": [
        "尝",
        "只",
        "菜单",
        "记",
        "用"
      ],
      "answer": "尝"
    },
    {
      "lesson": 2,
      "type": "fill_blank",
      "q": "有，你等一下，我____给你拿。",
      "options": [
        "饿",
        "不用",
        "简单",
        "好久",
        "马上"
      ],
      "answer": "马上"
    },
    {
      "lesson": 2,
      "type": "fill_blank",
      "q": "在手机上就可以点菜，____要菜单。",
      "options": [
        "饿",
        "不用",
        "简单",
        "好久",
        "马上"
      ],
      "answer": "不用"
    },
    {
      "lesson": 2,
      "type": "fill_blank",
      "q": "我太____了，不想做饭了，我们叫个外卖，怎么样？",
      "options": [
        "饿",
        "不用",
        "简单",
        "好久",
        "马上"
      ],
      "answer": "饿"
    },
    {
      "lesson": 2,
      "type": "fill_blank",
      "q": "我____没吃饺子了，去楼下的饺子馆吧。",
      "options": [
        "饿",
        "不用",
        "简单",
        "好久",
        "马上"
      ],
      "answer": "好久"
    },
    {
      "lesson": 2,
      "type": "fill_blank",
      "q": "方便面是最____的晚饭。",
      "options": [
        "饿",
        "不用",
        "简单",
        "好久",
        "马上"
      ],
      "answer": "简单"
    },
    {
      "lesson": 3,
      "type": "fill_blank",
      "q": "你走的时候要____灯。",
      "options": [
        "才",
        "挺",
        "办",
        "关",
        "还"
      ],
      "answer": "关"
    },
    {
      "lesson": 3,
      "type": "fill_blank",
      "q": "我要去银行____一张信用卡。",
      "options": [
        "才",
        "挺",
        "办",
        "关",
        "还"
      ],
      "answer": "办"
    },
    {
      "lesson": 3,
      "type": "fill_blank",
      "q": "搬家要准备的东西____多的。",
      "options": [
        "才",
        "挺",
        "办",
        "关",
        "还"
      ],
      "answer": "挺"
    },
    {
      "lesson": 3,
      "type": "fill_blank",
      "q": "这本书不是我的，明天我要____给朋友。",
      "options": [
        "才",
        "挺",
        "办",
        "关",
        "还"
      ],
      "answer": "还"
    },
    {
      "lesson": 3,
      "type": "fill_blank",
      "q": "我太忙了，没时间打扫新家，可能下个月____搬家。",
      "options": [
        "才",
        "挺",
        "办",
        "关",
        "还"
      ],
      "answer": "才"
    },
    {
      "lesson": 3,
      "type": "fill_blank",
      "q": "我一直在____新家，今天真是累坏了。",
      "options": [
        "环境",
        "需要",
        "搬家",
        "听说",
        "打扫"
      ],
      "answer": "打扫"
    },
    {
      "lesson": 3,
      "type": "fill_blank",
      "q": "虽然有点儿远，但是我们很喜欢这个小区的____。",
      "options": [
        "环境",
        "需要",
        "搬家",
        "听说",
        "打扫"
      ],
      "answer": "环境"
    },
    {
      "lesson": 3,
      "type": "fill_blank",
      "q": "我____她不喜欢住一层。",
      "options": [
        "环境",
        "需要",
        "搬家",
        "听说",
        "打扫"
      ],
      "answer": "听说"
    },
    {
      "lesson": 3,
      "type": "fill_blank",
      "q": "这个小区明天不能____，你知道吗？",
      "options": [
        "环境",
        "需要",
        "搬家",
        "听说",
        "打扫"
      ],
      "answer": "搬家"
    },
    {
      "lesson": 3,
      "type": "fill_blank",
      "q": "因为她家人多，____一个大房子。",
      "options": [
        "环境",
        "需要",
        "搬家",
        "听说",
        "打扫"
      ],
      "answer": "需要"
    },
    {
      "lesson": 4,
      "type": "fill_blank",
      "q": "已经八点一____了，快起床吧。",
      "options": [
        "先",
        "久",
        "刻",
        "满意",
        "特别"
      ],
      "answer": "刻"
    },
    {
      "lesson": 4,
      "type": "fill_blank",
      "q": "飞机晚点了，小李在机场等了很____。",
      "options": [
        "先",
        "久",
        "刻",
        "满意",
        "特别"
      ],
      "answer": "久"
    },
    {
      "lesson": 4,
      "type": "fill_blank",
      "q": "我____打车过去，你们可以慢慢走过去。",
      "options": [
        "先",
        "久",
        "刻",
        "满意",
        "特别"
      ],
      "answer": "先"
    },
    {
      "lesson": 4,
      "type": "fill_blank",
      "q": "我对这里的服务非常____，下次还会再来。",
      "options": [
        "先",
        "久",
        "刻",
        "满意",
        "特别"
      ],
      "answer": "满意"
    },
    {
      "lesson": 4,
      "type": "fill_blank",
      "q": "我们这次在草原上住的宾馆很____，跟别的都不一样。",
      "options": [
        "先",
        "久",
        "刻",
        "满意",
        "特别"
      ],
      "answer": "特别"
    },
    {
      "lesson": 4,
      "type": "fill_blank",
      "q": "草原真是太漂亮了，跟我想的____。",
      "options": [
        "一直",
        "一样",
        "一定",
        "欢迎",
        "别的"
      ],
      "answer": "一样"
    },
    {
      "lesson": 4,
      "type": "fill_blank",
      "q": "我们搬家了，____你来我们的新家玩。",
      "options": [
        "一直",
        "一样",
        "一定",
        "欢迎",
        "别的"
      ],
      "answer": "欢迎"
    },
    {
      "lesson": 4,
      "type": "fill_blank",
      "q": "除了要买几个纸箱，还买____东西吗？",
      "options": [
        "一直",
        "一样",
        "一定",
        "欢迎",
        "别的"
      ],
      "answer": "别的"
    },
    {
      "lesson": 4,
      "type": "fill_blank",
      "q": "没关系，我会____在机场等您。",
      "options": [
        "一直",
        "一样",
        "一定",
        "欢迎",
        "别的"
      ],
      "answer": "一直"
    },
    {
      "lesson": 4,
      "type": "fill_blank",
      "q": "____别忘了带护照。",
      "options": [
        "一直",
        "一样",
        "一定",
        "欢迎",
        "别的"
      ],
      "answer": "一定"
    },
    {
      "lesson": 5,
      "type": "fill_blank",
      "q": "他的拍照____比我高多了。",
      "options": [
        "照",
        "干",
        "水平",
        "难看",
        "收到"
      ],
      "answer": "水平"
    },
    {
      "lesson": 5,
      "type": "fill_blank",
      "q": "我____了一封学校的邮件。",
      "options": [
        "照",
        "干",
        "水平",
        "难看",
        "收到"
      ],
      "answer": "收到"
    },
    {
      "lesson": 5,
      "type": "fill_blank",
      "q": "明天又是星期天，我不知道应该____什么。",
      "options": [
        "照",
        "干",
        "水平",
        "难看",
        "收到"
      ],
      "answer": "干"
    },
    {
      "lesson": 5,
      "type": "fill_blank",
      "q": "我还没准备好呢，我看着你的时候你再____。",
      "options": [
        "照",
        "干",
        "水平",
        "难看",
        "收到"
      ],
      "answer": "照"
    },
    {
      "lesson": 5,
      "type": "fill_blank",
      "q": "我觉得前两张照片好看，第三张有点儿____。",
      "options": [
        "照",
        "干",
        "水平",
        "难看",
        "收到"
      ],
      "answer": "难看"
    },
    {
      "lesson": 5,
      "type": "fill_blank",
      "q": "____到了，晚点了五个多小时。",
      "options": [
        "结束",
        "总是",
        "终于",
        "感兴趣",
        "比较"
      ],
      "answer": "终于"
    },
    {
      "lesson": 5,
      "type": "fill_blank",
      "q": "为什么我照的照片____不好看？",
      "options": [
        "结束",
        "总是",
        "终于",
        "感兴趣",
        "比较"
      ],
      "answer": "总是"
    },
    {
      "lesson": 5,
      "type": "fill_blank",
      "q": "我在看电影呢，还有十分钟就____了。",
      "options": [
        "结束",
        "总是",
        "终于",
        "感兴趣",
        "比较"
      ],
      "answer": "结束"
    },
    {
      "lesson": 5,
      "type": "fill_blank",
      "q": "我帮你____一下。",
      "options": [
        "结束",
        "总是",
        "终于",
        "感兴趣",
        "比较"
      ],
      "answer": "比较"
    },
    {
      "lesson": 5,
      "type": "fill_blank",
      "q": "我对音乐不____。家月喜欢，你问问她。",
      "options": [
        "结束",
        "总是",
        "终于",
        "感兴趣",
        "比较"
      ],
      "answer": "感兴趣"
    },
    {
      "lesson": 6,
      "type": "fill_blank",
      "q": "我没带钱，可以____信用卡吗？",
      "options": [
        "该",
        "刷",
        "急",
        "后来",
        "以前"
      ],
      "answer": "刷"
    },
    {
      "lesson": 6,
      "type": "fill_blank",
      "q": "不用太早，星期五____买票就可以。",
      "options": [
        "该",
        "刷",
        "急",
        "后来",
        "以前"
      ],
      "answer": "以前"
    },
    {
      "lesson": 6,
      "type": "fill_blank",
      "q": "飞机马上就要起飞了，你的手机____关机了。",
      "options": [
        "该",
        "刷",
        "急",
        "后来",
        "以前"
      ],
      "answer": "该"
    },
    {
      "lesson": 6,
      "type": "fill_blank",
      "q": "前面的路口人很多，你开慢一点儿，别____。",
      "options": [
        "该",
        "刷",
        "急",
        "后来",
        "以前"
      ],
      "answer": "急"
    },
    {
      "lesson": 6,
      "type": "fill_blank",
      "q": "她开始的时候说要来，____打电话说不来了。",
      "options": [
        "该",
        "刷",
        "急",
        "后来",
        "以前"
      ],
      "answer": "后来"
    },
    {
      "lesson": 6,
      "type": "fill_blank",
      "q": "你一个人开车，路上要____。",
      "options": [
        "选择",
        "检查",
        "小心",
        "必须",
        "打算"
      ],
      "answer": "小心"
    },
    {
      "lesson": 6,
      "type": "fill_blank",
      "q": "马上就要出门了，你再____一下，护照什么的都带了吧？",
      "options": [
        "选择",
        "检查",
        "小心",
        "必须",
        "打算"
      ],
      "answer": "检查"
    },
    {
      "lesson": 6,
      "type": "fill_blank",
      "q": "我____四点半出门，晚一点儿也没关系。",
      "options": [
        "选择",
        "检查",
        "小心",
        "必须",
        "打算"
      ],
      "answer": "打算"
    },
    {
      "lesson": 6,
      "type": "fill_blank",
      "q": "高铁站比机场近多了，我还是想____高铁。",
      "options": [
        "选择",
        "检查",
        "小心",
        "必须",
        "打算"
      ],
      "answer": "选择"
    },
    {
      "lesson": 6,
      "type": "fill_blank",
      "q": "咱们的票是分开的，你____坐在前面。",
      "options": [
        "选择",
        "检查",
        "小心",
        "必须",
        "打算"
      ],
      "answer": "必须"
    },
    {
      "lesson": 7,
      "type": "fill_blank",
      "q": "你的手机很____，买个新的吧。",
      "options": [
        "试",
        "更",
        "矮",
        "旧",
        "声"
      ],
      "answer": "旧"
    },
    {
      "lesson": 7,
      "type": "fill_blank",
      "q": "她比我大两岁，但是比我还____一点儿。",
      "options": [
        "试",
        "更",
        "矮",
        "旧",
        "声"
      ],
      "answer": "矮"
    },
    {
      "lesson": 7,
      "type": "fill_blank",
      "q": "这条短裤比那条____合适，买这条吧。",
      "options": [
        "试",
        "更",
        "矮",
        "旧",
        "声"
      ],
      "answer": "更"
    },
    {
      "lesson": 7,
      "type": "fill_blank",
      "q": "我们都听见了他在教室外面的笑____。",
      "options": [
        "试",
        "更",
        "矮",
        "旧",
        "声"
      ],
      "answer": "声"
    },
    {
      "lesson": 7,
      "type": "fill_blank",
      "q": "上网买东西很方便，你应该____一下。",
      "options": [
        "试",
        "更",
        "矮",
        "旧",
        "声"
      ],
      "answer": "试"
    },
    {
      "lesson": 7,
      "type": "fill_blank",
      "q": "我想去看海，不知道这个时间是不是____。",
      "options": [
        "一共",
        "合适",
        "决定",
        "结婚",
        "开机"
      ],
      "answer": "合适"
    },
    {
      "lesson": 7,
      "type": "fill_blank",
      "q": "你们两个准备什么时候____？",
      "options": [
        "一共",
        "合适",
        "决定",
        "结婚",
        "开机"
      ],
      "answer": "结婚"
    },
    {
      "lesson": 7,
      "type": "fill_blank",
      "q": "你帮我看看，我的手机为什么不能____？",
      "options": [
        "一共",
        "合适",
        "决定",
        "结婚",
        "开机"
      ],
      "answer": "开机"
    },
    {
      "lesson": 7,
      "type": "fill_blank",
      "q": "网上的房子太多了，我还没有____去看哪一个。",
      "options": [
        "一共",
        "合适",
        "决定",
        "结婚",
        "开机"
      ],
      "answer": "决定"
    },
    {
      "lesson": 7,
      "type": "fill_blank",
      "q": "苹果两斤八块，香蕉四斤十二块，____二十块。",
      "options": [
        "一共",
        "合适",
        "决定",
        "结婚",
        "开机"
      ],
      "answer": "一共"
    },
    {
      "lesson": 8,
      "type": "fill_blank",
      "q": "李医生特别____病人。",
      "options": [
        "开",
        "得",
        "种",
        "关心",
        "方法"
      ],
      "answer": "关心"
    },
    {
      "lesson": 8,
      "type": "fill_blank",
      "q": "医生说你下个星期____回来检查一下。",
      "options": [
        "开",
        "得",
        "种",
        "关心",
        "方法"
      ],
      "answer": "得"
    },
    {
      "lesson": 8,
      "type": "fill_blank",
      "q": "您一直很健康，有什么好的锻炼____吗？",
      "options": [
        "开",
        "得",
        "种",
        "关心",
        "方法"
      ],
      "answer": "方法"
    },
    {
      "lesson": 8,
      "type": "fill_blank",
      "q": "如果你的病好了，医生就不会给你____药了。",
      "options": [
        "开",
        "得",
        "种",
        "关心",
        "方法"
      ],
      "answer": "开"
    },
    {
      "lesson": 8,
      "type": "fill_blank",
      "q": "感冒的时候能吃这____药吗？你再问一下医生。",
      "options": [
        "开",
        "得",
        "种",
        "关心",
        "方法"
      ],
      "answer": "种"
    },
    {
      "lesson": 8,
      "type": "fill_blank",
      "q": "可能两天____，我还需要做几个检查。",
      "options": [
        "注意",
        "突然",
        "差不多",
        "其他",
        "以后"
      ],
      "answer": "以后"
    },
    {
      "lesson": 8,
      "type": "fill_blank",
      "q": "我昨天晚上____头疼、发烧，吃完药好多了。",
      "options": [
        "注意",
        "突然",
        "差不多",
        "其他",
        "以后"
      ],
      "answer": "突然"
    },
    {
      "lesson": 8,
      "type": "fill_blank",
      "q": "我知道了，我会____的。",
      "options": [
        "注意",
        "突然",
        "差不多",
        "其他",
        "以后"
      ],
      "answer": "注意"
    },
    {
      "lesson": 8,
      "type": "fill_blank",
      "q": "我下个星期一不来，____时间都在。",
      "options": [
        "注意",
        "突然",
        "差不多",
        "其他",
        "以后"
      ],
      "answer": "其他"
    },
    {
      "lesson": 8,
      "type": "fill_blank",
      "q": "有时候疼，有时候不疼，____一个月吧。",
      "options": [
        "注意",
        "突然",
        "差不多",
        "其他",
        "以后"
      ],
      "answer": "差不多"
    },
    {
      "lesson": 9,
      "type": "fill_blank",
      "q": "我的腿不舒服，所以没____这次网球比赛。",
      "options": [
        "世界",
        "成绩",
        "球场",
        "参加",
        "影响"
      ],
      "answer": "参加"
    },
    {
      "lesson": 9,
      "type": "fill_blank",
      "q": "学校的____上，每天都有很多同学在那儿做运动。",
      "options": [
        "世界",
        "成绩",
        "球场",
        "参加",
        "影响"
      ],
      "answer": "球场"
    },
    {
      "lesson": 9,
      "type": "fill_blank",
      "q": "运动员们为了得到好____，每天要练十多个小时。",
      "options": [
        "世界",
        "成绩",
        "球场",
        "参加",
        "影响"
      ],
      "answer": "成绩"
    },
    {
      "lesson": 9,
      "type": "fill_blank",
      "q": "受到天气的____，今天的足球比赛要晚两个小时开始。",
      "options": [
        "世界",
        "成绩",
        "球场",
        "参加",
        "影响"
      ],
      "answer": "影响"
    },
    {
      "lesson": 9,
      "type": "fill_blank",
      "q": "这位运动员觉得____上最重要的运动会就是奥运会。",
      "options": [
        "世界",
        "成绩",
        "球场",
        "参加",
        "影响"
      ],
      "answer": "世界"
    },
    {
      "lesson": 9,
      "type": "fill_blank",
      "q": "她____每天都游，现在游得特别快。",
      "options": [
        "只是",
        "几乎",
        "主要",
        "得到",
        "受到"
      ],
      "answer": "几乎"
    },
    {
      "lesson": 9,
      "type": "fill_blank",
      "q": "我觉得____是因为好多老球员病了。",
      "options": [
        "只是",
        "几乎",
        "主要",
        "得到",
        "受到"
      ],
      "answer": "主要"
    },
    {
      "lesson": 9,
      "type": "fill_blank",
      "q": "打羽毛球____我的兴趣，我不是运动员。",
      "options": [
        "只是",
        "几乎",
        "主要",
        "得到",
        "受到"
      ],
      "answer": "只是"
    },
    {
      "lesson": 9,
      "type": "fill_blank",
      "q": "____我爸爸的影响，我十几岁就开始打网球了。",
      "options": [
        "只是",
        "几乎",
        "主要",
        "得到",
        "受到"
      ],
      "answer": "受到"
    },
    {
      "lesson": 9,
      "type": "fill_blank",
      "q": "虽然没有____很好的成绩，但是我认识了很多新朋友。",
      "options": [
        "只是",
        "几乎",
        "主要",
        "得到",
        "受到"
      ],
      "answer": "得到"
    },
    {
      "lesson": 10,
      "type": "fill_blank",
      "q": "我再说一____，请大家认真听。",
      "options": [
        "遍",
        "难",
        "差",
        "讲",
        "清楚"
      ],
      "answer": "遍"
    },
    {
      "lesson": 10,
      "type": "fill_blank",
      "q": "你的汉字写得太____了，要多练习才能写得好。",
      "options": [
        "遍",
        "难",
        "差",
        "讲",
        "清楚"
      ],
      "answer": "差"
    },
    {
      "lesson": 10,
      "type": "fill_blank",
      "q": "老师上课说什么我没听____，你再告诉我一下吧。",
      "options": [
        "遍",
        "难",
        "差",
        "讲",
        "清楚"
      ],
      "answer": "清楚"
    },
    {
      "lesson": 10,
      "type": "fill_blank",
      "q": "李老师，可以给我____一下我做错的这几个题吗？",
      "options": [
        "遍",
        "难",
        "差",
        "讲",
        "清楚"
      ],
      "answer": "讲"
    },
    {
      "lesson": 10,
      "type": "fill_blank",
      "q": "今天这几个题有点儿____，好多同学都没听明白。",
      "options": [
        "遍",
        "难",
        "差",
        "讲",
        "清楚"
      ],
      "answer": "难"
    },
    {
      "lesson": 10,
      "type": "fill_blank",
      "q": "没有，老师____写500个字，我只写了一半。",
      "options": [
        "认真",
        "复习",
        "提高",
        "要求",
        "当然"
      ],
      "answer": "要求"
    },
    {
      "lesson": 10,
      "type": "fill_blank",
      "q": "你有什么____外语水平的好方法吗？",
      "options": [
        "认真",
        "复习",
        "提高",
        "要求",
        "当然"
      ],
      "answer": "提高"
    },
    {
      "lesson": 10,
      "type": "fill_blank",
      "q": "好，我不想了。我以后会好好____的。",
      "options": [
        "认真",
        "复习",
        "提高",
        "要求",
        "当然"
      ],
      "answer": "复习"
    },
    {
      "lesson": 10,
      "type": "fill_blank",
      "q": "老师____重要，但是自己的努力也很重要。",
      "options": [
        "认真",
        "复习",
        "提高",
        "要求",
        "当然"
      ],
      "answer": "当然"
    },
    {
      "lesson": 10,
      "type": "fill_blank",
      "q": "做完以后，我又____地检查了一遍。",
      "options": [
        "认真",
        "复习",
        "提高",
        "要求",
        "当然"
      ],
      "answer": "认真"
    },
    {
      "lesson": 11,
      "type": "fill_blank",
      "q": "这是同事们____你准备的礼物。",
      "options": [
        "发",
        "怕",
        "为",
        "或者",
        "机会"
      ],
      "answer": "为"
    },
    {
      "lesson": 11,
      "type": "fill_blank",
      "q": "下班以前我得把这封邮件____给大家。",
      "options": [
        "发",
        "怕",
        "为",
        "或者",
        "机会"
      ],
      "answer": "发"
    },
    {
      "lesson": 11,
      "type": "fill_blank",
      "q": "今天好几个人请假了，我们明天____后天再开会吧。",
      "options": [
        "发",
        "怕",
        "为",
        "或者",
        "机会"
      ],
      "answer": "或者"
    },
    {
      "lesson": 11,
      "type": "fill_blank",
      "q": "每次开会我都不说话，因为我总是____说错话。",
      "options": [
        "发",
        "怕",
        "为",
        "或者",
        "机会"
      ],
      "answer": "怕"
    },
    {
      "lesson": 11,
      "type": "fill_blank",
      "q": "这次去上海开会是个好____，你可以多认识一些新同事。",
      "options": [
        "发",
        "怕",
        "为",
        "或者",
        "机会"
      ],
      "answer": "机会"
    },
    {
      "lesson": 11,
      "type": "fill_blank",
      "q": "你为什么要____现在的公司？",
      "options": [
        "办法",
        "解决",
        "只能",
        "离开",
        "愿意"
      ],
      "answer": "离开"
    },
    {
      "lesson": 11,
      "type": "fill_blank",
      "q": "工作中遇到不能____的问题，你怎么办？",
      "options": [
        "办法",
        "解决",
        "只能",
        "离开",
        "愿意"
      ],
      "answer": "解决"
    },
    {
      "lesson": 11,
      "type": "fill_blank",
      "q": "每次遇到问题，他都会帮我们一起想____。",
      "options": [
        "办法",
        "解决",
        "只能",
        "离开",
        "愿意"
      ],
      "answer": "办法"
    },
    {
      "lesson": 11,
      "type": "fill_blank",
      "q": "你____去别的城市工作吗？",
      "options": [
        "办法",
        "解决",
        "只能",
        "离开",
        "愿意"
      ],
      "answer": "愿意"
    },
    {
      "lesson": 11,
      "type": "fill_blank",
      "q": "这么多工作今天做不完了，____明天再说。",
      "options": [
        "办法",
        "解决",
        "只能",
        "离开",
        "愿意"
      ],
      "answer": "只能"
    },
    {
      "lesson": 12,
      "type": "fill_blank",
      "q": "突然____起风来了，可能会下雨。",
      "options": [
        "刮",
        "季节",
        "把",
        "借",
        "地方"
      ],
      "answer": "刮"
    },
    {
      "lesson": 12,
      "type": "fill_blank",
      "q": "我在昨天拍照的____等你，别走错了。",
      "options": [
        "刮",
        "季节",
        "把",
        "借",
        "地方"
      ],
      "answer": "地方"
    },
    {
      "lesson": 12,
      "type": "fill_blank",
      "q": "这____雨伞不大不小，可以放在书包里。",
      "options": [
        "刮",
        "季节",
        "把",
        "借",
        "地方"
      ],
      "answer": "把"
    },
    {
      "lesson": 12,
      "type": "fill_blank",
      "q": "我把这件雨衣____给你吧，我开车不需要穿。",
      "options": [
        "刮",
        "季节",
        "把",
        "借",
        "地方"
      ],
      "answer": "借"
    },
    {
      "lesson": 12,
      "type": "fill_blank",
      "q": "这个____北京不冷不热，很多人都在这个时候来旅游。",
      "options": [
        "刮",
        "季节",
        "把",
        "借",
        "地方"
      ],
      "answer": "季节"
    },
    {
      "lesson": 12,
      "type": "fill_blank",
      "q": "这里的冬天____下雪吗？",
      "options": [
        "刚才",
        "关注",
        "变成",
        "常常",
        "变"
      ],
      "answer": "常常"
    },
    {
      "lesson": 12,
      "type": "fill_blank",
      "q": "____下大雨了，天气凉快了很多。",
      "options": [
        "刚才",
        "关注",
        "变成",
        "常常",
        "变"
      ],
      "answer": "刚才"
    },
    {
      "lesson": 12,
      "type": "fill_blank",
      "q": "放心吧，我一直在____天气，下午是晴天。",
      "options": [
        "刚才",
        "关注",
        "变成",
        "常常",
        "变"
      ],
      "answer": "关注"
    },
    {
      "lesson": 12,
      "type": "fill_blank",
      "q": "这里以前是一片草地，现在____了学校和医院。",
      "options": [
        "刚才",
        "关注",
        "变成",
        "常常",
        "变"
      ],
      "answer": "变成"
    },
    {
      "lesson": 12,
      "type": "fill_blank",
      "q": "下了一晚上的雪，外面全都____白了。",
      "options": [
        "刚才",
        "关注",
        "变成",
        "常常",
        "变"
      ],
      "answer": "变"
    },
    {
      "lesson": 13,
      "type": "fill_blank",
      "q": "我们一边吃饭一边____，时间过得很快。",
      "options": [
        "加",
        "放",
        "请客",
        "做客",
        "聊天儿"
      ],
      "answer": "聊天儿"
    },
    {
      "lesson": 13,
      "type": "fill_blank",
      "q": "咱们只点了一个鸡肉，再____几个肉菜吧。",
      "options": [
        "加",
        "放",
        "请客",
        "做客",
        "聊天儿"
      ],
      "answer": "加"
    },
    {
      "lesson": 13,
      "type": "fill_blank",
      "q": "谢谢小王今天____，下周你们都去我家，我给大家做饭吃。",
      "options": [
        "加",
        "放",
        "请客",
        "做客",
        "聊天儿"
      ],
      "answer": "请客"
    },
    {
      "lesson": 13,
      "type": "fill_blank",
      "q": "在南方的一些城市，你去别人家____的时候会先喝茶。",
      "options": [
        "加",
        "放",
        "请客",
        "做客",
        "聊天儿"
      ],
      "answer": "做客"
    },
    {
      "lesson": 13,
      "type": "fill_blank",
      "q": "桌子上____着一些饮料，你们想喝什么就拿。",
      "options": [
        "加",
        "放",
        "请客",
        "做客",
        "聊天儿"
      ],
      "answer": "放"
    },
    {
      "lesson": 13,
      "type": "fill_blank",
      "q": "玩得太开心了，____十一点我才回家。",
      "options": [
        "不同",
        "直到",
        "来自",
        "感到",
        "放心"
      ],
      "answer": "直到"
    },
    {
      "lesson": 13,
      "type": "fill_blank",
      "q": "你去外国人家做客，会不会____不太习惯？",
      "options": [
        "不同",
        "直到",
        "来自",
        "感到",
        "放心"
      ],
      "answer": "感到"
    },
    {
      "lesson": 13,
      "type": "fill_blank",
      "q": "他们都____不同的地方，大家的文化也不一样。",
      "options": [
        "不同",
        "直到",
        "来自",
        "感到",
        "放心"
      ],
      "answer": "来自"
    },
    {
      "lesson": 13,
      "type": "fill_blank",
      "q": "现在你可以____了，吃的喝的都准备好了。",
      "options": [
        "不同",
        "直到",
        "来自",
        "感到",
        "放心"
      ],
      "answer": "放心"
    },
    {
      "lesson": 13,
      "type": "fill_blank",
      "q": "你们国家过生日和这里过生日有什么____？",
      "options": [
        "不同",
        "直到",
        "来自",
        "感到",
        "放心"
      ],
      "answer": "不同"
    },
    {
      "lesson": 14,
      "type": "fill_blank",
      "q": "你今天看起来____难过，遇到什么问题了？",
      "options": [
        "故事",
        "最好",
        "有些",
        "一块儿",
        "表演"
      ],
      "answer": "有些"
    },
    {
      "lesson": 14,
      "type": "fill_blank",
      "q": "图书馆的这本书我已经看完了，我很喜欢这个____。",
      "options": [
        "故事",
        "最好",
        "有些",
        "一块儿",
        "表演"
      ],
      "answer": "故事"
    },
    {
      "lesson": 14,
      "type": "fill_blank",
      "q": "她读不懂中文报纸，你____把那个新闻给她讲一下。",
      "options": [
        "故事",
        "最好",
        "有些",
        "一块儿",
        "表演"
      ],
      "answer": "最好"
    },
    {
      "lesson": 14,
      "type": "fill_blank",
      "q": "网站上已经可以看到晚会的视频了，咱们____看吧。",
      "options": [
        "故事",
        "最好",
        "有些",
        "一块儿",
        "表演"
      ],
      "answer": "一块儿"
    },
    {
      "lesson": 14,
      "type": "fill_blank",
      "q": "她学过____，可以跟你们一起准备这个节目。",
      "options": [
        "故事",
        "最好",
        "有些",
        "一块儿",
        "表演"
      ],
      "answer": "表演"
    },
    {
      "lesson": 14,
      "type": "fill_blank",
      "q": "你要____自己，这次一定能比上次更好！",
      "options": [
        "最后",
        "面前",
        "相信",
        "留学生",
        "忘记"
      ],
      "answer": "相信"
    },
    {
      "lesson": 14,
      "type": "fill_blank",
      "q": "我刚才想说什么？突然就____了。",
      "options": [
        "最后",
        "面前",
        "相信",
        "留学生",
        "忘记"
      ],
      "answer": "忘记"
    },
    {
      "lesson": 14,
      "type": "fill_blank",
      "q": "你们学校的____多吗？",
      "options": [
        "最后",
        "面前",
        "相信",
        "留学生",
        "忘记"
      ],
      "answer": "留学生"
    },
    {
      "lesson": 14,
      "type": "fill_blank",
      "q": "我不喜欢在很多人____表演。",
      "options": [
        "最后",
        "面前",
        "相信",
        "留学生",
        "忘记"
      ],
      "answer": "面前"
    },
    {
      "lesson": 14,
      "type": "fill_blank",
      "q": "我已经很努力了，希望____的成绩能好一些！",
      "options": [
        "最后",
        "面前",
        "相信",
        "留学生",
        "忘记"
      ],
      "answer": "最后"
    },
    {
      "lesson": 15,
      "type": "fill_blank",
      "q": "我爷爷喜欢____花，他家有很多漂亮的花。",
      "options": [
        "段",
        "养",
        "外地",
        "遇见",
        "有名"
      ],
      "answer": "养"
    },
    {
      "lesson": 15,
      "type": "fill_blank",
      "q": "昨天我在公园____了一位老朋友，聊了很久。",
      "options": [
        "段",
        "养",
        "外地",
        "遇见",
        "有名"
      ],
      "answer": "遇见"
    },
    {
      "lesson": 15,
      "type": "fill_blank",
      "q": "他是从____来的，还不太习惯这里的天气。",
      "options": [
        "段",
        "养",
        "外地",
        "遇见",
        "有名"
      ],
      "answer": "外地"
    },
    {
      "lesson": 15,
      "type": "fill_blank",
      "q": "这家饭馆在我们城市很____，很多人都来这里吃饭。",
      "options": [
        "段",
        "养",
        "外地",
        "遇见",
        "有名"
      ],
      "answer": "有名"
    },
    {
      "lesson": 15,
      "type": "fill_blank",
      "q": "这本书我已经看了一____时间了，越看越觉得有意思。",
      "options": [
        "段",
        "养",
        "外地",
        "遇见",
        "有名"
      ],
      "answer": "段"
    },
    {
      "lesson": 15,
      "type": "fill_blank",
      "q": "今天是假期，人一定很多，____人少的时候再去吧。",
      "options": [
        "了解",
        "经过",
        "可是",
        "根据",
        "平时"
      ],
      "answer": "平时"
    },
    {
      "lesson": 15,
      "type": "fill_blank",
      "q": "进东门吧，进去以后会____一条很漂亮的小河。",
      "options": [
        "了解",
        "经过",
        "可是",
        "根据",
        "平时"
      ],
      "answer": "经过"
    },
    {
      "lesson": 15,
      "type": "fill_blank",
      "q": "我早就想去南京旅游了，____一直没时间去。",
      "options": [
        "了解",
        "经过",
        "可是",
        "根据",
        "平时"
      ],
      "answer": "可是"
    },
    {
      "lesson": 15,
      "type": "fill_blank",
      "q": "你可以____自己的兴趣来选择。",
      "options": [
        "了解",
        "经过",
        "可是",
        "根据",
        "平时"
      ],
      "answer": "根据"
    },
    {
      "lesson": 15,
      "type": "fill_blank",
      "q": "你对这座城市____多少？",
      "options": [
        "了解",
        "经过",
        "可是",
        "根据",
        "平时"
      ],
      "answer": "了解"
    },
    {
      "lesson": 16,
      "type": "fill_blank",
      "q": "小猫看到妈妈后马上____开嘴要吃的。",
      "options": [
        "照顾",
        "张",
        "饱",
        "奇怪",
        "脏"
      ],
      "answer": "张"
    },
    {
      "lesson": 16,
      "type": "fill_blank",
      "q": "这个电影介绍了怎么____离开爸爸妈妈的小动物。",
      "options": [
        "照顾",
        "张",
        "饱",
        "奇怪",
        "脏"
      ],
      "answer": "照顾"
    },
    {
      "lesson": 16,
      "type": "fill_blank",
      "q": "这只大熊猫没吃____，你看它还在找吃的东西呢。",
      "options": [
        "照顾",
        "张",
        "饱",
        "奇怪",
        "脏"
      ],
      "answer": "饱"
    },
    {
      "lesson": 16,
      "type": "fill_blank",
      "q": "这个饭馆的桌子这么____，碗也不干净，咱们换一家吧。",
      "options": [
        "照顾",
        "张",
        "饱",
        "奇怪",
        "脏"
      ],
      "answer": "脏"
    },
    {
      "lesson": 16,
      "type": "fill_blank",
      "q": "这只鸟好像飞不起来，而且吃东西的时候看起来也很____。",
      "options": [
        "照顾",
        "张",
        "饱",
        "奇怪",
        "脏"
      ],
      "answer": "奇怪"
    },
    {
      "lesson": 16,
      "type": "fill_blank",
      "q": "我的手机不见了，我找了____也没找到。",
      "options": [
        "认得",
        "关于",
        "其实",
        "一般",
        "半天"
      ],
      "answer": "半天"
    },
    {
      "lesson": 16,
      "type": "fill_blank",
      "q": "我忘了名字，是一本____动物的书。",
      "options": [
        "认得",
        "关于",
        "其实",
        "一般",
        "半天"
      ],
      "answer": "关于"
    },
    {
      "lesson": 16,
      "type": "fill_blank",
      "q": "我____它，这是我邻居家的小猫。",
      "options": [
        "认得",
        "关于",
        "其实",
        "一般",
        "半天"
      ],
      "answer": "认得"
    },
    {
      "lesson": 16,
      "type": "fill_blank",
      "q": "如果天气好，我____带孩子去公园里玩。",
      "options": [
        "认得",
        "关于",
        "其实",
        "一般",
        "半天"
      ],
      "answer": "一般"
    },
    {
      "lesson": 16,
      "type": "fill_blank",
      "q": "____我也不想去，但是妈妈希望我和弟弟一起去。",
      "options": [
        "认得",
        "关于",
        "其实",
        "一般",
        "半天"
      ],
      "answer": "其实"
    },
    {
      "lesson": 17,
      "type": "fill_blank",
      "q": "在生活中，因为不认真做错事情是很____的。",
      "options": [
        "常见",
        "方向",
        "回答",
        "难题",
        "同意"
      ],
      "answer": "常见"
    },
    {
      "lesson": 17,
      "type": "fill_blank",
      "q": "我认为大学的时候就应该选好以后工作的____。",
      "options": [
        "常见",
        "方向",
        "回答",
        "难题",
        "同意"
      ],
      "answer": "方向"
    },
    {
      "lesson": 17,
      "type": "fill_blank",
      "q": "他说的话我一句也不____，你也不要受他的影响。",
      "options": [
        "常见",
        "方向",
        "回答",
        "难题",
        "同意"
      ],
      "answer": "同意"
    },
    {
      "lesson": 17,
      "type": "fill_blank",
      "q": "这个问题我还没想清楚怎么____他。",
      "options": [
        "常见",
        "方向",
        "回答",
        "难题",
        "同意"
      ],
      "answer": "回答"
    },
    {
      "lesson": 17,
      "type": "fill_blank",
      "q": "对我来说，怎么让父母同意我的选择是一个____。",
      "options": [
        "常见",
        "方向",
        "回答",
        "难题",
        "同意"
      ],
      "answer": "难题"
    },
    {
      "lesson": 17,
      "type": "fill_blank",
      "q": "没有，还有几个人在____问李老师问题。",
      "options": [
        "到处",
        "比如",
        "继续",
        "有关",
        "认为"
      ],
      "answer": "继续"
    },
    {
      "lesson": 17,
      "type": "fill_blank",
      "q": "你为什么____找我？有什么急事？",
      "options": [
        "到处",
        "比如",
        "继续",
        "有关",
        "认为"
      ],
      "answer": "到处"
    },
    {
      "lesson": 17,
      "type": "fill_blank",
      "q": "我____汉字有点儿难，但是也非常有意思。",
      "options": [
        "到处",
        "比如",
        "继续",
        "有关",
        "认为"
      ],
      "answer": "认为"
    },
    {
      "lesson": 17,
      "type": "fill_blank",
      "q": "今天下午的会议跟留学生____吗？",
      "options": [
        "到处",
        "比如",
        "继续",
        "有关",
        "认为"
      ],
      "answer": "有关"
    },
    {
      "lesson": 17,
      "type": "fill_blank",
      "q": "中国的很多城市历史都很长，____北京、南京、西安。",
      "options": [
        "到处",
        "比如",
        "继续",
        "有关",
        "认为"
      ],
      "answer": "比如"
    },
    {
      "lesson": 18,
      "type": "fill_blank",
      "q": "我____来中国几个月，还没在中国过过春节。",
      "options": [
        "刚",
        "总",
        "起",
        "收",
        "见面"
      ],
      "answer": "刚"
    },
    {
      "lesson": 18,
      "type": "fill_blank",
      "q": "这是我给您和叔叔准备的小礼物，请您____下。",
      "options": [
        "刚",
        "总",
        "起",
        "收",
        "见面"
      ],
      "answer": "收"
    },
    {
      "lesson": 18,
      "type": "fill_blank",
      "q": "过年的时候，小孩子____会收到大人给的红包。",
      "options": [
        "刚",
        "总",
        "起",
        "收",
        "见面"
      ],
      "answer": "总"
    },
    {
      "lesson": 18,
      "type": "fill_blank",
      "q": "从上个月____，妈妈就开始为春节做准备了。",
      "options": [
        "刚",
        "总",
        "起",
        "收",
        "见面"
      ],
      "answer": "起"
    },
    {
      "lesson": 18,
      "type": "fill_blank",
      "q": "春节的时候只要有时间，就一定要跟小时候的朋友们____。",
      "options": [
        "刚",
        "总",
        "起",
        "收",
        "见面"
      ],
      "answer": "见面"
    },
    {
      "lesson": 18,
      "type": "fill_blank",
      "q": "你想____过今年的春节？",
      "options": [
        "完成",
        "坚持",
        "发生",
        "怎样",
        "大概"
      ],
      "answer": "怎样"
    },
    {
      "lesson": 18,
      "type": "fill_blank",
      "q": "这一年____了很多开心的事。",
      "options": [
        "完成",
        "坚持",
        "发生",
        "怎样",
        "大概"
      ],
      "answer": "发生"
    },
    {
      "lesson": 18,
      "type": "fill_blank",
      "q": "我回家住____三四天，然后出去旅游。",
      "options": [
        "完成",
        "坚持",
        "发生",
        "怎样",
        "大概"
      ],
      "answer": "大概"
    },
    {
      "lesson": 18,
      "type": "fill_blank",
      "q": "我一定要____到12点，新的一年开始以后再睡觉。",
      "options": [
        "完成",
        "坚持",
        "发生",
        "怎样",
        "大概"
      ],
      "answer": "坚持"
    },
    {
      "lesson": 18,
      "type": "fill_blank",
      "q": "新年就要到了，可是今年的目标还没____呢。",
      "options": [
        "完成",
        "坚持",
        "发生",
        "怎样",
        "大概"
      ],
      "answer": "完成"
    }
  ],
  "4": [
    {
      "lesson": 1,
      "type": "fill_blank",
      "q": "她____了三年的奖学金，高兴极了。",
      "options": [
        "入学",
        "签证",
        "获得",
        "专业",
        "食堂"
      ],
      "answer": "获得"
    },
    {
      "lesson": 1,
      "type": "fill_blank",
      "q": "我是2024年____的，学的是国际经济专业。",
      "options": [
        "入学",
        "签证",
        "获得",
        "专业",
        "食堂"
      ],
      "answer": "入学"
    },
    {
      "lesson": 1,
      "type": "fill_blank",
      "q": "我打算考研究生，提高自己的____水平。",
      "options": [
        "入学",
        "签证",
        "获得",
        "专业",
        "食堂"
      ],
      "answer": "专业"
    },
    {
      "lesson": 1,
      "type": "fill_blank",
      "q": "咱们晚上别去____吃饭了，我请你出去吃饭吧。",
      "options": [
        "入学",
        "签证",
        "获得",
        "专业",
        "食堂"
      ],
      "answer": "食堂"
    },
    {
      "lesson": 1,
      "type": "fill_blank",
      "q": "王经理今天下午去办____了，您明天再来找他吧。",
      "options": [
        "入学",
        "签证",
        "获得",
        "专业",
        "食堂"
      ],
      "answer": "签证"
    },
    {
      "lesson": 2,
      "type": "fill_blank",
      "q": "这个小区环境好，____也不高，一个月才5000元。",
      "options": [
        "收拾",
        "房租",
        "入住",
        "租",
        "查看"
      ],
      "answer": "房租"
    },
    {
      "lesson": 2,
      "type": "fill_blank",
      "q": "要____一个好房子也不容易，需要多多比较。",
      "options": [
        "收拾",
        "房租",
        "入住",
        "租",
        "查看"
      ],
      "answer": "租"
    },
    {
      "lesson": 2,
      "type": "fill_blank",
      "q": "我女儿每天都把房间____得干干净净的。",
      "options": [
        "收拾",
        "房租",
        "入住",
        "租",
        "查看"
      ],
      "answer": "收拾"
    },
    {
      "lesson": 2,
      "type": "fill_blank",
      "q": "这次比赛的通知已经发到大家的邮箱了，请注意____。",
      "options": [
        "收拾",
        "房租",
        "入住",
        "租",
        "查看"
      ],
      "answer": "查看"
    },
    {
      "lesson": 2,
      "type": "fill_blank",
      "q": "____后我发现，宾馆房间的灯是坏的。",
      "options": [
        "收拾",
        "房租",
        "入住",
        "租",
        "查看"
      ],
      "answer": "入住"
    },
    {
      "lesson": 3,
      "type": "fill_blank",
      "q": "丽丽去快递站拿快递时，又____了一个快递。",
      "options": [
        "结账",
        "于是",
        "转",
        "寄",
        "正好"
      ],
      "answer": "寄"
    },
    {
      "lesson": 3,
      "type": "fill_blank",
      "q": "从这儿走到十字路口，再向左____，就是超市了。",
      "options": [
        "结账",
        "于是",
        "转",
        "寄",
        "正好"
      ],
      "answer": "转"
    },
    {
      "lesson": 3,
      "type": "fill_blank",
      "q": "在十字路口等了半个小时，他们也没来，____我就一个人去图书馆了。",
      "options": [
        "结账",
        "于是",
        "转",
        "寄",
        "正好"
      ],
      "answer": "于是"
    },
    {
      "lesson": 3,
      "type": "fill_blank",
      "q": "在商场购物的时候，我喜欢用信用卡____。",
      "options": [
        "结账",
        "于是",
        "转",
        "寄",
        "正好"
      ],
      "answer": "结账"
    },
    {
      "lesson": 3,
      "type": "fill_blank",
      "q": "我们到电影院的时候，电影____开始了。",
      "options": [
        "结账",
        "于是",
        "转",
        "寄",
        "正好"
      ],
      "answer": "正好"
    },
    {
      "lesson": 4,
      "type": "fill_blank",
      "q": "还____不少菜，我们带回家吃吧。",
      "options": [
        "停",
        "算",
        "剩",
        "联系",
        "之间"
      ],
      "answer": "剩"
    },
    {
      "lesson": 4,
      "type": "fill_blank",
      "q": "外面的雨____了，咱们出去走走吧。",
      "options": [
        "停",
        "算",
        "剩",
        "联系",
        "之间"
      ],
      "answer": "停"
    },
    {
      "lesson": 4,
      "type": "fill_blank",
      "q": "同学____应该互相帮助、互相学习。",
      "options": [
        "停",
        "算",
        "剩",
        "联系",
        "之间"
      ],
      "answer": "之间"
    },
    {
      "lesson": 4,
      "type": "fill_blank",
      "q": "今天我再准备一下材料，明天跟您____。",
      "options": [
        "停",
        "算",
        "剩",
        "联系",
        "之间"
      ],
      "answer": "联系"
    },
    {
      "lesson": 4,
      "type": "fill_blank",
      "q": "奶奶说她每天打扫房间，就____做运动了。",
      "options": [
        "停",
        "算",
        "剩",
        "联系",
        "之间"
      ],
      "answer": "算"
    },
    {
      "lesson": 5,
      "type": "fill_blank",
      "q": "家里没____了，你去超市买一瓶吧。",
      "options": [
        "熟",
        "敢",
        "油",
        "专门",
        "肚子"
      ],
      "answer": "油"
    },
    {
      "lesson": 5,
      "type": "fill_blank",
      "q": "这道菜看起来太辣了，我不____吃。",
      "options": [
        "熟",
        "敢",
        "油",
        "专门",
        "肚子"
      ],
      "answer": "敢"
    },
    {
      "lesson": 5,
      "type": "fill_blank",
      "q": "我____有点儿不舒服，想休息一下。",
      "options": [
        "熟",
        "敢",
        "油",
        "专门",
        "肚子"
      ],
      "answer": "肚子"
    },
    {
      "lesson": 5,
      "type": "fill_blank",
      "q": "已经煮了十多分钟了，饺子____了吧？",
      "options": [
        "熟",
        "敢",
        "油",
        "专门",
        "肚子"
      ],
      "answer": "熟"
    },
    {
      "lesson": 5,
      "type": "fill_blank",
      "q": "这是我____为你准备的礼物，希望你喜欢。",
      "options": [
        "熟",
        "敢",
        "油",
        "专门",
        "肚子"
      ],
      "answer": "专门"
    },
    {
      "lesson": 6,
      "type": "fill_blank",
      "q": "咱们过去问问____，看牙应该去几楼。",
      "options": [
        "地址",
        "咳嗽",
        "赶快",
        "护士",
        "严重"
      ],
      "answer": "护士"
    },
    {
      "lesson": 6,
      "type": "fill_blank",
      "q": "我这两天有点儿____，不知道是不是感冒了。",
      "options": [
        "地址",
        "咳嗽",
        "赶快",
        "护士",
        "严重"
      ],
      "answer": "咳嗽"
    },
    {
      "lesson": 6,
      "type": "fill_blank",
      "q": "把你的____给我吧，我给你寄点儿东西。",
      "options": [
        "地址",
        "咳嗽",
        "赶快",
        "护士",
        "严重"
      ],
      "answer": "地址"
    },
    {
      "lesson": 6,
      "type": "fill_blank",
      "q": "这个问题很____，我们必须马上想办法解决。",
      "options": [
        "地址",
        "咳嗽",
        "赶快",
        "护士",
        "严重"
      ],
      "answer": "严重"
    },
    {
      "lesson": 6,
      "type": "fill_blank",
      "q": "你都发烧好几天了，____去医院检查一下吧。",
      "options": [
        "地址",
        "咳嗽",
        "赶快",
        "护士",
        "严重"
      ],
      "answer": "赶快"
    },
    {
      "lesson": 7,
      "type": "fill_blank",
      "q": "发现问题以后，我们要____解决。",
      "options": [
        "改",
        "想法",
        "便于",
        "打扰",
        "及时"
      ],
      "answer": "及时"
    },
    {
      "lesson": 7,
      "type": "fill_blank",
      "q": "不好意思，这么晚还来____您休息。",
      "options": [
        "改",
        "想法",
        "便于",
        "打扰",
        "及时"
      ],
      "answer": "打扰"
    },
    {
      "lesson": 7,
      "type": "fill_blank",
      "q": "我刚才把家庭地址写错了，可以____一下吗？",
      "options": [
        "改",
        "想法",
        "便于",
        "打扰",
        "及时"
      ],
      "answer": "改"
    },
    {
      "lesson": 7,
      "type": "fill_blank",
      "q": "他和同事交流了一下，了解了大家的____。",
      "options": [
        "改",
        "想法",
        "便于",
        "打扰",
        "及时"
      ],
      "answer": "想法"
    },
    {
      "lesson": 7,
      "type": "fill_blank",
      "q": "老师把学习材料放到了网上，____学生们复习。",
      "options": [
        "改",
        "想法",
        "便于",
        "打扰",
        "及时"
      ],
      "answer": "便于"
    },
    {
      "lesson": 8,
      "type": "fill_blank",
      "q": "从北京____高铁去上海，四五个小时就能到，特别快。",
      "options": [
        "戴",
        "主意",
        "乘坐",
        "提醒",
        "紧张"
      ],
      "answer": "乘坐"
    },
    {
      "lesson": 8,
      "type": "fill_blank",
      "q": "下雨天妈妈总是____我，出门时别忘了带雨伞。",
      "options": [
        "戴",
        "主意",
        "乘坐",
        "提醒",
        "紧张"
      ],
      "answer": "提醒"
    },
    {
      "lesson": 8,
      "type": "fill_blank",
      "q": "夏天比较热，出汗多，所以我一般不____手表。",
      "options": [
        "戴",
        "主意",
        "乘坐",
        "提醒",
        "紧张"
      ],
      "answer": "戴"
    },
    {
      "lesson": 8,
      "type": "fill_blank",
      "q": "他今天是第一次参加比赛，所以十分____。",
      "options": [
        "戴",
        "主意",
        "乘坐",
        "提醒",
        "紧张"
      ],
      "answer": "紧张"
    },
    {
      "lesson": 8,
      "type": "fill_blank",
      "q": "大家正不知道怎么办时，小文想出了一个好____。",
      "options": [
        "戴",
        "主意",
        "乘坐",
        "提醒",
        "紧张"
      ],
      "answer": "主意"
    },
    {
      "lesson": 9,
      "type": "fill_blank",
      "q": "这次比赛____了很多同学参加，大家都表现得非常积极。",
      "options": [
        "祝",
        "尤其",
        "性格",
        "吸引",
        "负责"
      ],
      "answer": "吸引"
    },
    {
      "lesson": 9,
      "type": "fill_blank",
      "q": "我特别喜欢吃水果，____喜欢吃香蕉。",
      "options": [
        "祝",
        "尤其",
        "性格",
        "吸引",
        "负责"
      ],
      "answer": "尤其"
    },
    {
      "lesson": 9,
      "type": "fill_blank",
      "q": "今天是妈妈的生日，我____她永远年轻、美丽。",
      "options": [
        "祝",
        "尤其",
        "性格",
        "吸引",
        "负责"
      ],
      "answer": "祝"
    },
    {
      "lesson": 9,
      "type": "fill_blank",
      "q": "人要对自己说过的话____，说到就一定要做到。",
      "options": [
        "祝",
        "尤其",
        "性格",
        "吸引",
        "负责"
      ],
      "answer": "负责"
    },
    {
      "lesson": 9,
      "type": "fill_blank",
      "q": "这位新同事做事积极，____也很好，大家都很喜欢她。",
      "options": [
        "祝",
        "尤其",
        "性格",
        "吸引",
        "负责"
      ],
      "answer": "性格"
    },
    {
      "lesson": 10,
      "type": "fill_blank",
      "q": "这个时候你还是不要乱说话，否则可能会____更大的误会。",
      "options": [
        "此外",
        "节约",
        "引起",
        "厚",
        "举办"
      ],
      "answer": "引起"
    },
    {
      "lesson": 10,
      "type": "fill_blank",
      "q": "为了保护环境，我们学校每年都____垃圾分类活动。",
      "options": [
        "此外",
        "节约",
        "引起",
        "厚",
        "举办"
      ],
      "answer": "举办"
    },
    {
      "lesson": 10,
      "type": "fill_blank",
      "q": "老师说我们一定要学好知识、打好基础，____，还要多出去走走。",
      "options": [
        "此外",
        "节约",
        "引起",
        "厚",
        "举办"
      ],
      "answer": "此外"
    },
    {
      "lesson": 10,
      "type": "fill_blank",
      "q": "这本书太____了，一个星期都看不完。",
      "options": [
        "此外",
        "节约",
        "引起",
        "厚",
        "举办"
      ],
      "answer": "厚"
    },
    {
      "lesson": 10,
      "type": "fill_blank",
      "q": "每个人平时都应该注意____用水，不要浪费。",
      "options": [
        "此外",
        "节约",
        "引起",
        "厚",
        "举办"
      ],
      "answer": "节约"
    },
    {
      "lesson": 11,
      "type": "fill_blank",
      "q": "即使每天工作很忙，我也会____出时间读书。",
      "options": [
        "一生",
        "打招呼",
        "丰富",
        "留",
        "弹",
        "优秀"
      ],
      "answer": "留"
    },
    {
      "lesson": 11,
      "type": "fill_blank",
      "q": "我刚坐下，她就过来和我____。",
      "options": [
        "一生",
        "打招呼",
        "丰富",
        "留",
        "弹",
        "优秀"
      ],
      "answer": "打招呼"
    },
    {
      "lesson": 11,
      "type": "fill_blank",
      "q": "他____只做了一件事，那就是研究数学。",
      "options": [
        "一生",
        "打招呼",
        "丰富",
        "留",
        "弹",
        "优秀"
      ],
      "answer": "一生"
    },
    {
      "lesson": 11,
      "type": "fill_blank",
      "q": "小雪很喜欢____钢琴，每天都会练习至少两个小时。",
      "options": [
        "一生",
        "打招呼",
        "丰富",
        "留",
        "弹",
        "优秀"
      ],
      "answer": "弹"
    },
    {
      "lesson": 11,
      "type": "fill_blank",
      "q": "他非常____，把任务交给他，我很放心。",
      "options": [
        "一生",
        "打招呼",
        "丰富",
        "留",
        "弹",
        "优秀"
      ],
      "answer": "优秀"
    },
    {
      "lesson": 12,
      "type": "fill_blank",
      "q": "这位护士工作认真，最大的优点是遇到任何事情都很____。",
      "options": [
        "自",
        "无论",
        "允许",
        "冷静",
        "值",
        "鲜"
      ],
      "answer": "冷静"
    },
    {
      "lesson": 12,
      "type": "fill_blank",
      "q": "这家饭馆的汤味道特别____，每次来我都要点。",
      "options": [
        "自",
        "无论",
        "允许",
        "冷静",
        "值",
        "鲜"
      ],
      "answer": "鲜"
    },
    {
      "lesson": 12,
      "type": "fill_blank",
      "q": "____你多大，在父母眼里，你一直都是需要被照顾的孩子。",
      "options": [
        "自",
        "无论",
        "允许",
        "冷静",
        "值",
        "鲜"
      ],
      "answer": "无论"
    },
    {
      "lesson": 12,
      "type": "fill_blank",
      "q": "看到母亲那么喜欢这件毛衣，我觉得花多少钱都____了。",
      "options": [
        "自",
        "无论",
        "允许",
        "冷静",
        "值",
        "鲜"
      ],
      "answer": "值"
    },
    {
      "lesson": 12,
      "type": "fill_blank",
      "q": "我们换条路走吧，前面那个路口不____右转。",
      "options": [
        "自",
        "无论",
        "允许",
        "冷静",
        "值",
        "鲜"
      ],
      "answer": "允许"
    },
    {
      "lesson": 13,
      "type": "fill_blank",
      "q": "他在中国生活二十年了，生活习惯____和我们没什么不同。",
      "options": [
        "仍然",
        "已",
        "香",
        "之中",
        "有着",
        "出现"
      ],
      "answer": "已"
    },
    {
      "lesson": 13,
      "type": "fill_blank",
      "q": "有妈妈细心照顾，孩子们每天都生活在幸福____。",
      "options": [
        "仍然",
        "已",
        "香",
        "之中",
        "有着",
        "出现"
      ],
      "answer": "之中"
    },
    {
      "lesson": 13,
      "type": "fill_blank",
      "q": "妈妈终于____在车站出口，孩子们开心极了。",
      "options": [
        "仍然",
        "已",
        "香",
        "之中",
        "有着",
        "出现"
      ],
      "answer": "出现"
    },
    {
      "lesson": 13,
      "type": "fill_blank",
      "q": "虽然遇到了很大困难，他____坚持下来了。",
      "options": [
        "仍然",
        "已",
        "香",
        "之中",
        "有着",
        "出现"
      ],
      "answer": "仍然"
    },
    {
      "lesson": 13,
      "type": "fill_blank",
      "q": "这是什么咖啡？闻起来真____！",
      "options": [
        "仍然",
        "已",
        "香",
        "之中",
        "有着",
        "出现"
      ],
      "answer": "香"
    },
    {
      "lesson": 13,
      "type": "fill_blank",
      "q": "A：你去的那家动物园有____吗？ B：有，还有熊、大熊猫等好多种动物呢。",
      "options": [
        "到来",
        "老虎",
        "喊",
        "回忆",
        "千万",
        "巧"
      ],
      "answer": "老虎"
    },
    {
      "lesson": 13,
      "type": "fill_blank",
      "q": "A：虽然离开家已四十年，但我还会经常____起小时候在家时的生活。",
      "options": [
        "到来",
        "老虎",
        "喊",
        "回忆",
        "千万",
        "巧"
      ],
      "answer": "回忆"
    },
    {
      "lesson": 13,
      "type": "fill_blank",
      "q": "A：明天的活动你们一定要来，____别忘了。",
      "options": [
        "到来",
        "老虎",
        "喊",
        "回忆",
        "千万",
        "巧"
      ],
      "answer": "千万"
    },
    {
      "lesson": 13,
      "type": "fill_blank",
      "q": "A：我刚才____了你几遍，你都没看我。 B：对不起，我戴着耳机呢，没听见。",
      "options": [
        "到来",
        "老虎",
        "喊",
        "回忆",
        "千万",
        "巧"
      ],
      "answer": "喊"
    },
    {
      "lesson": 13,
      "type": "fill_blank",
      "q": "A：没想到咱们在机场遇见了，真是太____了。",
      "options": [
        "到来",
        "老虎",
        "喊",
        "回忆",
        "千万",
        "巧"
      ],
      "answer": "巧"
    },
    {
      "lesson": 14,
      "type": "fill_blank",
      "q": "这家饭馆不仅菜好吃，服务员服务____也特别好，所以我们经常来。",
      "options": [
        "暂时",
        "表示",
        "减",
        "态度",
        "两",
        "缺"
      ],
      "answer": "态度"
    },
    {
      "lesson": 14,
      "type": "fill_blank",
      "q": "茶叶一次不用买太多，买六____就够喝一段时间了。",
      "options": [
        "暂时",
        "表示",
        "减",
        "态度",
        "两",
        "缺"
      ],
      "answer": "两"
    },
    {
      "lesson": 14,
      "type": "fill_blank",
      "q": "马上到景区了，大家准备下车，不需要的东西可以____放在车上。",
      "options": [
        "暂时",
        "表示",
        "减",
        "态度",
        "两",
        "缺"
      ],
      "answer": "暂时"
    },
    {
      "lesson": 14,
      "type": "fill_blank",
      "q": "网上商店正在做活动，除了直接降价外，还有满100____30的活动，挺值的。",
      "options": [
        "暂时",
        "表示",
        "减",
        "态度",
        "两",
        "缺"
      ],
      "answer": "减"
    },
    {
      "lesson": 14,
      "type": "fill_blank",
      "q": "我要买的那个手机现在____货，过几天再去看看来没来货。",
      "options": [
        "暂时",
        "表示",
        "减",
        "态度",
        "两",
        "缺"
      ],
      "answer": "缺"
    },
    {
      "lesson": 14,
      "type": "fill_blank",
      "q": "高医生____，病人过几天如果没什么问题就可以出院了。",
      "options": [
        "暂时",
        "表示",
        "减",
        "态度",
        "两",
        "缺"
      ],
      "answer": "表示"
    },
    {
      "lesson": 14,
      "type": "fill_blank",
      "q": "B：是的，他们____学习成绩优秀，还经常帮助别人。",
      "options": [
        "许多",
        "者",
        "不光",
        "分为",
        "友好",
        "顾客"
      ],
      "answer": "不光"
    },
    {
      "lesson": 14,
      "type": "fill_blank",
      "q": "B：嗯，他们的商品种类多、价格合适，所以很多____都喜欢来这里买东西。",
      "options": [
        "许多",
        "者",
        "不光",
        "分为",
        "友好",
        "顾客"
      ],
      "answer": "顾客"
    },
    {
      "lesson": 14,
      "type": "fill_blank",
      "q": "B：这座桥全长1670米，____上下两层，是长江上的第一座大桥。",
      "options": [
        "许多",
        "者",
        "不光",
        "分为",
        "友好",
        "顾客"
      ],
      "answer": "分为"
    },
    {
      "lesson": 14,
      "type": "fill_blank",
      "q": "A：这个动物园虽然比较远，但动物特别多，有____我以前没见过的动物。",
      "options": [
        "许多",
        "者",
        "不光",
        "分为",
        "友好",
        "顾客"
      ],
      "answer": "许多"
    },
    {
      "lesson": 15,
      "type": "fill_blank",
      "q": "你这么努力，这次考试____能通过。",
      "options": [
        "考虑",
        "笔试",
        "不论",
        "消息",
        "肯定",
        "负责人"
      ],
      "answer": "肯定"
    },
    {
      "lesson": 15,
      "type": "fill_blank",
      "q": "您有什么问题，可以直接跟____联系。",
      "options": [
        "考虑",
        "笔试",
        "不论",
        "消息",
        "肯定",
        "负责人"
      ],
      "answer": "负责人"
    },
    {
      "lesson": 15,
      "type": "fill_blank",
      "q": "____你同不同意，我都会按照计划去做。",
      "options": [
        "考虑",
        "笔试",
        "不论",
        "消息",
        "肯定",
        "负责人"
      ],
      "answer": "不论"
    },
    {
      "lesson": 15,
      "type": "fill_blank",
      "q": "这件事比较重要，我需要再认真____一下。",
      "options": [
        "考虑",
        "笔试",
        "不论",
        "消息",
        "肯定",
        "负责人"
      ],
      "answer": "考虑"
    },
    {
      "lesson": 15,
      "type": "fill_blank",
      "q": "我们要先进行____，了解一下大家的专业能力。",
      "options": [
        "考虑",
        "笔试",
        "不论",
        "消息",
        "肯定",
        "负责人"
      ],
      "answer": "笔试"
    },
    {
      "lesson": 15,
      "type": "fill_blank",
      "q": "我已经等了好几天了，还是没有收到他的____。",
      "options": [
        "考虑",
        "笔试",
        "不论",
        "消息",
        "肯定",
        "负责人"
      ],
      "answer": "消息"
    },
    {
      "lesson": 15,
      "type": "fill_blank",
      "q": "A：你知道这道题的____吗？ B：知道，我已经写在纸上了。",
      "options": [
        "能够",
        "理发",
        "答案",
        "工厂",
        "激动",
        "职业"
      ],
      "answer": "答案"
    },
    {
      "lesson": 15,
      "type": "fill_blank",
      "q": "B：是的，我____得昨天晚上都没睡好。",
      "options": [
        "能够",
        "理发",
        "答案",
        "工厂",
        "激动",
        "职业"
      ],
      "answer": "激动"
    },
    {
      "lesson": 15,
      "type": "fill_blank",
      "q": "B：我已经____和中国朋友进行简单交流了。",
      "options": [
        "能够",
        "理发",
        "答案",
        "工厂",
        "激动",
        "职业"
      ],
      "answer": "能够"
    },
    {
      "lesson": 15,
      "type": "fill_blank",
      "q": "A：下午我去____，你想跟我一起去吗？",
      "options": [
        "能够",
        "理发",
        "答案",
        "工厂",
        "激动",
        "职业"
      ],
      "answer": "理发"
    },
    {
      "lesson": 16,
      "type": "fill_blank",
      "q": "要想提高成绩，____是坚持每天复习。",
      "options": [
        "等到",
        "关键",
        "例子",
        "本来",
        "确实",
        "可惜"
      ],
      "answer": "关键"
    },
    {
      "lesson": 16,
      "type": "fill_blank",
      "q": "他____说得很对，我也同意他的看法。",
      "options": [
        "等到",
        "关键",
        "例子",
        "本来",
        "确实",
        "可惜"
      ],
      "answer": "确实"
    },
    {
      "lesson": 16,
      "type": "fill_blank",
      "q": "你没能参加文化节活动，真是太____了。",
      "options": [
        "等到",
        "关键",
        "例子",
        "本来",
        "确实",
        "可惜"
      ],
      "answer": "可惜"
    },
    {
      "lesson": 16,
      "type": "fill_blank",
      "q": "____工作不那么忙了，我想和家人去旅游。",
      "options": [
        "等到",
        "关键",
        "例子",
        "本来",
        "确实",
        "可惜"
      ],
      "answer": "等到"
    },
    {
      "lesson": 16,
      "type": "fill_blank",
      "q": "我____打算周末出去玩，可是后来有事，就没去成。",
      "options": [
        "等到",
        "关键",
        "例子",
        "本来",
        "确实",
        "可惜"
      ],
      "answer": "本来"
    },
    {
      "lesson": 16,
      "type": "fill_blank",
      "q": "王老师讲课时常常会用一些____，帮助学生们更好地理解。",
      "options": [
        "等到",
        "关键",
        "例子",
        "本来",
        "确实",
        "可惜"
      ],
      "answer": "例子"
    },
    {
      "lesson": 16,
      "type": "fill_blank",
      "q": "A：这次公司招聘的____是什么？ B：至少有五年的工作经验。",
      "options": [
        "约",
        "标准",
        "相反",
        "详细",
        "无法",
        "一切"
      ],
      "answer": "标准"
    },
    {
      "lesson": 16,
      "type": "fill_blank",
      "q": "A：老师，这个问题可以讲得再____一点儿吗？",
      "options": [
        "约",
        "标准",
        "相反",
        "详细",
        "无法",
        "一切"
      ],
      "answer": "详细"
    },
    {
      "lesson": 16,
      "type": "fill_blank",
      "q": "A：我以为他会同意，没想到结果正好____。",
      "options": [
        "约",
        "标准",
        "相反",
        "详细",
        "无法",
        "一切"
      ],
      "answer": "相反"
    },
    {
      "lesson": 16,
      "type": "fill_blank",
      "q": "A：经理，我明天有事，____参加会议，想跟您请假。",
      "options": [
        "约",
        "标准",
        "相反",
        "详细",
        "无法",
        "一切"
      ],
      "answer": "无法"
    },
    {
      "lesson": 17,
      "type": "fill_blank",
      "q": "随着____的发展，人们的生活方式发生了很大的变化。",
      "options": [
        "趟",
        "科学",
        "路过",
        "会员",
        "酸奶",
        "健身"
      ],
      "answer": "科学"
    },
    {
      "lesson": 17,
      "type": "fill_blank",
      "q": "昨天我在回家的路上____了一家新开的咖啡店。",
      "options": [
        "趟",
        "科学",
        "路过",
        "会员",
        "酸奶",
        "健身"
      ],
      "answer": "路过"
    },
    {
      "lesson": 17,
      "type": "fill_blank",
      "q": "我吃完晚饭后都会去____，已经坚持两年多了。",
      "options": [
        "趟",
        "科学",
        "路过",
        "会员",
        "酸奶",
        "健身"
      ],
      "answer": "健身"
    },
    {
      "lesson": 17,
      "type": "fill_blank",
      "q": "她早上一般都会喝杯____，觉得这样对身体有好处。",
      "options": [
        "趟",
        "科学",
        "路过",
        "会员",
        "酸奶",
        "健身"
      ],
      "answer": "酸奶"
    },
    {
      "lesson": 17,
      "type": "fill_blank",
      "q": "明天我要去一____上海，咱们下周再约时间见面吧。",
      "options": [
        "趟",
        "科学",
        "路过",
        "会员",
        "酸奶",
        "健身"
      ],
      "answer": "趟"
    },
    {
      "lesson": 17,
      "type": "fill_blank",
      "q": "B：三比二，我们球队最后____了。",
      "options": [
        "队",
        "赢",
        "准确",
        "梦想",
        "其中",
        "不断"
      ],
      "answer": "赢"
    },
    {
      "lesson": 17,
      "type": "fill_blank",
      "q": "B：他的____是当一名医生。",
      "options": [
        "队",
        "赢",
        "准确",
        "梦想",
        "其中",
        "不断"
      ],
      "answer": "梦想"
    },
    {
      "lesson": 17,
      "type": "fill_blank",
      "q": "A：您看我这个句子写得对吗？ B：不太____，你再检查一下吧。",
      "options": [
        "队",
        "赢",
        "准确",
        "梦想",
        "其中",
        "不断"
      ],
      "answer": "准确"
    },
    {
      "lesson": 17,
      "type": "fill_blank",
      "q": "B：公司给我们的任务____增加，我们越来越忙了。",
      "options": [
        "队",
        "赢",
        "准确",
        "梦想",
        "其中",
        "不断"
      ],
      "answer": "不断"
    },
    {
      "lesson": 17,
      "type": "fill_blank",
      "q": "A：听说你进入了学校的乒乓球____？",
      "options": [
        "队",
        "赢",
        "准确",
        "梦想",
        "其中",
        "不断"
      ],
      "answer": "队"
    },
    {
      "lesson": 18,
      "type": "fill_blank",
      "q": "请大家____一下，我手里拿的是什么东西？",
      "options": [
        "互联网",
        "猜",
        "提出",
        "按",
        "差点儿",
        "各地"
      ],
      "answer": "猜"
    },
    {
      "lesson": 18,
      "type": "fill_blank",
      "q": "你从手机上打开使用说明，____说明一步一步做就行了。",
      "options": [
        "互联网",
        "猜",
        "提出",
        "按",
        "差点儿",
        "各地"
      ],
      "answer": "按"
    },
    {
      "lesson": 18,
      "type": "fill_blank",
      "q": "春节前，____火车站都增加了服务人员，保证大家出行安全。",
      "options": [
        "互联网",
        "猜",
        "提出",
        "按",
        "差点儿",
        "各地"
      ],
      "answer": "各地"
    },
    {
      "lesson": 18,
      "type": "fill_blank",
      "q": "他们____了一个能够更好地保护环境的建议。",
      "options": [
        "互联网",
        "猜",
        "提出",
        "按",
        "差点儿",
        "各地"
      ],
      "answer": "提出"
    },
    {
      "lesson": 18,
      "type": "fill_blank",
      "q": "由于早上起晚了，他们____没赶上飞机。",
      "options": [
        "互联网",
        "猜",
        "提出",
        "按",
        "差点儿",
        "各地"
      ],
      "answer": "差点儿"
    },
    {
      "lesson": 18,
      "type": "fill_blank",
      "q": "____让我们的生活越来越方便，我们可以在网上购物。",
      "options": [
        "互联网",
        "猜",
        "提出",
        "按",
        "差点儿",
        "各地"
      ],
      "answer": "互联网"
    },
    {
      "lesson": 18,
      "type": "fill_blank",
      "q": "B：我们周五开个会，____下怎么解决这个问题。",
      "options": [
        "推出",
        "不必",
        "到底",
        "讨论",
        "仅",
        "取"
      ],
      "answer": "讨论"
    },
    {
      "lesson": 18,
      "type": "fill_blank",
      "q": "B：您好，这是我们新____的一道菜，叫香辣鱼块。",
      "options": [
        "推出",
        "不必",
        "到底",
        "讨论",
        "仅",
        "取"
      ],
      "answer": "推出"
    },
    {
      "lesson": 18,
      "type": "fill_blank",
      "q": "A：我去____个快递，顺便买个早餐，你想吃什么？",
      "options": [
        "推出",
        "不必",
        "到底",
        "讨论",
        "仅",
        "取"
      ],
      "answer": "取"
    },
    {
      "lesson": 18,
      "type": "fill_blank",
      "q": "B：你用吧，____还给我了，我还有一把。",
      "options": [
        "推出",
        "不必",
        "到底",
        "讨论",
        "仅",
        "取"
      ],
      "answer": "不必"
    },
    {
      "lesson": 19,
      "type": "fill_blank",
      "q": "那部作品写得很棒，给我们____了很深的印象。",
      "options": [
        "文字",
        "留下",
        "内心",
        "艺术",
        "自信",
        "邀请"
      ],
      "answer": "留下"
    },
    {
      "lesson": 19,
      "type": "fill_blank",
      "q": "收到演出____后，他们马上就开始排新节目。",
      "options": [
        "文字",
        "留下",
        "内心",
        "艺术",
        "自信",
        "邀请"
      ],
      "answer": "邀请"
    },
    {
      "lesson": 19,
      "type": "fill_blank",
      "q": "今年的____节，刘小雪参加了话剧表演。",
      "options": [
        "文字",
        "留下",
        "内心",
        "艺术",
        "自信",
        "邀请"
      ],
      "answer": "艺术"
    },
    {
      "lesson": 19,
      "type": "fill_blank",
      "q": "虽然没说什么，但是我____很感动。",
      "options": [
        "文字",
        "留下",
        "内心",
        "艺术",
        "自信",
        "邀请"
      ],
      "answer": "内心"
    },
    {
      "lesson": 19,
      "type": "fill_blank",
      "q": "妈妈总是鼓励我要____，相信自己一定能做好。",
      "options": [
        "文字",
        "留下",
        "内心",
        "艺术",
        "自信",
        "邀请"
      ],
      "answer": "自信"
    },
    {
      "lesson": 19,
      "type": "fill_blank",
      "q": "这部小说的____很美，我都看了好几遍了。",
      "options": [
        "文字",
        "留下",
        "内心",
        "艺术",
        "自信",
        "邀请"
      ],
      "answer": "文字"
    },
    {
      "lesson": 19,
      "type": "fill_blank",
      "q": "A：女儿马上放假了，今年咱们全家去哪儿____？",
      "options": [
        "作家",
        "文章",
        "点头",
        "庆祝",
        "度假",
        "转发"
      ],
      "answer": "度假"
    },
    {
      "lesson": 19,
      "type": "fill_blank",
      "q": "B：你理解这篇____的意思了吗？你要在理解的基础上记忆。",
      "options": [
        "作家",
        "文章",
        "点头",
        "庆祝",
        "度假",
        "转发"
      ],
      "answer": "文章"
    },
    {
      "lesson": 19,
      "type": "fill_blank",
      "q": "B：好啊，我再给她做几个她爱吃的菜，一起____一下。",
      "options": [
        "作家",
        "文章",
        "点头",
        "庆祝",
        "度假",
        "转发"
      ],
      "answer": "庆祝"
    },
    {
      "lesson": 19,
      "type": "fill_blank",
      "q": "B：是啊，这个作者是现在最受欢迎的青年____。",
      "options": [
        "作家",
        "文章",
        "点头",
        "庆祝",
        "度假",
        "转发"
      ],
      "answer": "作家"
    },
    {
      "lesson": 20,
      "type": "fill_blank",
      "q": "我们还没有看清楚，一____火车就快速开了过去。",
      "options": [
        "总结",
        "百分之",
        "登机",
        "烦恼",
        "特点",
        "列"
      ],
      "answer": "列"
    },
    {
      "lesson": 20,
      "type": "fill_blank",
      "q": "四点开始____，我们准备下午两点到机场。",
      "options": [
        "总结",
        "百分之",
        "登机",
        "烦恼",
        "特点",
        "列"
      ],
      "answer": "登机"
    },
    {
      "lesson": 20,
      "type": "fill_blank",
      "q": "经过努力，我们完成了一个大项目，得好好____下经验。",
      "options": [
        "总结",
        "百分之",
        "登机",
        "烦恼",
        "特点",
        "列"
      ],
      "answer": "总结"
    },
    {
      "lesson": 20,
      "type": "fill_blank",
      "q": "我心情不好的时候，就会听音乐，这样能让我暂时忘记____。",
      "options": [
        "总结",
        "百分之",
        "登机",
        "烦恼",
        "特点",
        "列"
      ],
      "answer": "烦恼"
    },
    {
      "lesson": 20,
      "type": "fill_blank",
      "q": "由于有____八十五的人支持，这项建议终于通过了。",
      "options": [
        "总结",
        "百分之",
        "登机",
        "烦恼",
        "特点",
        "列"
      ],
      "answer": "百分之"
    },
    {
      "lesson": 20,
      "type": "fill_blank",
      "q": "这个手机的____是拍照好看，很适合年轻人。",
      "options": [
        "总结",
        "百分之",
        "登机",
        "烦恼",
        "特点",
        "列"
      ],
      "answer": "特点"
    },
    {
      "lesson": 20,
      "type": "fill_blank",
      "q": "A：您好，您对我们的服务有什么____吗？ B：没有，挺好的。",
      "options": [
        "旅客",
        "流利",
        "意见",
        "难道",
        "转机",
        "解释"
      ],
      "answer": "意见"
    },
    {
      "lesson": 20,
      "type": "fill_blank",
      "q": "A：这次出国旅行，你们也要____吗？",
      "options": [
        "旅客",
        "流利",
        "意见",
        "难道",
        "转机",
        "解释"
      ],
      "answer": "转机"
    },
    {
      "lesson": 20,
      "type": "fill_blank",
      "q": "A：这位____，请问您有什么需要？ B：我想要一杯水。",
      "options": [
        "旅客",
        "流利",
        "意见",
        "难道",
        "转机",
        "解释"
      ],
      "answer": "旅客"
    },
    {
      "lesson": 20,
      "type": "fill_blank",
      "q": "A：你中文说得真____！学了多久了？",
      "options": [
        "旅客",
        "流利",
        "意见",
        "难道",
        "转机",
        "解释"
      ],
      "answer": "流利"
    }
  ]
};

/** Helper parse chuỗi RAW_VOCAB ('bài|Chữ Hán|Pinyin|Nghĩa|Ví dụ Hán|Nghĩa ví dụ') thành object */
export function parseRawVocab(rawLines = []) {
  return rawLines.map((line) => {
    const [lesson, hanzi, pinyin, meaning, exHanzi = '', exVi = ''] = line.split('|');
    return {
      lesson: Number(lesson),
      hanzi,
      pinyin,
      meaning,
      example: { hanzi: exHanzi, vi: exVi },
    };
  });
}

export const HSK_MASTER_DATA = {
  meta: HSK_META,
  raw_vocab: HSK_RAW_VOCAB,
  texts: HSK_TEXTS,
  exercises: HSK_EXERCISES,
};

export default HSK_MASTER_DATA;
