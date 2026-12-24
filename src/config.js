// OAuth Client ID (kiểu "Web application") tạo trong Google Cloud Console. Không phải bí mật.
// Để trống thì app chưa bắt đăng nhập. (Test chạy không cần đăng nhập.)
export const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || (import.meta.env.MODE === 'test' ? '' : '672309945566-2gd1rbffuq8si6dech4as0al9ist3lk4.apps.googleusercontent.com');
