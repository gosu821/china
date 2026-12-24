# 汉语说 · Hán Ngữ Nói

App PWA học tiếng Trung **qua nói chuyện**. Học chữ ngay lúc nói. Dựa trên giao diện và dữ liệu của [Chi-na](https://github.com/sunshine1102/Chi-na), nhưng lấy việc nói làm trung tâm.

## Tính năng

**Tab Nói (màn chính)**
- Nói hoặc gõ tiếng Trung, AI đáp lại như người thật. Câu trả lời có pinyin trên chữ và nghĩa tiếng Việt.
- **Nói Việt (chưa biết nói):** bạn nói tiếng Việt, AI dạy câu đó bằng tiếng Trung. Bạn đọc lại, đạt từ 60 điểm thì câu tự gửi vào cuộc chat.
- Chấm phát âm từng chữ. Xanh là đúng, vàng là sai thanh, đỏ là sai chữ hoặc thiếu chữ.
- AI sửa câu bạn nói sai, đưa câu đúng để bạn nghe và đọc lại.
- **Bộ từ theo chủ đề:** AI đoán chủ đề đang nói (Ăn uống, Đi chợ...) rồi tự mở khoảng 12 từ mới liên quan. Có thể lưu tất cả, hoặc bấm 🔄 để lấy thêm.
- Chạm vào chữ thì mở thẻ chữ: nghĩa, nút nghe, hình động nét viết, tập viết bằng ngón tay, nói thử, lưu vào sổ.
- **Bài tập về nhà:** khi có mạng, AI giao 6 bài luyện nói (đọc to, dịch Việt sang Trung, trả lời câu hỏi). Bài dựa trên buổi nói hôm nay và sổ chữ. App tự giao sau 4 câu nói trong ngày, hoặc khi bạn mở mục Bài tập.
- Gợi ý câu trả lời: chạm để nghe và nói thử.

**Thêm:**
- **AI nhớ về bạn:** cứ 6 câu bạn nói, AI ghi lại một hồ sơ ngắn (tên, công việc, sở thích, lỗi hay mắc). Buổi sau AI hỏi han đúng chuyện của bạn. Xem, sửa, xoá được trong ⚙.
- **Sao lưu / khôi phục:** trong ⚙, có Copy hoặc Tải file, rồi Dán hoặc Mở file ở máy khác. Bản sao lưu không bao giờ chứa API key.
- **Đồng bộ qua GitHub Gist (không cần Firebase):** trong ⚙, dán một GitHub token chỉ có quyền `gist` ([tạo token](https://github.com/settings/tokens/new?scopes=gist&description=Han%20Ngu%20Noi%20sync)), rồi bấm "Đồng bộ ngay". App tạo 1 gist riêng tư để lưu sổ chữ, từ chủ đề, bài tập, Quiz và hồ sơ AI. Máy khác chỉ cần nhập cùng token. App tự đồng bộ khi mở và khi bạn rời app. Dữ liệu hai máy được gộp lại, không mất từ, và từ đã xoá ở máy này không tự hiện lại. Chat, cài đặt và API key không được đồng bộ. Token chỉ lưu trong trình duyệt của máy đó.
- **Nút "Cài app"** trên thanh đầu. Trên iPhone, nút này chỉ cách thêm app vào Màn hình chính.
- Quiz nhớ điểm và đáp án đã chọn, kể cả khi tải lại trang.

**Các tab khác:** Sổ chữ (ôn theo lịch, ngắt quãng 1, 3, 7, 14... ngày), Từ vựng (thẻ từ HSK 1–4), Nghe (nghe câu chọn nghĩa, rồi nói theo), Đọc (bài khóa, đọc từng dòng để chấm), Quiz (điền từ, rồi đọc to cả câu).

**Cấp độ:** HSK 1–9 hoặc **Tự do** (nói như với người bản xứ). Giáo trình có sẵn HSK 1–4 (1.831 từ). Từ cấp 5 trở lên, AI lo phần từ vựng.

## Cài AI (⚙)

Dùng được mọi API theo chuẩn OpenAI:
- **Base URL**: ví dụ `https://api.openai.com/v1`. App gọi `{Base URL}/chat/completions` và `{Base URL}/models`.
- **API Key**: gửi dạng `Authorization: Bearer ...`. Để trống nếu dùng AI chạy trên máy (Ollama) hoặc proxy không cần key.
- **Model**: gõ tên model, hoặc bấm "Tải danh sách model" để chọn.

Có sẵn mẫu cho Groq, OpenAI, Gemini, OpenRouter, DeepSeek, Ollama, hoặc chọn Tùy chỉnh cho AI agent riêng.

**Lưu ý:** app gọi API thẳng từ trình duyệt. Nhà cung cấp hoặc agent của bạn phải cho phép CORS.

**Nhận giọng nói:** Chrome và Edge dùng nhận giọng có sẵn. Safari và iPhone: chọn "Luôn dùng Whisper" và nhập model Whisper (Groq: `whisper-large-v3`, OpenAI: `whisper-1`).

## Chạy

```bash
npm install
npm run dev      # chạy thử
npm test         # 150 test
npm run build    # bản build ở dist/, cài được như app (PWA)
```

Deploy lên Vercel thì có thêm `api/tts.js`: giọng đọc dự phòng cho máy không có giọng tiếng Trung.

Dữ liệu lưu trong trình duyệt (localStorage). App chỉ gửi dữ liệu tới API AI bạn cài, và tới gist của bạn nếu bật đồng bộ.

## Micro nghe lâu hơn

Vào ⚙ và bật **Nghe lâu hơn**. Mic sẽ không ngắt khi bạn ngừng giữa câu, mà chờ đủ số giây im lặng bạn chọn (2–15 giây) rồi mới dừng. Bấm lại nút mic để dừng ngay. Nếu dùng Whisper, mic luôn ghi cho tới khi bạn bấm dừng.

## Đăng nhập Google

Khi có Client ID, mở web phải đăng nhập Google. Dữ liệu học lưu trong thư mục riêng của app trên Google Drive của từng người. Chat và API key không tải lên. Tài khoản đầu tiên đăng nhập trên máy giữ dữ liệu đã có sẵn. Phiên Google dài khoảng 1 giờ, sau đó bấm nút "Đồng bộ" để lưu tiếp.

Tạo Client ID (một lần, miễn phí):

1. Vào https://console.cloud.google.com, tạo project.
2. APIs & Services → Library → bật **Google Drive API**.
3. OAuth consent screen: chọn External, điền tên app và email, thêm scope `drive.appdata`, rồi Publish app.
4. Credentials → Create credentials → OAuth client ID → **Web application**. Authorized JavaScript origins: `https://gosu821.github.io`.
5. Đặt Client ID vào `src/config.js`, hoặc biến `VITE_GOOGLE_CLIENT_ID` trong GitHub (Settings → Secrets and variables → Actions → Variables).

## Cập nhật

Khi có bản mới, app hiện thanh "Có bản cập nhật mới" với nút **Tải lại**.

## Bản web

Bản web: **https://gosu821.github.io/china/**. Mở bằng Chrome hoặc Edge, bấm "Cài app" để cài như ứng dụng. Trên iPhone, dùng Safari → Chia sẻ → Thêm vào MH chính.

Mỗi lần push lên `main`, GitHub Actions chạy test, build, rồi đẩy bản build lên nhánh `gh-pages`.
