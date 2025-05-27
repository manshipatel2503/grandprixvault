import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { ChampionCard } from './champion-card';

describe('ChampionCard', () => {
  const mockChampion = {
    year: 2023,
    driverId: 'max_verstappen',
    driverName: 'Max Verstappen',
    driverNationality: 'Dutch',
    constructorId: 'red_bull',
    constructorName: 'Red Bull Racing',
    points: 575,
    wins: 19,
  };

  it('renders champion information correctly', () => {
    render(<ChampionCard {...mockChampion} />);

    expect(screen.getByText('2023')).toBeInTheDocument();
    expect(screen.getByText('Max Verstappen')).toBeInTheDocument();
    expect(screen.getByText('Dutch')).toBeInTheDocument();
    expect(screen.getByText('Red Bull Racing')).toBeInTheDocument();
  });

  it('calls onClick when clicked', () => {
    const handleClick = vi.fn();
    render(<ChampionCard {...mockChampion} onClick={handleClick} />);

    fireEvent.click(screen.getByText('2023').parentElement!);
    expect(handleClick).toHaveBeenCalled();
  });

  it('applies correct classes', () => {
    render(<ChampionCard {...mockChampion} />);
    const card = screen.getByText('2023').parentElement;

    expect(card).toHaveClass(
      'bg-card',
      'rounded-lg',
      'p-6',
      'shadow-md',
      'hover:shadow-lg',
      'transition-shadow',
      'cursor-pointer'
    );
  });
});
