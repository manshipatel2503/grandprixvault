import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { Header } from './Header';
import { vi } from 'vitest';

vi.mock('@/components/atoms', () => ({
  ThemeToggle: () => <button>Toggle Theme</button>,
  Typography: ({ children, ...props }: { children: React.ReactNode }) => (
    <div {...props}>{children}</div>
  ),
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

  it('shows navigation links on races page', () => {
    renderWithRouter('/races/2024');

    const navLinks = screen.getAllByRole('link', { name: /back to seasons champions/i });
    expect(navLinks).toHaveLength(2);

    // Verify both links have correct attributes
    navLinks.forEach((link) => {
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute('href', '/champions');
      expect(link).toHaveTextContent('Champions');
    });

    // Verify one link is for desktop and one for mobile
    const desktopLink = navLinks[0];
    const mobileLink = navLinks[1];
    expect(desktopLink).toHaveClass('hidden', 'sm:inline-flex');
    expect(mobileLink.parentElement).toHaveClass('sm:hidden');
  });

  it('does not show navigation link on champions page', () => {
    renderWithRouter('/champions');

    expect(
      screen.queryByRole('link', { name: /back to seasons champions/i })
    ).not.toBeInTheDocument();
  });
});
