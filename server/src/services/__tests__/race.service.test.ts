import { jest, describe, it, expect, beforeEach } from "@jest/globals";
import { PrismaClient, Prisma } from "@prisma/client";
import prisma from "../../connections/prisma";
import { getCachedData, setCachedData } from "../cache.service";
import { getRaceWinnersByYearService } from "../race.service";
import { RaceWinner } from "../../types";

type MockRace = {
  id: string;
  name: string;
  url: string;
  circuit_id: string;
  season_id: string;
  date: Date;
  circuit: {
    id: string;
    name: string;
    country: string;
    city: string;
    latitude: number;
    longitude: number;
    url: string;
  };
  results: {
    position: number;
    points: number;
    driver: {
      id: string;
      given_name: string;
      family_name: string;
    };
    team: {
      id: string;
      name: string;
      url: string;
    };
  }[];
};

// Mock dependencies with proper types
jest.mock("../../libs/prisma", () => ({
  race: {
    findMany: jest.fn<() => Promise<MockRace[]>>(),
  },
}));

jest.mock("../cache.service", () => ({
  getCachedData: jest.fn<() => Promise<RaceWinner[] | null>>(),
  setCachedData: jest.fn<(key: string, data: RaceWinner[]) => Promise<void>>(),
}));

describe("Race Service", () => {
  const mockYear = 2023;
  const mockCacheKey = `race-winners-${mockYear}`;

  const mockRaceWinner: RaceWinner = {
    driverId: "driver1",
    driverName: "John Doe",
    constructorId: "team1",
    constructorName: "Test Team",
    constructorUrl: "http://test-team.com",
    raceName: "Test Grand Prix",
    raceDate: "2023-01-01T00:00:00.000Z",
    position: 1,
    points: 25,
    circuit: {
      id: "circuit1",
      name: "Test Circuit",
      country: "Test Country",
      city: "Test City",
      latitude: 0,
      longitude: 0,
      url: "http://test-circuit.com",
    },
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("getRaceWinnersByYearService", () => {
    it("should return cached data when available", async () => {
      const mockGetCachedData = getCachedData as jest.Mock<
        () => Promise<RaceWinner[] | null>
      >;
      mockGetCachedData.mockResolvedValue([mockRaceWinner]);

      const result = await getRaceWinnersByYearService(mockYear);

      expect(getCachedData).toHaveBeenCalledWith(mockCacheKey);
      expect(result).toEqual([mockRaceWinner]);
      expect(prisma.race.findMany).not.toHaveBeenCalled();
    });

    it("should fetch and cache data when no cache available", async () => {
      const mockRace: MockRace = {
        id: "race1",
        name: "Test Grand Prix",
        url: "http://test-race.com",
        circuit_id: "circuit1",
        season_id: "season1",
        date: new Date("2023-01-01"),
        circuit: {
          id: "circuit1",
          name: "Test Circuit",
          country: "Test Country",
          city: "Test City",
          latitude: 0,
          longitude: 0,
          url: "http://test-circuit.com",
        },
        results: [
          {
            position: 1,
            points: 25,
            driver: {
              id: "driver1",
              given_name: "John",
              family_name: "Doe",
            },
            team: {
              id: "team1",
              name: "Test Team",
              url: "http://test-team.com",
            },
          },
        ],
      };

      const mockGetCachedData = getCachedData as jest.Mock<
        () => Promise<RaceWinner[] | null>
      >;
      const mockFindMany = jest.mocked(prisma.race.findMany);
      mockGetCachedData.mockResolvedValue(null);
      mockFindMany.mockResolvedValue([mockRace]);

      const result = await getRaceWinnersByYearService(mockYear);

      expect(getCachedData).toHaveBeenCalledWith(mockCacheKey);
      expect(prisma.race.findMany).toHaveBeenCalledWith({
        where: {
          season: {
            year: mockYear,
          },
        },
        include: {
          results: {
            where: {
              position: 1,
            },
            include: {
              driver: true,
              team: true,
            },
          },
          circuit: true,
        },
      });
      expect(setCachedData).toHaveBeenCalledWith(mockCacheKey, result);
      expect(result).toEqual([mockRaceWinner]);
    });

    it("should filter out races without winners", async () => {
      const mockRace: MockRace = {
        id: "race1",
        name: "Test Grand Prix",
        url: "http://test-race.com",
        circuit_id: "circuit1",
        season_id: "season1",
        date: new Date("2023-01-01"),
        circuit: {
          id: "circuit1",
          name: "Test Circuit",
          country: "Test Country",
          city: "Test City",
          latitude: 0,
          longitude: 0,
          url: "http://test-circuit.com",
        },
        results: [], // No winner
      };

      const mockGetCachedData = getCachedData as jest.Mock<
        () => Promise<RaceWinner[] | null>
      >;
      const mockFindMany = jest.mocked(prisma.race.findMany);
      mockGetCachedData.mockResolvedValue(null);
      mockFindMany.mockResolvedValue([mockRace]);

      const result = await getRaceWinnersByYearService(mockYear);

      expect(result).toEqual([]);
    });

    it("should handle database errors gracefully", async () => {
      const mockGetCachedData = getCachedData as jest.Mock<
        () => Promise<RaceWinner[] | null>
      >;
      const mockFindMany = jest.mocked(prisma.race.findMany);
      mockGetCachedData.mockResolvedValue(null);
      mockFindMany.mockRejectedValue(new Error("Database error"));

      await expect(getRaceWinnersByYearService(mockYear)).rejects.toThrow(
        "Database error"
      );
    });
  });
});
