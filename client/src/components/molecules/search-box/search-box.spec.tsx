import { render, screen, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import { SearchBox } from './search-box';

describe(SearchBox.name, () => {
  it('renders with default placeholder', () => {
    render(<SearchBox value="" onChange={() => {}} />);
    expect(screen.getByPlaceholderText(/search/i)).toBeInTheDocument();
  });

  it('calls onChange when typing', () => {
    const onChangeMock = vi.fn();
    render(<SearchBox value="" onChange={onChangeMock} />);
    const input = screen.getByPlaceholderText(/search/i);
    fireEvent.change(input, { target: { value: 'Lewis' } });
    expect(onChangeMock).toHaveBeenCalledWith('Lewis');
  });

  it('renders and triggers clear button', () => {
    const onChangeMock = vi.fn();
    render(<SearchBox value="Max" onChange={onChangeMock} />);
    const clearButton = screen.getByRole('button', { name: /clear search/i });
    expect(clearButton).toBeInTheDocument();
    fireEvent.click(clearButton);
    expect(onChangeMock).toHaveBeenCalledWith('');
  });

  it('does not show clear button if input is empty', () => {
    render(<SearchBox value="" onChange={() => {}} />);
    expect(screen.queryByRole('button', { name: /clear search/i })).not.toBeInTheDocument();
  });
});
