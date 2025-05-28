import { render, screen } from '@testing-library/react';
import { Layout } from './layout';
import { BrowserRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

// Mock the Header and Footer components
vi.mock('../../molecules/header/header', () => ({
  default: () => <div data-testid="mock-header">Header</div>,
}));

vi.mock('../../molecules/footer/footer', () => ({
  Footer: () => <div data-testid="mock-footer">Footer</div>,
}));

const renderWithRouter = (ui: React.ReactElement) => {
  return render(<BrowserRouter>{ui}</BrowserRouter>);
};

describe('Layout', () => {
  it('renders header, main content, and footer', () => {
    renderWithRouter(
      <Layout>
        <div data-testid="test-content">Test Content</div>
      </Layout>
    );

    expect(screen.getByTestId('mock-header')).toBeInTheDocument();
    expect(screen.getByTestId('mock-footer')).toBeInTheDocument();
    expect(screen.getByTestId('test-content')).toBeInTheDocument();
  });

  it('renders children in the main content area', () => {
    renderWithRouter(
      <Layout>
        <div data-testid="test-content">Test Content</div>
      </Layout>
    );

    const main = screen.getByRole('main');
    expect(main).toContainElement(screen.getByTestId('test-content'));
  });

  it('applies correct layout classes', () => {
    renderWithRouter(
      <Layout>
        <div>Test Content</div>
      </Layout>
    );

    const container = screen.getByRole('main').parentElement;
    expect(container).toHaveClass('min-h-screen', 'flex', 'flex-col', 'bg-background');
  });

  it('applies correct main content classes', () => {
    renderWithRouter(
      <Layout>
        <div>Test Content</div>
      </Layout>
    );

    const main = screen.getByRole('main');
    expect(main).toHaveClass(
      'flex-1',
      'max-w-7xl',
      'mx-auto',
      'px-2',
      'sm:px-4',
      'lg:px-3',
      'py-8',
      'w-full'
    );
  });

  it('renders multiple children correctly', () => {
    renderWithRouter(
      <Layout>
        <div data-testid="child-1">Child 1</div>
        <div data-testid="child-2">Child 2</div>
        <div data-testid="child-3">Child 3</div>
      </Layout>
    );

    expect(screen.getByTestId('child-1')).toBeInTheDocument();
    expect(screen.getByTestId('child-2')).toBeInTheDocument();
    expect(screen.getByTestId('child-3')).toBeInTheDocument();
  });
});
