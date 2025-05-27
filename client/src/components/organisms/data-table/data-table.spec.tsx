import { render, screen, fireEvent } from '@testing-library/react';
import type { TableColumn } from './data-table';
import { DataTable } from './data-table';

interface TestData {
  id: number;
  name: string | null;
  age: number | null;
  active: boolean;
}

const mockData: TestData[] = [
  { id: 1, name: 'Alice', age: 25, active: true },
  { id: 2, name: 'Bob', age: 30, active: false },
  { id: 3, name: 'Charlie', age: 20, active: true },
];

const mockColumns: TableColumn<TestData>[] = [
  { key: 'id', label: 'ID', sortable: true },
  { key: 'name', label: 'Name', sortable: true },
  { key: 'age', label: 'Age', sortable: true },
  { key: 'active', label: 'Status', sortable: true },
];

describe('DataTable', () => {
  it('renders table with data', () => {
    render(<DataTable data={mockData} columns={mockColumns} keyField="id" />);

    expect(screen.getByText('ID')).toBeInTheDocument();
    expect(screen.getByText('Name')).toBeInTheDocument();
    expect(screen.getByText('Age')).toBeInTheDocument();
    expect(screen.getByText('Status')).toBeInTheDocument();

    expect(screen.getByText('Alice')).toBeInTheDocument();
    expect(screen.getByText('Bob')).toBeInTheDocument();
    expect(screen.getByText('Charlie')).toBeInTheDocument();
  });

  it('shows loading state', () => {
    render(<DataTable data={[]} columns={mockColumns} keyField="id" isLoading />);
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('shows error state', () => {
    const error = new Error('Test error');
    render(<DataTable data={[]} columns={mockColumns} keyField="id" error={error} />);
    expect(screen.getByText('Error: Test error')).toBeInTheDocument();
  });

  it('shows empty state', () => {
    render(<DataTable data={[]} columns={mockColumns} keyField="id" />);
    expect(screen.getByText('No data available')).toBeInTheDocument();
  });

  it('sorts data when clicking sortable column headers', () => {
    render(<DataTable data={mockData} columns={mockColumns} keyField="id" />);

    fireEvent.click(screen.getByText('Name'));
    let rows = screen.getAllByRole('row').slice(1);
    expect(rows[0]).toHaveTextContent('Alice');
    expect(rows[1]).toHaveTextContent('Bob');
    expect(rows[2]).toHaveTextContent('Charlie');

    fireEvent.click(screen.getByText('Name'));
    rows = screen.getAllByRole('row').slice(1);
    expect(rows[0]).toHaveTextContent('Charlie');
    expect(rows[1]).toHaveTextContent('Bob');
    expect(rows[2]).toHaveTextContent('Alice');

    fireEvent.click(screen.getByText('Name'));
    rows = screen.getAllByRole('row').slice(1);
    expect(rows[0]).toHaveTextContent('Alice');
    expect(rows[1]).toHaveTextContent('Bob');
    expect(rows[2]).toHaveTextContent('Charlie');
  });

  it('applies custom row class names', () => {
    const rowClassName = (row: TestData) => (row.active ? 'bg-success/10' : 'bg-muted/10');
    render(
      <DataTable data={mockData} columns={mockColumns} keyField="id" rowClassName={rowClassName} />
    );

    const rows = screen.getAllByRole('row').slice(1);
    expect(rows[0]).toHaveClass('bg-success/10');
    expect(rows[1]).toHaveClass('bg-muted/10');
    expect(rows[2]).toHaveClass('bg-success/10');
  });
});
