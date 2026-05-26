import { render, screen } from '@testing-library/react';
import { Footer } from './Footer';
import { describe, it, expect } from 'vitest';

describe('Footer', () => {
  it('renders company copyright details', () => {
    render(<Footer />);
    // Verify it renders the copyright text from our content system
    expect(screen.getByText(/Animal Crossing Testing Station/i)).toBeTruthy();
  });

  it('renders the Built by OVU developer credit link targeting https://ovu.digital', () => {
    render(<Footer />);
    
    expect(screen.getByText('Built by')).toBeTruthy();
    const link = screen.getByRole('link', { name: 'OVU' }) as HTMLAnchorElement;
    expect(link).toBeTruthy();
    expect(link.getAttribute('href')).toBe('https://ovu.digital?utm_source=village_notice_board&utm_medium=referral&utm_campaign=built_by_ovu');
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toBe('noopener noreferrer');
  });
});
