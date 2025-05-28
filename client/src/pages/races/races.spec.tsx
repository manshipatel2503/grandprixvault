import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { vi, type Mock, describe, it, expect, beforeEach, afterEach } from 'vitest';
import Races from './races';
import { useQuery } from '@tanstack/react-query';
import { BrowserRouter, useLocation, useParams } from 'react-router-dom';
import { ThemeProvider } from '@/context/theme-context';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { SeasonChampion } from '@/types/api';

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<typeof import('react-router-dom')>('react-router-dom');
  return {
    ...actual,
    useParams: vi.fn(),
    useLocation: vi.fn(),
  };
});

vi.mock('@tanstack/react-query', async () => {
  const actual = await vi.importActual<typeof import('@tanstack/react-query')>(
    '@tanstack/react-query'
  );
  return {
    ...actual,
    useQuery: vi.fn(),
  };
});

const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  });

const renderWithProviders = (ui: React.ReactNode) => {
  const testQueryClient = createTestQueryClient();
  return render(
    <QueryClientProvider client={testQueryClient}>
      <ThemeProvider>
        <BrowserRouter>{ui}</BrowserRouter>
      </ThemeProvider>
    </QueryClientProvider>
  );
};

describe('Races Page', () => {
  const mockRaces = [
    {
      raceName: 'Australian Grand Prix',
      driverName: 'Lewis Hamilton',
      driverId: 'hamilton',
      constructorName: 'Mercedes',
      constructorUrl: 'https://example.com/mercedes',
      points: 25,
      circuit: { name: 'Albert Park', url: 'https://example.com/albertpark' },
      raceDate: '2024-03-17',
    },
    {
      raceName: 'Bahrain Grand Prix',
      driverName: 'Max Verstappen',
      driverId: 'verstappen',
      constructorName: 'Red Bull',
      constructorUrl: 'https://example.com/redbull',
      points: 18,
      circuit: { name: 'Bahrain', url: 'https://example.com/bahrain' },
      raceDate: '2024-03-24',
    },
  ];

  const mockChampion: SeasonChampion = {
    year: 2024,
    driverName: 'Lewis Hamilton',
    driverId: 'hamilton',
    driverNationality: 'British',
    constructorName: 'Mercedes',
    constructorId: 'mercedes',
    points: 347,
    wins: 11,
  };

  beforeEach(() => {
    (useParams as Mock).mockReturnValue({ year: '2024' });
    (useLocation as Mock).mockReturnValue({ state: { selectedChampion: mockChampion } });
  });

  afterEach(() => {
    vi.clearAllMocks();
  });
  it('shows error state with accessible alert', () => {
    (useQuery as unknown as Mock).mockReturnValue({
      data: undefined,
      isLoading: false,
      error: new Error('Failed to fetch'),
    });
    renderWithProviders(<Races />);
    expect(screen.getByRole('alert')).toHaveTextContent(/error loading race data/i);
  });

  it('renders race table with champion indicator', () => {
    (useQuery as unknown as Mock).mockReturnValue({
      data: { winners: mockRaces },
      isLoading: false,
      error: null,
    });
    renderWithProviders(<Races />);

    expect(screen.getByText('Australian Grand Prix')).toBeInTheDocument();
    expect(screen.getByText('Lewis Hamilton')).toBeInTheDocument();
    expect(screen.getByText('Mercedes')).toBeInTheDocument();
    expect(screen.getByText('Albert Park')).toBeInTheDocument();
    expect(screen.getByText('25')).toBeInTheDocument();
    expect(screen.getByText('Bahrain Grand Prix')).toBeInTheDocument();
    expect(screen.getByText('Max Verstappen')).toBeInTheDocument();

    const hamiltonRow = screen.getByText('Lewis Hamilton').closest('tr');
    expect(hamiltonRow).toHaveClass('bg-brand-yellow-light');
    expect(screen.getByLabelText('Champion trophy')).toBeInTheDocument();

    const verstappenRow = screen.getByText('Max Verstappen').closest('tr');
    expect(verstappenRow).not.toHaveClass('bg-brand-yellow-light');
  });

  it('filters races by search', async () => {
    (useQuery as unknown as Mock).mockReturnValue({
      data: { winners: mockRaces },
      isLoading: false,
      error: null,
    });
    renderWithProviders(<Races />);

    const input = screen.getByPlaceholderText(/search races/i);

    fireEvent.change(input, { target: { value: 'Bahrain' } });
    await waitFor(() => {
      expect(screen.getByText('Bahrain Grand Prix')).toBeInTheDocument();
      expect(screen.queryByText('Australian Grand Prix')).not.toBeInTheDocument();
    });

    fireEvent.change(input, { target: { value: 'Hamilton' } });
    await waitFor(() => {
      expect(screen.getByText('Lewis Hamilton')).toBeInTheDocument();
      expect(screen.queryByText('Max Verstappen')).not.toBeInTheDocument();
    });

    fireEvent.change(input, { target: { value: 'Red Bull' } });
    await waitFor(() => {
      expect(screen.getByText('Red Bull')).toBeInTheDocument();
      expect(screen.queryByText('Mercedes')).not.toBeInTheDocument();
    });

    fireEvent.change(input, { target: { value: 'Albert Park' } });
    await waitFor(() => {
      expect(screen.getByText('Albert Park')).toBeInTheDocument();
      expect(screen.queryByText('Bahrain')).not.toBeInTheDocument();
    });
  });
});
