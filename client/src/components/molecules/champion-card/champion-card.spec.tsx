import { render, screen, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import { ChampionCard } from './champion-card';

const mockChampion = {
  year: 2022,
  driverName: 'Max Verstappen',
  driverUrl: 'https://example.com/drivers/verstappen',
  driverNationality: 'Dutch',
  points: 395,
  constructorName: 'Red Bull',
  constructorUrl: 'https://example.com/constructors/redbull',
  driverId: '1',
  constructorId: ' 3',
  wins: 2,
};

describe('ChampionCard', () => {
  it('renders driver and constructor info', () => {
    render(<ChampionCard {...mockChampion} />);
    expect(screen.getByText(/Max Verstappen/i)).toBeInTheDocument();
    expect(screen.getByText(/Red Bull/i)).toBeInTheDocument();
    expect(screen.getByText(/395/)).toBeInTheDocument();
  });

  it('has accessible role ', () => {
    const handleClick = vi.fn();
    render(<ChampionCard {...mockChampion} onClick={handleClick} />);

    const card = screen.getByRole('button');
    expect(card).toBeInTheDocument();
  });
});
