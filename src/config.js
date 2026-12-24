// Địa chỉ máy chủ tài khoản. Bước deploy tự điền. Để trống thì app không bắt đăng nhập.
export const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');
