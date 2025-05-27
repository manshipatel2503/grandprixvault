import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import './styles/tokens.css';
import { Champions } from './pages';
import { Races } from './pages';
import { ThemeProvider } from './context/theme-context';
import { Toaster } from './components/molecules/toaster';

export default function App() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <Toaster />
        <Router>
          <Routes>
            <Route path="/" element={<Navigate to="/champions" />} />
            <Route path="/champions" element={<Champions />} />
            <Route path="/races/:year" element={<Races />} />
          </Routes>
        </Router>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
