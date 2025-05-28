import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { vi, type Mock, describe, it, expect, beforeEach, afterEach } from 'vitest';
import Champions from './champions';
import { useQuery } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import type { SeasonChampion } from '@/types/api';
import { ThemeProvider } from '@/context/theme-context';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

vi.spyOn(window, 'open').mockImplementation(() => null);

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<typeof import('react-router-dom')>('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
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
      queries: {
        retry: false,
      },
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

describe('Champions Page', () => {
  const championsMock: SeasonChampion[] = [
    {
      year: 2020,
      driverName: 'Lewis Hamilton',
      driverNationality: 'British',
      constructorName: 'Mercedes',
      driverId: 'hamilton',
      constructorId: 'mercedes',
      points: 347,
      wins: 11,
    },
    {
      year: 2010,
      driverName: 'Sebastian Vettel',
      driverNationality: 'German',
      constructorName: 'Red Bull',
      driverId: 'vettel',
      constructorId: 'red_bull',
      points: 256,
      wins: 5,
    },
    {
      year: 2019,
      driverName: 'Charles Leclerc',
      driverNationality: 'Monegasque',
      constructorName: 'Ferrari',
      driverId: 'leclerc',
      constructorId: 'ferrari',
      points: 264,
      wins: 2,
    },
  ];

  beforeEach(() => {
    mockNavigate.mockClear();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('shows loading state', () => {
    (useQuery as unknown as Mock).mockReturnValue({
      data: [],
      isLoading: true,
      error: null,
    });

    renderWithProviders(<Champions />);
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('shows error state', () => {
    (useQuery as unknown as Mock).mockReturnValue({
      data: [],
      isLoading: false,
      error: new Error('Failed to fetch'),
    });

    renderWithProviders(<Champions />);
    expect(screen.getByRole('alert')).toHaveTextContent(/error loading champions/i);
  });

  it('renders champion cards with all information', () => {
    (useQuery as unknown as Mock).mockReturnValue({
      data: championsMock,
      isLoading: false,
      error: null,
    });

    renderWithProviders(<Champions />);

    expect(screen.getByText('Lewis Hamilton')).toBeInTheDocument();
    expect(screen.getByText('Sebastian Vettel')).toBeInTheDocument();
    expect(screen.getByText('Charles Leclerc')).toBeInTheDocument();

    expect(screen.getByText('British')).toBeInTheDocument();
    expect(screen.getByText('German')).toBeInTheDocument();
    expect(screen.getByText('Monegasque')).toBeInTheDocument();

    expect(screen.getByText('Mercedes')).toBeInTheDocument();
    expect(screen.getByText('Red Bull')).toBeInTheDocument();
    expect(screen.getByText('Ferrari')).toBeInTheDocument();

    expect(screen.getByText('347')).toBeInTheDocument();
    expect(screen.getByText('256')).toBeInTheDocument();
    expect(screen.getByText('264')).toBeInTheDocument();
  });

  it('filters champions by driver name', async () => {
    (useQuery as unknown as Mock).mockReturnValue({
      data: championsMock,
      isLoading: false,
      error: null,
    });

    renderWithProviders(<Champions />);
    const searchInput = screen.getByPlaceholderText(/search champions/i);
    fireEvent.change(searchInput, { target: { value: 'Hamilton' } });

    await waitFor(() => {
      expect(screen.getByText('Lewis Hamilton')).toBeInTheDocument();
      expect(screen.queryByText('Sebastian Vettel')).not.toBeInTheDocument();
      expect(screen.queryByText('Charles Leclerc')).not.toBeInTheDocument();
    });
  });

  it('filters champions by nationality', async () => {
    (useQuery as unknown as Mock).mockReturnValue({
      data: championsMock,
      isLoading: false,
      error: null,
    });

    renderWithProviders(<Champions />);
    const searchInput = screen.getByPlaceholderText(/search champions/i);
    fireEvent.change(searchInput, { target: { value: 'British' } });

    await waitFor(() => {
      expect(screen.getByText('Lewis Hamilton')).toBeInTheDocument();
      expect(screen.queryByText('Sebastian Vettel')).not.toBeInTheDocument();
      expect(screen.queryByText('Charles Leclerc')).not.toBeInTheDocument();
    });
  });

  it('filters champions by constructor', async () => {
    (useQuery as unknown as Mock).mockReturnValue({
      data: championsMock,
      isLoading: false,
      error: null,
    });

    renderWithProviders(<Champions />);
    const searchInput = screen.getByPlaceholderText(/search champions/i);
    fireEvent.change(searchInput, { target: { value: 'Ferrari' } });

    await waitFor(() => {
      expect(screen.getByText('Charles Leclerc')).toBeInTheDocument();
      expect(screen.queryByText('Lewis Hamilton')).not.toBeInTheDocument();
      expect(screen.queryByText('Sebastian Vettel')).not.toBeInTheDocument();
    });
  });

  it('filters champions by year', async () => {
    (useQuery as unknown as Mock).mockReturnValue({
      data: championsMock,
      isLoading: false,
      error: null,
    });

    renderWithProviders(<Champions />);
    const searchInput = screen.getByPlaceholderText(/search champions/i);
    fireEvent.change(searchInput, { target: { value: '2020' } });

    await waitFor(() => {
      expect(screen.getByText('Lewis Hamilton')).toBeInTheDocument();
      expect(screen.queryByText('Sebastian Vettel')).not.toBeInTheDocument();
      expect(screen.queryByText('Charles Leclerc')).not.toBeInTheDocument();
    });
  });

  it('performs case-insensitive search', async () => {
    (useQuery as unknown as Mock).mockReturnValue({
      data: championsMock,
      isLoading: false,
      error: null,
    });

    renderWithProviders(<Champions />);
    const searchInput = screen.getByPlaceholderText(/search champions/i);
    fireEvent.change(searchInput, { target: { value: 'hAmIlToN' } });

    await waitFor(() => {
      expect(screen.getByText('Lewis Hamilton')).toBeInTheDocument();
      expect(screen.queryByText('Sebastian Vettel')).not.toBeInTheDocument();
      expect(screen.queryByText('Charles Leclerc')).not.toBeInTheDocument();
    });
  });

  it('performs partial match search', async () => {
    (useQuery as unknown as Mock).mockReturnValue({
      data: championsMock,
      isLoading: false,
      error: null,
    });

    renderWithProviders(<Champions />);
    const searchInput = screen.getByPlaceholderText(/search champions/i);
    fireEvent.change(searchInput, { target: { value: 'Lecl' } });

    await waitFor(() => {
      expect(screen.getByText('Charles Leclerc')).toBeInTheDocument();
      expect(screen.queryByText('Lewis Hamilton')).not.toBeInTheDocument();
      expect(screen.queryByText('Sebastian Vettel')).not.toBeInTheDocument();
    });
  });

  it('shows empty state when no champions match search', async () => {
    (useQuery as unknown as Mock).mockReturnValue({
      data: championsMock,
      isLoading: false,
      error: null,
    });

    renderWithProviders(<Champions />);
    const searchInput = screen.getByPlaceholderText(/search champions/i);
    fireEvent.change(searchInput, { target: { value: 'NoMatch' } });

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(/no champions found/i);
    });
  });

  it('navigates to champion year on card click', async () => {
    (useQuery as unknown as Mock).mockReturnValue({
      data: championsMock,
      isLoading: false,
      error: null,
    });

    renderWithProviders(<Champions />);
    const hamiltonCard = screen.getByText('Lewis Hamilton').closest('[role="button"]');
    fireEvent.click(hamiltonCard!);

    expect(mockNavigate).toHaveBeenCalledWith('/races/2020', {
      state: { selectedChampion: championsMock[0] },
    });
  });

  it('renders page title and description', () => {
    (useQuery as unknown as Mock).mockReturnValue({
      data: championsMock,
      isLoading: false,
      error: null,
    });

    renderWithProviders(<Champions />);
    expect(screen.getByText('Formula 1 World Champions')).toBeInTheDocument();
    expect(screen.getByText(/Explore the greatest Formula 1 World Champions/i)).toBeInTheDocument();
  });
});
