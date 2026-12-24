import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import PinyinText from './PinyinText';

describe('PinyinText', () => {
  it('shows the Chinese text with its tone-marked pinyin', () => {
    render(<PinyinText text="我吃了面条。" />);
    expect(screen.getByText('我吃了面条。')).toBeInTheDocument();
    expect(screen.getByText('wǒ chī le miàn tiáo 。')).toBeInTheDocument();
  });
  it('renders nothing for empty text', () => {
    const { container } = render(<PinyinText text="" />);
    expect(container).toBeEmptyDOMElement();
  });
});
