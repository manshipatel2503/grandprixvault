import { BrowserRouter as Router } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from './context/theme-context';
import { ErrorBoundary } from 'react-error-boundary';
import { ErrorFallback } from './components/atoms/error-fallback/error-fallback';
import { queryClient } from './provider/query';
import { logger } from './utils/logger';
import { Toaster } from './components/molecules';
import { AppRouter } from './routes/app-router';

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
