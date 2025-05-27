import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { Header } from './header';
import { vi } from 'vitest';

vi.mock('@/components/atoms', () => ({
  ThemeToggle: () => <button>Toggle Theme</button>,
}));

describe(Header.name, () => {
  it('renders the header with logo and title', () => {
    render(
      <BrowserRouter>
        <Header />
      </BrowserRouter>
    );

    expect(screen.getByText(/f1 champions/i)).toBeInTheDocument();

    expect(screen.getByText(/f1 champions/i)).toBeInTheDocument();

    expect(screen.getByRole('button', { name: /toggle theme/i })).toBeInTheDocument();
  });
});
