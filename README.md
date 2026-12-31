# 汉语说 · Hán Ngữ Nói

App PWA học tiếng Trung **qua nói chuyện**. Học chữ ngay lúc nói. Dựa trên giao diện và dữ liệu của [Chi-na](https://github.com/sunshine1102/Chi-na), nhưng lấy việc nói làm trung tâm.

## Tính năng

**Tab Nói (màn chính)**
- Nói hoặc gõ tiếng Trung, AI đáp lại như người thật. Câu trả lời có pinyin trên chữ và nghĩa tiếng Việt.
- **Nói Việt (chưa biết nói):** bạn nói tiếng Việt, AI dạy câu đó bằng tiếng Trung. Bạn đọc lại, thấy ổn thì bấm gửi vào cuộc chat.
- Chấm phát âm từng chữ. Xanh là đúng, vàng là sai thanh, đỏ là sai chữ hoặc thiếu chữ.
- AI sửa câu bạn nói sai, đưa câu đúng để bạn nghe và đọc lại.
- **Bộ từ theo chủ đề:** AI đoán chủ đề đang nói (Ăn uống, Đi chợ...) rồi tự mở khoảng 12 từ mới liên quan. Có thể lưu tất cả, hoặc bấm 🔄 để lấy thêm.
- Chạm vào chữ thì mở thẻ chữ: nghĩa, nút nghe, hình động nét viết, tập viết bằng ngón tay, nói thử, lưu vào sổ.
- **Bài tập về nhà:** khi có mạng, AI giao 6 bài luyện nói (đọc to, dịch Việt sang Trung, trả lời câu hỏi). Bài dựa trên buổi nói hôm nay và sổ chữ. App tự giao sau 4 câu nói trong ngày, hoặc khi bạn mở mục Bài tập.
- Gợi ý câu trả lời: chạm để nghe và nói thử.

**Thêm:**
- **AI nhớ về bạn:** cứ 6 câu bạn nói, AI ghi lại một hồ sơ ngắn (tên, công việc, sở thích, lỗi hay mắc). Buổi sau AI hỏi han đúng chuyện của bạn. Xem, sửa, xoá được trong ⚙.
- **Sao lưu / khôi phục:** trong ⚙, có Copy hoặc Tải file, rồi Dán hoặc Mở file ở máy khác. Bản sao lưu không bao giờ chứa API key.
- **Nút "Cài app"** trên thanh đầu. Trên iPhone, nút này chỉ cách thêm app vào Màn hình chính.
- Quiz nhớ điểm và đáp án đã chọn, kể cả khi tải lại trang.

**Các tab khác:** Sổ chữ (ôn theo lịch, ngắt quãng 1, 3, 7, 14... ngày), Từ vựng (thẻ từ HSK 1–4), Nghe (nghe câu chọn nghĩa, rồi nói theo), Đọc (bài khóa, đọc từng dòng để chấm), Quiz (điền từ, rồi đọc to cả câu).

**Từ mới mỗi ngày và Bảng phiên âm** (trong tab Từ vựng): mỗi ngày 5 từ mới theo cấp đang chọn (HSK 1–4 lấy từ giáo trình; HSK 5–9 và Tự do do AI chọn). Bảng phiên âm xếp theo âm đầu, chạm một âm để nghe, xem từ và đọc lại.

**Cấp độ:** HSK 1–9 hoặc **Tự do** (nói như với người bản xứ). Giáo trình có sẵn HSK 1–4 (1.831 từ). Từ cấp 5 trở lên, AI lo phần từ vựng.

## Giao diện

Bốn mục dưới đáy: **Hôm nay** (chuỗi ngày học, việc cần làm), **Bài học** (Sổ chữ, Từ vựng, Nghe, Đọc, Quiz), **Nói với AI**, **Cài đặt**.

Màn **Nói với AI** mở ra danh sách kiểu nói (tự do, bài tập, đóng vai), rồi vào cuộc trò chuyện với nút mic to. Giao diện tự đổi sáng/tối theo máy.

## Trò chuyện không cần API

Chưa nhập API vẫn nói chuyện được:

- **AI miễn phí** (mặc định): dùng dịch vụ công khai Pollinations, không cần key, khoảng 45 giây 1 câu. Câu bạn nói (và vài câu trước đó) được gửi tới dịch vụ này. Hồ sơ "AI nhớ về bạn" không được gửi. Tắt được trong Cài đặt.
- **Câu mẫu**: khi AI miễn phí bận, bị tắt hoặc mất mạng, app trả lời theo mẫu sẵn trong máy. Không sửa lỗi, chỉ dịch được vài câu tiếng Việt thông dụng.

Muốn nhanh và đầy đủ thì nhập API riêng trong Cài đặt.

## Kiểm tra câu trước khi gửi

Nói xong, câu chưa gửi ngay. App hiện lại câu kèm pinyin để bạn kiểm tra: sửa trong ô, nói lại, bỏ, hoặc bấm gửi.

## Cài AI (⚙)

Dùng được mọi API theo chuẩn OpenAI:
- **Base URL**: ví dụ `https://api.commandcode.ai/provider/v1`. App gọi `{Base URL}/chat/completions` và `{Base URL}/models`.
- **API Key**: gửi dạng `Authorization: Bearer ...`. Để trống nếu dùng AI chạy trên máy (Ollama) hoặc proxy không cần key.
- **Model**: gõ tên model, hoặc bấm "Tải danh sách model" để lọc và chọn.

Có sẵn mẫu cho Command Code, Groq, OpenAI, Gemini, OpenRouter, DeepSeek, Ollama, hoặc chọn Tùy chỉnh cho AI agent riêng.

**Command Code:** chọn mẫu Command Code, dán API key tạo trong Studio, bấm "Tải danh sách model" rồi chọn. App tự gửi `CommandCode-Session-Id` (mỗi cuộc trò chuyện một mã, bấm "Mới" trong màn Nói để tạo cuộc mới) và tự dùng `/messages` cho model Claude, các model khác dùng `/chat/completions`.

**Lưu ý:** app gọi API thẳng từ trình duyệt. Nhà cung cấp hoặc agent của bạn phải cho phép CORS.

**Nhận giọng nói:** Chrome và Edge dùng nhận giọng có sẵn. Safari và iPhone: chọn "Luôn dùng Whisper" và nhập model Whisper (Groq: `whisper-large-v3`, OpenAI: `whisper-1`).

## Chạy

```bash
npm install
npm run dev      # chạy thử
npm test         
npm run build    # bản build ở dist/, cài được như app (PWA)
```

Deploy lên Vercel thì có thêm `api/tts.js`: giọng đọc dự phòng cho máy không có giọng tiếng Trung.

Dữ liệu lưu trong trình duyệt (localStorage). App chỉ gửi dữ liệu tới API AI bạn cài. Không có tài khoản và không đồng bộ: mỗi máy (web hoặc điện thoại) giữ dữ liệu riêng.

## Micro nghe lâu hơn

Vào ⚙ và bật **Nghe lâu hơn**. Mic sẽ không ngắt khi bạn ngừng giữa câu, mà chờ đủ số giây im lặng bạn chọn (2–15 giây) rồi mới dừng. Bấm lại nút mic để dừng ngay. Nếu dùng Whisper, mic luôn ghi cho tới khi bạn bấm dừng.

## Cập nhật

Cập nhật app không xóa dữ liệu: sổ chữ, chat, bài tập, Quiz và cài đặt vẫn còn trên máy. Dữ liệu chỉ mất nếu bạn xóa dữ liệu trình duyệt hoặc gỡ app. Nên thỉnh thoảng sao lưu trong ⚙. Trên iPhone, hãy thêm app vào Màn hình chính, vì Safari có thể tự xóa dữ liệu của trang lâu không mở.

Khi có bản mới, app hiện thanh "Có bản cập nhật mới" với nút **Tải lại**.

## Bản web

Bản web: **https://gosu821.github.io/china/**. Mở bằng Chrome hoặc Edge, bấm "Cài app" để cài như ứng dụng. Trên iPhone, dùng Safari → Chia sẻ → Thêm vào MH chính.

Mỗi lần push lên `main`, GitHub Actions chạy test, build, rồi đẩy bản build lên nhánh `gh-pages`.
