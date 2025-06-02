import { render, screen, fireEvent } from '@testing-library/react';
import { Toast } from './Toast';
import { vi } from 'vitest';

describe(Toast.name, () => {
  const baseProps = {
    kind: 'success' as const,
    summary: 'Operation Successful',
    details: 'Everything went as planned.',
  };

  it('renders summary and details', () => {
    render(<Toast {...baseProps} />);
    expect(screen.getByText(/operation successful/i)).toBeInTheDocument();
    expect(screen.getByText(/everything went as planned/i)).toBeInTheDocument();
  });

  it('sets role="alert" for accessibility', () => {
    render(<Toast {...baseProps} />);
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('renders dismiss button if onDismiss is provided', () => {
    const onDismiss = vi.fn();
    render(<Toast {...baseProps} onDismiss={onDismiss} />);
    const button = screen.getByRole('button', { name: /dismiss notification/i });
    fireEvent.click(button);
    expect(onDismiss).toHaveBeenCalled();
  });

  it('does not render dismiss button if onDismiss is not provided', () => {
    render(<Toast {...baseProps} />);
    expect(screen.queryByRole('button', { name: /dismiss notification/i })).not.toBeInTheDocument();
  });

  it('applies correct styling for kind="error"', () => {
    render(<Toast {...baseProps} kind="error" />);
    const toast = screen.getByRole('alert');
    expect(toast.className).toMatch(/bg-destructive/);
  });

  it('applies correct styling for kind="warning"', () => {
    render(<Toast {...baseProps} kind="warning" />);
    const toast = screen.getByRole('alert');
    expect(toast.className).toMatch(/bg-warning/);
  });
});
