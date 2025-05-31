import { screen } from '@testing-library/react';
import { Layout } from './Layout';
import { describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '../../../test/test-utils';

// Mock the Header and Footer components
vi.mock('../../molecules/header/Header', () => ({
  Header: () => <div data-testid="mock-header">Header</div>,
}));

vi.mock('../../molecules/footer/Footer', () => ({
  Footer: () => <div data-testid="mock-footer">Footer</div>,
}));

describe('Layout', () => {
  it('renders header, main content, and footer', () => {
    renderWithProviders(
      <Layout>
        <div data-testid="test-content">Test Content</div>
      </Layout>
    );

    expect(screen.getByTestId('mock-header')).toBeInTheDocument();
    expect(screen.getByTestId('mock-footer')).toBeInTheDocument();
    expect(screen.getByTestId('test-content')).toBeInTheDocument();
  });

  it('renders children in the main content area', () => {
    renderWithProviders(
      <Layout>
        <div data-testid="test-content">Test Content</div>
      </Layout>
    );

    const main = screen.getByRole('main');
    expect(main).toContainElement(screen.getByTestId('test-content'));
  });

  it('applies correct layout classes', () => {
    renderWithProviders(
      <Layout>
        <div>Test Content</div>
      </Layout>
    );

    const container = screen.getByRole('main').parentElement;
    expect(container).toHaveClass('min-h-screen', 'flex', 'flex-col', 'bg-background');
  });

  it('applies correct main content classes', () => {
    renderWithProviders(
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
    renderWithProviders(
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
