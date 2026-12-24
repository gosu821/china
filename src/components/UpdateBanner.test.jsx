import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import UpdateBanner from './UpdateBanner';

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
