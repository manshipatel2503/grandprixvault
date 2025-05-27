import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { ThemeToggle } from './theme-toggle';
import { ThemeContext } from '@/context/theme-context';

describe(ThemeToggle.name, () => {
  const mockToggleTheme = vi.fn();
  const mockTheme = 'light' as const;

  const renderWithTheme = (ui: React.ReactElement) => {
    return render(
      <ThemeContext.Provider value={{ theme: mockTheme, toggleTheme: mockToggleTheme }}>
        {ui}
      </ThemeContext.Provider>
    );
  };

  it('renders toggle button', () => {
    renderWithTheme(<ThemeToggle />);
    const button = screen.getByRole('button', { name: /switch to dark theme/i });
    expect(button).toBeInTheDocument();
  });

  it('calls toggleTheme when clicked', () => {
    renderWithTheme(<ThemeToggle />);
    const button = screen.getByRole('button', { name: /switch to dark theme/i });

    fireEvent.click(button);
    expect(mockToggleTheme).toHaveBeenCalledTimes(1);
  });

  it('shows correct icon for light theme', () => {
    renderWithTheme(<ThemeToggle />);
    const button = screen.getByRole('button', { name: /switch to dark theme/i });
    expect(button).toHaveTextContent('');
    expect(button).toHaveAttribute('aria-label', 'Switch to dark theme');
  });

  it('shows correct icon for dark theme', () => {
    render(
      <ThemeContext.Provider value={{ theme: 'dark', toggleTheme: mockToggleTheme }}>
        <ThemeToggle />
      </ThemeContext.Provider>
    );
    const button = screen.getByRole('button', { name: /switch to light theme/i });
    expect(button).toHaveTextContent('');
    expect(button).toHaveAttribute('aria-label', 'Switch to light theme');
  });

  it('is accessible', () => {
    renderWithTheme(<ThemeToggle />);
    const button = screen.getByRole('button', { name: /switch to dark theme/i });
    expect(button).toHaveAttribute('aria-label', 'Switch to dark theme');
  });
});
