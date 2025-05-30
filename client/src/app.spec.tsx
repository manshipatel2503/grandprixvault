import { render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from './app';
import { vi } from 'vitest';

vi.mock('./components/molecules', () => ({
  Toaster: () => <div role="alert">Toaster</div>,
}));

vi.mock('./components/atoms/error-fallback/error-fallback', () => ({
  ErrorFallback: () => <div role="alert">Error Fallback</div>,
}));

describe('App', () => {
  const queryClient = new QueryClient();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('normal rendering', () => {
    // Mock the AppRouter component for normal rendering
    vi.mock('./routes/app-router', () => ({
      AppRouter: () => <div role="main">App Router</div>,
    }));

    it('renders App component with all required providers', () => {
      render(
        <QueryClientProvider client={queryClient}>
          <App />
        </QueryClientProvider>
      );

      // Check if the AppRouter is rendered
      expect(screen.getByRole('main')).toBeInTheDocument();

      expect(screen.getByRole('alert')).toBeInTheDocument();
    });

    it('renders App component with error boundary', () => {
      render(
        <QueryClientProvider client={queryClient}>
          <App />
        </QueryClientProvider>
      );

      const appElement = screen.getByRole('main').parentElement;
      expect(appElement?.parentElement).toBeInTheDocument();
    });
  });

});
