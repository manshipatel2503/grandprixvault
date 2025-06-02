import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AppRouter } from './AppRouter';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from '@/context/ThemeContext';
import { vi } from 'vitest';

// Mock the lazy-loaded components
vi.mock('../pages/champions/Champions', () => ({
  default: () => <div>Champions Page</div>,
}));

vi.mock('../pages/races/Races', () => ({
  default: () => <div>Races Page</div>,
}));

// Mock the API functions
vi.mock('@/services/api', () => ({
  getSeasonChampions: vi.fn().mockResolvedValue([]),
  getRaceWinnersByYear: vi.fn().mockResolvedValue([]),
}));

// Create a new QueryClient for each test
const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

const renderWithRouter = (initialRoute: string) => {
  const queryClient = createTestQueryClient();
  return render(
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <MemoryRouter initialEntries={[initialRoute]}>
          <Routes>
            <Route path="*" element={<AppRouter />} />
          </Routes>
        </MemoryRouter>
      </ThemeProvider>
    </QueryClientProvider>
  );
};

describe('AppRouter', () => {
  it('redirects from root to champions page', async () => {
    renderWithRouter('/');

    expect(await screen.findByText('Champions Page')).toBeInTheDocument();
  });

  it('renders champions page at /champions', async () => {
    renderWithRouter('/champions');

    expect(await screen.findByText('Champions Page')).toBeInTheDocument();
  });

  it('renders races page at /races/:year', async () => {
    renderWithRouter('/races/2024');

    expect(await screen.findByText('Races Page')).toBeInTheDocument();
  });
});
