import { render, screen } from '@testing-library/react';
import { Loader } from './loader';

describe('Loader component', () => {
  it('renders with default props', () => {
    render(<Loader />);
    const loader = screen.getByRole('status');
    expect(loader).toBeInTheDocument();
    expect(loader).toHaveClass('h-8 w-8 text-primary');
  });

  it('renders with small size', () => {
    render(<Loader size="sm" />);
    const loader = screen.getByRole('status');
    expect(loader).toHaveClass('h-4 w-4');
  });

  it('renders with large size and custom color', () => {
    render(<Loader size="lg" color="text-red-500" />);
    const loader = screen.getByRole('status');
    expect(loader).toHaveClass('h-12 w-12 text-red-500');
  });

  it('is accessible via screen readers', () => {
    render(<Loader />);
    const loader = screen.getByRole('status');
    expect(loader).toHaveTextContent('Loading...');
  });
  it('includes visually hidden text for screen readers', () => {
    render(<Loader />);
    const hiddenText = screen.getByText('Loading...');
    expect(hiddenText).toBeInTheDocument();
    expect(hiddenText).toHaveTextContent('Loading...');
  });
});
