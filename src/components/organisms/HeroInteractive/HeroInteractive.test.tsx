import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { HeroInteractive } from './HeroInteractive';
import { describe, it, expect } from 'vitest';

describe('HeroInteractive', () => {
  it('renders the interactive prompt and buttons', () => {
    render(<HeroInteractive />);
    
    expect(screen.getByText('🌿 Village Notice Board')).toBeTruthy();
    expect(screen.getByText('Do you want to run the test?')).toBeTruthy();
    expect(screen.getByRole('button', { name: '✅ Yes!' })).toBeTruthy();
    expect(screen.getByRole('button', { name: '🙈 No' })).toBeTruthy();
  });

  it('navigates to success state upon clicking Yes button', async () => {
    render(<HeroInteractive />);
    
    const yesButton = screen.getByRole('button', { name: '✅ Yes!' });
    fireEvent.click(yesButton);
    
    await waitFor(() => {
      expect(screen.getByText('Test test successful')).toBeTruthy();
      expect(screen.getByText('Wonderful! The village cheers for you~ 🏡')).toBeTruthy();
    });

    expect(screen.queryByRole('button', { name: '✅ Yes!' })).toBeNull();
    expect(screen.queryByRole('button', { name: '🙈 No' })).toBeNull();
  });
});
