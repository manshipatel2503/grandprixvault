import { render, screen, fireEvent } from '@testing-library/react';
import { ErrorFallback } from './error-fallback';
import { vi } from 'vitest';

describe(ErrorFallback.name, () => {
  const mockError = new Error('Test error occurred');
  const resetMock = vi.fn();

  beforeEach(() => {
    resetMock.mockClear();
  });

  test('renders error message and buttons', () => {
    render(<ErrorFallback error={mockError} resetErrorBoundary={resetMock} />);

    expect(screen.getByText('Something went wrong')).toBeInTheDocument();
    expect(screen.getByText('Test error occurred')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /try again/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /refresh page/i })).toBeInTheDocument();
  });

  test('calls resetErrorBoundary when Try again is clicked', () => {
    render(<ErrorFallback error={mockError} resetErrorBoundary={resetMock} />);
    fireEvent.click(screen.getByRole('button', { name: /try again/i }));
    expect(resetMock).toHaveBeenCalled();
  });
});
