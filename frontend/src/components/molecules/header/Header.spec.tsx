import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { Header } from './Header';
import { vi } from 'vitest';

vi.mock('@/components/atoms', () => ({
  ThemeToggle: () => <button>Toggle Theme</button>,
}));

const renderWithRouter = (initialRoute: string) => {
  return render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <Routes>
        <Route path="*" element={<Header />} />
      </Routes>
    </MemoryRouter>
  );
};

describe(Header.name, () => {
  it('renders the header with logo and title', () => {
    renderWithRouter('/');

    expect(screen.getByText(/f1 champions/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /toggle theme/i })).toBeInTheDocument();
  });

  it('shows navigation link on races page', () => {
    renderWithRouter('/races/2024');

    const navLink = screen.getByRole('link', { name: /back to seasons champions/i });
    expect(navLink).toBeInTheDocument();
    expect(navLink).toHaveAttribute('href', '/champions');
    expect(navLink).toHaveTextContent('Seasons Champions');
  });

  it('does not show navigation link on champions page', () => {
    renderWithRouter('/champions');

    expect(
      screen.queryByRole('link', { name: /back to seasons champions/i })
    ).not.toBeInTheDocument();
  });
});
