import { render, screen } from '@testing-library/react';
import { Typography } from './Typography';
import { describe, it, expect } from 'vitest';

describe('Typography', () => {
  it('renders standard body variant as paragraph', () => {
    const { container } = render(<Typography variant="body">Body text</Typography>);
    expect(screen.getByText('Body text')).toBeTruthy();
    expect(container.querySelector('p')).toBeTruthy();
  });

  it('renders heading variants as matching header tags', () => {
    const { container: c1 } = render(<Typography variant="h1">Header 1</Typography>);
    expect(c1.querySelector('h1')).toBeTruthy();

    const { container: c2 } = render(<Typography variant="h2">Header 2</Typography>);
    expect(c2.querySelector('h2')).toBeTruthy();
  });

  it('honors the "as" prop to render custom tag', () => {
    const { container } = render(
      <Typography variant="h1" as="span">
        Span Heading
      </Typography>
    );
    expect(container.querySelector('span')).toBeTruthy();
    expect(container.querySelector('h1')).toBeNull();
  });

  it('appends custom className correctly', () => {
    const { container } = render(
      <Typography variant="body" className="custom-class">
        Styled Text
      </Typography>
    );
    const element = container.querySelector('p');
    expect(element?.className).toContain('custom-class');
  });
});
