import { describe, test, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { useRef, useEffect } from 'react';
import { Input } from './input';

describe('<Input />', () => {
  test('renders input element', () => {
    render(<Input />);
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  test('renders with label', () => {
    render(<Input label="Username" />);
    expect(screen.getByLabelText('Username')).toBeInTheDocument();
  });

  test('renders with required indicator', () => {
    render(<Input label="Username" required />);
    expect(screen.getByLabelText(/Username/)).toHaveAttribute('aria-required', 'true');
    expect(screen.getByText('*')).toBeInTheDocument();
  });

  test('renders with description', () => {
    render(<Input description="Enter your username" />);
    expect(screen.getByText('Enter your username')).toBeInTheDocument();
    expect(screen.getByRole('textbox')).toHaveAttribute(
      'aria-describedby',
      expect.stringContaining('-description')
    );
  });

  test('renders with error message', () => {
    render(<Input error="Username is required" />);
    expect(screen.getByText('Username is required')).toBeInTheDocument();
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('textbox')).toHaveAttribute(
      'aria-describedby',
      expect.stringContaining('-error')
    );
  });

  test('renders with placeholder', () => {
    render(<Input placeholder="Enter your name" />);
    expect(screen.getByPlaceholderText('Enter your name')).toBeInTheDocument();
  });

  test('applies disabled prop', () => {
    render(<Input disabled />);
    expect(screen.getByRole('textbox')).toBeDisabled();
  });

  test('applies custom className', () => {
    render(<Input className="custom-class" />);
    expect(screen.getByRole('textbox')).toHaveClass('custom-class');
  });

  test('accepts value and onChange props', () => {
    const handleChange = vi.fn();
    render(<Input value="hello" onChange={handleChange} />);
    const input = screen.getByDisplayValue('hello');
    expect(input).toBeInTheDocument();
    input.focus();
    input.dispatchEvent(new Event('input', { bubbles: true }));
    expect(handleChange).toHaveBeenCalledTimes(0); // onChange not called unless manually triggered
  });

  test('forwards ref correctly', () => {
    const TestComponent = () => {
      const inputRef = useRef<HTMLInputElement | null>(null);

      useEffect(() => {
        if (inputRef.current) {
          inputRef.current.value = 'ref value';
        }
      }, []);

      return <Input ref={inputRef} />;
    };

    render(<TestComponent />);
    expect(screen.getByDisplayValue('ref value')).toBeInTheDocument();
  });

  test('associates label with input using id', () => {
    render(<Input id="test-input" label="Test Label" />);
    const input = screen.getByLabelText('Test Label');
    expect(input).toHaveAttribute('id', 'test-input');
  });

  test('generates unique id when not provided', () => {
    render(<Input label="Test Label" />);
    const input = screen.getByLabelText('Test Label');
    expect(input).toHaveAttribute('id');
  });
});
