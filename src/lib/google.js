// Google Identity Services (token flow, no server).
const TOKEN = 'hnnacc:token';
export const DRIVE_SCOPE = 'https://www.googleapis.com/auth/drive.appdata';
const SCOPES = `openid email profile ${DRIVE_SCOPE}`;

let loading;
export function loadGoogle() {
  if (window.google?.accounts?.oauth2) return Promise.resolve();
  loading ??= new Promise((ok, fail) => {
    const s = document.createElement('script');
    s.src = 'https://accounts.google.com/gsi/client';
    s.onload = ok;
    s.onerror = () => {
      loading = null;
      s.remove();
      fail(new Error('Không tải được Google (kiểm tra mạng).'));
    };
    document.head.appendChild(s);
  });
  return loading;
}

/** Opens the Google popup. Call from a click, after loadGoogle(). */
export function requestToken(clientId) {
  return new Promise((ok, fail) => {
    window.google.accounts.oauth2
      .initTokenClient({
        client_id: clientId,
        scope: SCOPES,
        callback: (r) => {
          if (r.error) return fail(new Error('Đăng nhập Google không thành công.'));
          if (!String(r.scope).split(' ').includes(DRIVE_SCOPE))
            return fail(new Error('Bạn cần tích ô cho phép lưu dữ liệu vào Google Drive rồi đăng nhập lại.'));
          localStorage.setItem(TOKEN, JSON.stringify({ token: r.access_token, exp: Date.now() + (r.expires_in - 60) * 1000 }));
          ok(r.access_token);
        },
        error_callback: () => fail(new Error('Cửa sổ Google bị đóng hoặc bị chặn.'))
      })
      .requestAccessToken();
  });
}

/** Token that is still valid, or ''. */
export function savedToken() {
  try {
    const t = JSON.parse(localStorage.getItem(TOKEN));
    return t && t.exp > Date.now() ? t.token : '';
  } catch {
    return '';
  }
}

export async function fetchProfile(token) {
  const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) throw new Error('Không đọc được tài khoản Google.');
  return res.json();
}
