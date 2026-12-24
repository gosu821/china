import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import AuthGate from './AuthGate';
import App from '../App';
import UpdateBanner from './UpdateBanner';
import { fakeGoogle } from '../test/fakeGoogle';

const words = [{ hanzi: '我', pinyin: 'wǒ', meaning: 'tôi', level: 1 }];
const mount = (clientId = 'cid') => render(<AuthGate clientId={clientId}><App words={words} /></AuthGate>);
const signInClick = async () => fireEvent.click(await screen.findByRole('button', { name: /Đăng nhập bằng Google/ }));

describe('AuthGate', () => {
  let g;
  beforeEach(() => {
    localStorage.clear();
    g = fakeGoogle();
    window.google = { accounts: { oauth2: g.oauth2 } };
    vi.stubGlobal('fetch', g.fetchImpl);
  });
  afterEach(() => {
    delete window.google;
    vi.unstubAllGlobals();
  });

  it('keeps the app open while no Google client ID is configured', () => {
    mount('');
    expect(screen.getByRole('tablist')).toBeInTheDocument();
  });

  it('requires Google sign-in, saves to Drive, and can sign out', async () => {
    mount();
    expect(screen.queryByRole('tablist')).not.toBeInTheDocument();
    await signInClick();
    expect(await screen.findByRole('tablist')).toBeInTheDocument();
    expect(g.files.size).toBe(1);
    fireEvent.click(screen.getByRole('button', { name: /Cài đặt AI/ }));
    expect(screen.getByText(/an@example.com/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Đăng xuất/ }));
    expect(screen.queryByRole('tablist')).not.toBeInTheDocument();
  });

  it('does not let in someone who refused Drive storage', async () => {
    g.state.scope = 'openid email profile';
    mount();
    await signInClick();
    expect(await screen.findByText(/cho phép lưu dữ liệu/i)).toBeInTheDocument();
    expect(screen.queryByRole('tablist')).not.toBeInTheDocument();
  });

  it('stays signed in on the next visit', async () => {
    const first = mount();
    await signInClick();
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
