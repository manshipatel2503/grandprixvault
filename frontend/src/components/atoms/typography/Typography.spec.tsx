import { describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Typography, type TypographyVariant } from './Typography';

describe('<Typography />', () => {
  test.each([
    ['h1', 'h1', 'text-4xl font-bold tracking-tight'],
    ['h2', 'h2', 'text-3xl font-semibold tracking-tight'],
    ['h3', 'h3', 'text-2xl font-semibold'],
    ['h4', 'h4', 'text-xl font-semibold'],
    ['body', 'p', 'text-base font-normal'],
    ['small', 'p', 'text-sm font-normal'],
    ['muted', 'p', 'text-sm text-muted-foreground'],
  ])('renders %s variant as <%s> with correct class', (variant, expectedTag, expectedClass) => {
    render(<Typography variant={variant as TypographyVariant}>Test Content</Typography>);
    const element = screen.getByText('Test Content');
    expect(element.tagName.toLowerCase()).toBe(expectedTag);
    expect(element).toHaveClass(expectedClass);
  });

  test('renders children correctly', () => {
    render(<Typography>Child Text</Typography>);
    expect(screen.getByText('Child Text')).toBeInTheDocument();
  });

  test('applies additional className', () => {
    render(<Typography className="extra-class">Text</Typography>);
    expect(screen.getByText('Text')).toHaveClass('extra-class');
  });

  test('defaults to body variant', () => {
    render(<Typography>Default Body</Typography>);
    const element = screen.getByText('Default Body');
    expect(element.tagName.toLowerCase()).toBe('p');
    expect(element).toHaveClass('text-base font-normal');
  });
});
