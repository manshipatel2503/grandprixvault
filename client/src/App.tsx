import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import './styles/tokens.css';
import { ThemeProvider } from './context/theme-context';
import { Toaster } from './components/molecules/toaster';
import { Suspense, lazy } from 'react';
import Loader from './components/atoms/loader';
import { ErrorBoundary } from 'react-error-boundary';
import { ErrorFallback } from './components/atoms/error-fallback';

const Champions = lazy(() => import('./pages/champions'));
const Races = lazy(() => import('./pages/races'));

export default function App() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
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
