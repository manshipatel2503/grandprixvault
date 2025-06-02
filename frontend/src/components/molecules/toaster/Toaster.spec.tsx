import { render, screen, act, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import { Toaster, createToast } from './Toaster';

describe(Toaster.name, () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders toast with summary and details', () => {
    render(<Toaster />);

    act(() => {
      createToast({
        kind: 'success',
        summary: 'Success message',
        details: 'Additional details',
      });
    });

    expect(screen.getByText('Success message')).toBeInTheDocument();
    expect(screen.getByText('Additional details')).toBeInTheDocument();
  });

  it('renders toast without details', () => {
    render(<Toaster />);

    act(() => {
      createToast({
        kind: 'success',
        summary: 'Success message',
      });
    });

    expect(screen.getByText('Success message')).toBeInTheDocument();
  });

  it('renders different kinds of toasts with correct styles', () => {
    render(<Toaster />);

    act(() => {
      createToast({
        kind: 'success',
        summary: 'Success message',
      });
      createToast({
        kind: 'warning',
        summary: 'Warning message',
      });
      createToast({
        kind: 'error',
        summary: 'Error message',
      });
    });

    const successToast = screen.getByText('Success message').closest('[role="alert"]');
    const warningToast = screen.getByText('Warning message').closest('[role="alert"]');
    const errorToast = screen.getByText('Error message').closest('[role="alert"]');

    expect(successToast).toHaveClass('bg-success/10');
    expect(warningToast).toHaveClass('bg-warning/10');
    expect(errorToast).toHaveClass('bg-destructive/10');
  });

  it('dismisses toast when dismiss button is clicked', () => {
    render(<Toaster />);

    act(() => {
      createToast({
        kind: 'success',
        summary: 'Success message',
        dismissible: true,
      });
    });

    const dismissButton = screen.getByLabelText('Dismiss notification');
    fireEvent.click(dismissButton);

    expect(screen.queryByText('Success message')).not.toBeInTheDocument();
  });

  it('auto-dismisses toast after timeout', () => {
    render(<Toaster />);

    act(() => {
      createToast({
        kind: 'success',
        summary: 'Success message',
        timeoutInMillis: 2000,
      });
    });

    expect(screen.getByText('Success message')).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(2000);
    });

    expect(screen.queryByText('Success message')).not.toBeInTheDocument();
  });

  it('cleans up timeouts when component unmounts', () => {
    const { unmount } = render(<Toaster />);

    act(() => {
      createToast({
        kind: 'success',
        summary: 'Success message',
        timeoutInMillis: 2000,
      });
    });

    unmount();

    act(() => {
      vi.advanceTimersByTime(2000);
    });
  });

  it('throws error when creating toast before Toaster is mounted', () => {
    expect(() => {
      createToast({
        kind: 'success',
        summary: 'Success message',
      });
    }).toThrow('Toaster not mounted');
  });
});
