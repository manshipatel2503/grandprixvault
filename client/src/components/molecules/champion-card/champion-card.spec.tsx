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

describe(ChampionCard.name, () => {
  beforeEach(() => {
    // Mock window.open
    vi.spyOn(window, 'open').mockImplementation(() => null);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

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

  it('opens constructor profile in new tab when constructor link is clicked', () => {
    render(<ChampionCard {...mockChampion} />);

    const constructorLink = screen.getByLabelText(`Open ${mockChampion.constructorName}'s profile`);
    fireEvent.click(constructorLink);

    expect(window.open).toHaveBeenCalledWith(mockChampion.constructorUrl, '_blank');
  });

  it('prevents card click when external links are clicked', () => {
    const handleCardClick = vi.fn();
    render(<ChampionCard {...mockChampion} onClick={handleCardClick} />);

    const driverLink = screen.getByLabelText(`Open ${mockChampion.driverName}'s profile`);
    fireEvent.click(driverLink);

    expect(handleCardClick).not.toHaveBeenCalled();
    expect(window.open).toHaveBeenCalledWith(mockChampion.driverUrl, '_blank');
  });
});
