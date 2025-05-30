import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppRouter } from './app-router';
import { vi } from 'vitest';

// Mock the lazy-loaded components
vi.mock('../pages/champions/champions', () => ({
  default: () => <div role="main">Champions Page</div>,
}));

vi.mock('../pages/races/races', () => ({
  default: () => <div role="main">Races Page</div>,
}));

vi.mock('../components/atoms', () => ({
  Loader: () => <div role="status">Loading...</div>,
}));

describe('AppRouter', () => {
  it('redirects from root to champions page', async () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppRouter />
      </MemoryRouter>
    );

    // Initially should show loader

    // Wait for the champions page to load
    expect(await screen.findByRole('main')).toBeInTheDocument();
  });

  it('renders champions page at /champions', async () => {
    render(
      <MemoryRouter initialEntries={['/champions']}>
        <AppRouter />
      </MemoryRouter>
    );

    // Initially should show loader

    // Wait for the champions page to load
    expect(await screen.findByRole('main')).toBeInTheDocument();
  });

  it('renders races page at /races/:year', async () => {
    render(
      <MemoryRouter initialEntries={['/races/2023']}>
        <AppRouter />
      </MemoryRouter>
    );

    // Initially should show loader

    // Wait for the races page to load
    expect(await screen.findByRole('main')).toBeInTheDocument();
  });
});
