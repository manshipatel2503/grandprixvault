import { BrowserRouter as Router } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from './context/ThemeContext';
import { ErrorBoundary } from 'react-error-boundary';
import { ErrorFallback } from './components/atoms/errorFallback/ErrorFallback';
import { queryClient } from './provider/query';
import { logger } from './utils/Logger';
import { Toaster } from './components/molecules';
import { AppRouter } from './routes/AppRouter';

/**
 * This component serves as the entry point of the React application.
 * It sets up the global providers and context needed throughout the app, including:
 * - ErrorBoundary: Catches unhandled runtime errors and renders a fallback UI.
 * - QueryClientProvider: Provides React Query client for data fetching and caching.
 * - ThemeProvider: Manages and provides theme context (e.g., light/dark mode).
 * - Router: Provides routing capabilities using React Router.
 * - Toaster: Displays global toast notifications.
 * - AppRouter: Contains all the route definitions for the app.
 *
 * Wraps everything with proper boundaries and providers to ensure reliability,
 * theming, and structured data fetching.
 */
export default function App() {
  return (
    <ErrorBoundary
      FallbackComponent={ErrorFallback}
      onError={(error) => logger.error('App error boundary caught:', error)}
    >
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <Toaster />
          <Router>
            <AppRouter />
          </Router>
        </ThemeProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}
