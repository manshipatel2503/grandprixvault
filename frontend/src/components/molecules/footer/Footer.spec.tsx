import { render, screen } from '@testing-library/react';
import { Footer } from './Footer';

describe(Footer.name, () => {
  it('renders the main footer content', () => {
    render(<Footer />);

    expect(screen.getByRole('contentinfo')).toBeInTheDocument();

    expect(screen.getByText('F1 Champions')).toBeInTheDocument();
    expect(screen.getByText(/celebrating legendary formula 1/i)).toBeInTheDocument();

    expect(screen.getByText('Did You Know?')).toBeInTheDocument();
    expect(screen.getByText(/since 1950/i)).toBeInTheDocument();

    expect(screen.getByText('Stay Curious')).toBeInTheDocument();
    expect(screen.getByText(/isn't just about speed/i)).toBeInTheDocument();
  });
});
