import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import AuthGate from './AuthGate';
import App from '../App';
import UpdateBanner from './UpdateBanner';

const words = [{ hanzi: '我', pinyin: 'wǒ', meaning: 'tôi', level: 1 }];
const reply = (status, body) => ({ ok: status < 400, status, json: async () => body });
const server = async (url, init = {}) => {
  const path = new URL(url).pathname;
  const body = init.body ? JSON.parse(init.body) : {};
  if (path === '/data') return reply(200, init.method === 'PUT' ? { version: 1 } : { data: {}, version: 0 });
  if (path === '/logout') return reply(200, {});
  if (body.password !== 'matkhau123') return reply(401, { error: 'Sai tên hoặc mật khẩu' });
  return reply(200, { token: 't', user: { id: 'u_1', name: body.name } });
};
const mount = (apiUrl = 'https://api.test') => render(<AuthGate apiUrl={apiUrl}><App words={words} /></AuthGate>);
const type = (label, value) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
const submit = (name) => fireEvent.click(screen.getByRole('button', { name }));

describe('AuthGate', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.stubGlobal('fetch', server);
  });
  afterEach(() => vi.unstubAllGlobals());

  it('keeps the app open while no account server is configured', () => {
    mount('');
    expect(screen.getByRole('tablist')).toBeInTheDocument();
  });

  it('needs a name and password, then can sign out', async () => {
    mount();
    expect(screen.queryByRole('tablist')).not.toBeInTheDocument();
    expect(screen.queryByText(/Google/)).not.toBeInTheDocument();
    type('Tên người dùng', 'An');
    type('Mật khẩu', 'sai-mat-khau');
    submit('Đăng nhập');
    expect(await screen.findByText('Sai tên hoặc mật khẩu')).toBeInTheDocument();
    type('Mật khẩu', 'matkhau123');
    submit('Đăng nhập');
    expect(await screen.findByRole('tablist')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Cài đặt AI/ }));
    submit('Đăng xuất');
    expect(screen.queryByRole('tablist')).not.toBeInTheDocument();
  });

  it('creates an account and stays signed in on the next visit', async () => {
    const first = mount();
    submit('Tạo tài khoản mới');
    type('Tên người dùng', 'An');
    type('Mật khẩu', 'matkhau123');
    submit('Tạo tài khoản');
    await screen.findByRole('tablist');
    first.unmount();
    mount();
    expect(screen.getByRole('tablist')).toBeInTheDocument();
  });
});

describe('UpdateBanner', () => {
  it('is hidden when there is no new version', () => {
    const { container } = render(<UpdateBanner show={false} onReload={() => {}} />);
    expect(container).toBeEmptyDOMElement();
  });
  it('tells the learner to reload and reloads on tap', () => {
    let n = 0;
    render(<UpdateBanner show onReload={() => n++} />);
    expect(screen.getByRole('alert')).toHaveTextContent('tải lại');
    fireEvent.click(screen.getByRole('button', { name: 'Tải lại' }));
    expect(n).toBe(1);
  });
});
