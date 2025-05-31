import { jest, describe, it, expect, beforeEach } from "@jest/globals";
import { PrismaClient, Prisma } from "@prisma/client";
import prisma from "../../src/connections/prisma";
import { getCachedData, setCachedData } from "../../src/services/cache.service";
import { getAllSeasonChampionsService } from "../../src/services/season.service";
import { SeasonChampion } from "../../src/types/api.types";

type MockSeason = {
  id: string;
  year: number;
  champion_id: string;
  champion_points: number;
  champion_wins: number;
  team_id: string;
  champion: {
    id: string;
    given_name: string;
    family_name: string;
    nationality: string;
  };
  team: {
    id: string;
    name: string;
    url: string;
  };
};

// Mock dependencies with proper types
jest.mock("../../src/connections/prisma", () => ({
  season: {
    findMany: jest.fn<() => Promise<MockSeason[]>>(),
  },
}));

jest.mock("../../src/services/cache.service", () => ({
  getCachedData: jest.fn<() => Promise<SeasonChampion[] | null>>(),
  setCachedData:
    jest.fn<(key: string, data: SeasonChampion[]) => Promise<void>>(),
}));

describe("Season Service", () => {
  const mockCacheKey = "seasonChampions";

  const mockSeasonChampion: SeasonChampion = {
    year: 2023,
    driverId: "driver1",
    driverName: "John Doe",
    driverNationality: "British",
    constructorId: "team1",
    constructorName: "Test Team",
    constructorUrl: "http://test-team.com",
    points: 300,
    wins: 10,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("getAllSeasonChampionsService", () => {
    it("should return cached data when available", async () => {
      const mockGetCachedData = getCachedData as jest.Mock<
        () => Promise<SeasonChampion[] | null>
      >;
      mockGetCachedData.mockResolvedValue([mockSeasonChampion]);

      const result = await getAllSeasonChampionsService();

      expect(getCachedData).toHaveBeenCalledWith(mockCacheKey);
      expect(result).toEqual([mockSeasonChampion]);
      expect(prisma.season.findMany).not.toHaveBeenCalled();
    });

    it("should fetch and cache data when no cache available", async () => {
      const mockSeason: MockSeason = {
        id: "season1",
        year: 2023,
        champion_id: "driver1",
        champion_points: 300,
        champion_wins: 10,
        team_id: "team1",
        champion: {
          id: "driver1",
          given_name: "John",
          family_name: "Doe",
          nationality: "British",
        },
        team: {
          id: "team1",
          name: "Test Team",
          url: "http://test-team.com",
        },
      };

      const mockGetCachedData = getCachedData as jest.Mock<
        () => Promise<SeasonChampion[] | null>
      >;
      const mockFindMany = jest.mocked(prisma.season.findMany);
      mockGetCachedData.mockResolvedValue(null);
      mockFindMany.mockResolvedValue([mockSeason]);

      const result = await getAllSeasonChampionsService();

      expect(getCachedData).toHaveBeenCalledWith(mockCacheKey);
      expect(prisma.season.findMany).toHaveBeenCalledWith({
        orderBy: { year: "asc" },
        include: {
          champion: true,
          team: true,
        },
      });
      expect(setCachedData).toHaveBeenCalledWith(mockCacheKey, result);
      expect(result).toEqual([mockSeasonChampion]);
    });

    it("should return empty array when no seasons found", async () => {
      const mockGetCachedData = getCachedData as jest.Mock<
        () => Promise<SeasonChampion[] | null>
      >;
      const mockFindMany = jest.mocked(prisma.season.findMany);
      mockGetCachedData.mockResolvedValue(null);
      mockFindMany.mockResolvedValue([]);

      const result = await getAllSeasonChampionsService();

      expect(result).toEqual([]);
    });

    it("should handle database errors gracefully", async () => {
      const mockGetCachedData = getCachedData as jest.Mock<
        () => Promise<SeasonChampion[] | null>
      >;
      const mockFindMany = jest.mocked(prisma.season.findMany);
      mockGetCachedData.mockResolvedValue(null);
      mockFindMany.mockRejectedValue(new Error("Database error"));

      await expect(getAllSeasonChampionsService()).rejects.toThrow(
        "Database error"
      );
    });
  });
});
