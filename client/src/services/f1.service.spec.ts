import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { setupServer } from 'msw/node';
import { http, HttpResponse } from 'msw';
import { getSeasonChampions, getRaceWinnersByYear } from './f1.service';
import type { SeasonChampion, RaceWinnersResponse } from '../types/api';

const server = setupServer();

beforeEach(() => {
  server.listen();
});

afterEach(() => {
  server.resetHandlers();
});

describe('F1 Service', () => {
  describe('getSeasonChampions', () => {
    const mockChampions: SeasonChampion[] = [
      {
        year: 2023,
        driverId: 'max_verstappen',
        driverName: 'Max Verstappen',
        driverNationality: 'Dutch',
        constructorId: 'red_bull',
        constructorName: 'Red Bull',
        points: 575,
        wins: 19,
      },
      {
        year: 2022,
        driverId: 'max_verstappen',
        driverName: 'Max Verstappen',
        driverNationality: 'Dutch',
        constructorId: 'red_bull',
        constructorName: 'Red Bull',
        points: 454,
        wins: 15,
      },
    ];

    it('should fetch season champions successfully', async () => {
      server.use(
        http.get('*/api/seasons/champions', () => {
          return HttpResponse.json({
            success: true,
            data: mockChampions,
          });
        })
      );

      const result = await getSeasonChampions();
      expect(result).toEqual(mockChampions);
    });

    it('should handle API errors', async () => {
      server.use(
        http.get('*/api/seasons/champions', () => {
          return HttpResponse.json(
            { success: false, message: 'Failed to fetch champions' },
            { status: 500 }
          );
        })
      );

      await expect(getSeasonChampions()).rejects.toThrow();
    });
  });

  describe('getRaceWinnersByYear', () => {
    const mockRaceWinners: RaceWinnersResponse = {
      year: 2023,
      winners: [
        {
          driverId: 'max_verstappen',
          driverName: 'Max Verstappen',
          constructorId: 'red_bull',
          constructorName: 'Red Bull',
          constructorUrl: 'https://example.com/red-bull',
          raceName: 'Bahrain Grand Prix',
          raceDate: '2023-03-05',
          position: 1,
          points: 25,
          circuit: {
            id: 'bahrain',
            name: 'Bahrain International Circuit',
            country: 'Bahrain',
            city: 'Sakhir',
            latitude: 26.0325,
            longitude: 50.5106,
            url: 'https://example.com/bahrain',
          },
        },
      ],
    };

    it('should fetch race winners for a specific year successfully', async () => {
      server.use(
        http.get('*/api/races/2023/winners', () => {
          return HttpResponse.json({
            success: true,
            data: mockRaceWinners,
          });
        })
      );

      const result = await getRaceWinnersByYear(2023);
      expect(result).toEqual(mockRaceWinners);
    });

    it('should handle API errors', async () => {
      server.use(
        http.get('*/api/races/2023/winners', () => {
          return HttpResponse.json(
            { success: false, message: 'Failed to fetch race winners' },
            { status: 500 }
          );
        })
      );

      await expect(getRaceWinnersByYear(2023)).rejects.toThrow();
    });

    it('should handle invalid year parameter', async () => {
      server.use(
        http.get('*/api/races/invalid/winners', () => {
          return HttpResponse.json(
            { success: false, message: 'Invalid year parameter' },
            { status: 400 }
          );
        })
      );

      await expect(getRaceWinnersByYear(NaN)).rejects.toThrow();
    });
  });
});
