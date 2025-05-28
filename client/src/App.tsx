import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import './styles/tokens.css';
import { ThemeProvider } from './context/theme-context';
import { Suspense, lazy } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { ErrorFallback } from './components/atoms/error-fallback/error-fallback';
import { queryClient } from './config/query';
import { logger } from './utils/logger';
import { Toaster } from './components/molecules';
import { Loader } from './components/atoms';

const Champions = lazy(() => import('./pages/champions/champions'));
const Races = lazy(() => import('./pages/races/races'));

export default function App() {
  return (
    <ErrorBoundary
      FallbackComponent={ErrorFallback}
      onError={(error) => {
        logger.error('App error boundary caught:', error);
      }}
    >
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <Toaster />
          <Router>
            <Suspense fallback={<Loader />}>
              <Routes>
                <Route path="/" element={<Navigate to="/champions" />} />
                <Route path="/champions" element={<Champions />} />
                <Route path="/races/:year" element={<Races />} />
              </Routes>
            </Suspense>
          </Router>
        </ThemeProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}
