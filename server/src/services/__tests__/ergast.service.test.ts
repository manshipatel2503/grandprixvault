import { jest, describe, it, expect, beforeEach } from "@jest/globals";
import { PrismaClient, Prisma } from "@prisma/client";
import prisma from "../src/libs/prisma";
import * as utils from "../src/utils";
import logger from "../src/config/logger";
import {
  saveAllSeasons,
  deleteAllData,
  SaveSeasonsResult,
} from "../src/services/ergast.service";
import { mapErgastData } from "../src/mapper/ergast.mapper";
import { RaceTable, StandingsTable } from "../src/types";

type MockPrismaClient = {
  driver: {
    createMany: jest.Mock<() => Promise<Prisma.BatchPayload>>;
    deleteMany: jest.Mock<() => Promise<Prisma.BatchPayload>>;
  };
  team: {
    createMany: jest.Mock<() => Promise<Prisma.BatchPayload>>;
    deleteMany: jest.Mock<() => Promise<Prisma.BatchPayload>>;
  };
  circuit: {
    createMany: jest.Mock<() => Promise<Prisma.BatchPayload>>;
    deleteMany: jest.Mock<() => Promise<Prisma.BatchPayload>>;
  };
  season: {
    createMany: jest.Mock<() => Promise<Prisma.BatchPayload>>;
    deleteMany: jest.Mock<() => Promise<Prisma.BatchPayload>>;
  };
  race: {
    createMany: jest.Mock<() => Promise<Prisma.BatchPayload>>;
    deleteMany: jest.Mock<() => Promise<Prisma.BatchPayload>>;
  };
  result: {
    createMany: jest.Mock<() => Promise<Prisma.BatchPayload>>;
    deleteMany: jest.Mock<() => Promise<Prisma.BatchPayload>>;
  };
};

// Mock prisma client
jest.mock("../src/libs/prisma", () => {
  const mockPrisma: MockPrismaClient = {
    driver: {
      createMany: jest.fn(),
      deleteMany: jest.fn(),
    },
    team: {
      createMany: jest.fn(),
      deleteMany: jest.fn(),
    },
    circuit: {
      createMany: jest.fn(),
      deleteMany: jest.fn(),
    },
    season: {
      createMany: jest.fn(),
      deleteMany: jest.fn(),
    },
    race: {
      createMany: jest.fn(),
      deleteMany: jest.fn(),
    },
    result: {
      createMany: jest.fn(),
      deleteMany: jest.fn(),
    },
  };

  return {
    __esModule: true,
    default: mockPrisma as unknown as PrismaClient,
  };
});

// Mock utils
jest.mock("../src/utils");

// Mock logger
jest.mock("../src/config/logger", () => ({
  __esModule: true,
  default: {
    info: jest.fn(),
    error: jest.fn(),
    warn: jest.fn(),
    debug: jest.fn(),
  },
}));

// Mock mapper
jest.mock("../src/mapper/ergast.mapper");

describe("saveAllSeasons", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should fetch season data, map it and save to DB skipping duplicates", async () => {
    // Mock the seasons returned
    (utils.getSeasons as jest.Mock<() => Promise<number[]>>).mockResolvedValue([
      2020,
    ]);

    // Mock fetching functions with realistic data
    const mockStandingsTable: StandingsTable = {
      season: "2020",
      StandingsLists: [
        {
          season: "2020",
          round: "1",
          DriverStandings: [
            {
              position: "1",
              positionText: "1",
              points: "347",
              wins: "11",
              Driver: {
                driverId: "hamilton",
                permanentNumber: "44",
                code: "HAM",
                url: "http://en.wikipedia.org/wiki/Lewis_Hamilton",
                givenName: "Lewis",
                familyName: "Hamilton",
                dateOfBirth: "1985-01-07",
                nationality: "British",
              },
              Constructors: [
                {
                  constructorId: "mercedes",
                  url: "http://en.wikipedia.org/wiki/Mercedes-Benz_in_Formula_One",
                  name: "Mercedes",
                  nationality: "German",
                },
              ],
            },
          ],
        },
      ],
    };

    const mockRaceTable: RaceTable = {
      season: "2020",
      Races: [
        {
          season: "2020",
          round: "1",
          url: "http://en.wikipedia.org/wiki/2020_Austrian_Grand_Prix",
          raceName: "Austrian Grand Prix",
          Circuit: {
            circuitId: "red_bull_ring",
            url: "http://en.wikipedia.org/wiki/Red_Bull_Ring",
            circuitName: "Red Bull Ring",
            Location: {
              lat: "47.2197",
              long: "14.7647",
              locality: "Spielberg",
              country: "Austria",
            },
          },
          date: "2020-07-05",
          time: "13:10:00Z",
          Results: [
            {
              number: "44",
              position: "1",
              positionText: "1",
              points: "25",
              Driver: {
                driverId: "hamilton",
                permanentNumber: "44",
                code: "HAM",
                url: "http://en.wikipedia.org/wiki/Lewis_Hamilton",
                givenName: "Lewis",
                familyName: "Hamilton",
                dateOfBirth: "1985-01-07",
                nationality: "British",
              },
              Constructor: {
                constructorId: "mercedes",
                url: "http://en.wikipedia.org/wiki/Mercedes-Benz_in_Formula_One",
                name: "Mercedes",
                nationality: "German",
              },
              grid: "1",
              laps: "71",
              status: "Finished",
              Time: {
                millis: "1:22:50.683",
                time: "+0.699",
              },
            },
          ],
        },
      ],
    };

    (
      utils.fetchDriverStandings as jest.Mock<() => Promise<StandingsTable>>
    ).mockResolvedValue(mockStandingsTable);
    (
      utils.fetchRaceResults as jest.Mock<() => Promise<RaceTable>>
    ).mockResolvedValue(mockRaceTable);

    // Mock the mapper to return mapped data arrays
    (mapErgastData as jest.Mock).mockReturnValue({
      drivers: [
        {
          slug: "lewis-hamilton",
          name: "Lewis Hamilton",
          nationality: "British",
          dateOfBirth: "1985-01-07",
        },
      ],
      teams: [
        {
          id: "mercedes",
          name: "Mercedes",
          nationality: "German",
        },
      ],
      circuits: [
        {
          id: "red_bull_ring",
          name: "Red Bull Ring",
          country: "Austria",
        },
      ],
      seasons: [
        {
          year: 2020,
          isActive: false,
        },
      ],
      races: [
        {
          id: "2020-1",
          seasonYear: 2020,
          round: 1,
          name: "Austrian Grand Prix",
          date: "2020-07-05",
        },
      ],
      raceResults: [
        {
          id: "2020-1-1",
          raceId: "2020-1",
          driverId: "lewis-hamilton",
          teamId: "mercedes",
          position: 1,
          points: 25,
        },
      ],
    });

    // Mock successful database operations
    (
      prisma.driver.createMany as jest.Mock<() => Promise<{ count: number }>>
    ).mockResolvedValue({ count: 1 });
    (
      prisma.team.createMany as jest.Mock<() => Promise<{ count: number }>>
    ).mockResolvedValue({ count: 1 });
    (
      prisma.circuit.createMany as jest.Mock<() => Promise<{ count: number }>>
    ).mockResolvedValue({ count: 1 });
    (
      prisma.season.createMany as jest.Mock<() => Promise<{ count: number }>>
    ).mockResolvedValue({ count: 1 });
    (
      prisma.race.createMany as jest.Mock<() => Promise<{ count: number }>>
    ).mockResolvedValue({ count: 1 });
    (
      prisma.result.createMany as jest.Mock<() => Promise<{ count: number }>>
    ).mockResolvedValue({ count: 1 });

    const result = await saveAllSeasons(2020, 2020);

    // Verify logger calls
    expect(logger.info).toHaveBeenCalledWith("Starting data import", {
      fromYear: 2020,
      toYear: 2020,
    });
    expect(logger.info).toHaveBeenCalledWith("Data import completed", {
      totalSeasons: 1,
      totalDrivers: 1,
      totalTeams: 1,
      totalCircuits: 1,
      totalRaces: 1,
      totalResults: 1,
    });

    // Verify result
    expect(result).toEqual({
      totalSeasonsProcessed: 1,
      totalDriversSaved: 1,
      totalTeamsSaved: 1,
      totalCircuitsSaved: 1,
      totalRacesSaved: 1,
      totalResultsSaved: 1,
      years: [2020],
      message: "Seasons data successfully saved to the database.",
    });
  });

  it("should handle errors during season fetch without crashing", async () => {
    // Mock the seasons returned
    (utils.getSeasons as jest.Mock<() => Promise<number[]>>).mockResolvedValue([
      2020,
    ]);

    // Mock both fetch functions to reject
    (
      utils.fetchDriverStandings as jest.Mock<() => Promise<StandingsTable>>
    ).mockRejectedValue(new Error("API error"));
    (
      utils.fetchRaceResults as jest.Mock<() => Promise<RaceTable>>
    ).mockRejectedValue(new Error("API error"));

    // Mock the mapper to return empty data since fetch failed
    (mapErgastData as jest.Mock).mockReturnValue({
      drivers: [],
      teams: [],
      circuits: [],
      seasons: [],
      races: [],
      raceResults: [],
    });

    const result = await saveAllSeasons(2020, 2020);

    // Verify error was logged
    expect(logger.error).toHaveBeenCalledWith(
      "Failed to save data for season",
      expect.objectContaining({
        year: 2020,
        error: expect.any(Error),
      })
    );

    // Verify result shows error handling
    expect(result).toEqual({
      totalSeasonsProcessed: 0,
      totalDriversSaved: 0,
      totalTeamsSaved: 0,
      totalCircuitsSaved: 0,
      totalRacesSaved: 0,
      totalResultsSaved: 0,
      years: [],
      message: "Seasons data successfully saved to the database.",
      errors: [{ year: 2020, error: expect.any(Error) }],
    });
  });

  it("should handle database errors gracefully", async () => {
    // Mock the seasons returned
    (utils.getSeasons as jest.Mock<() => Promise<number[]>>).mockResolvedValue([
      2020,
    ]);

    // Mock successful fetch
    const mockStandingsTable: StandingsTable = {
      season: "2020",
      StandingsLists: [],
    };

    const mockRaceTable: RaceTable = {
      season: "2020",
      Races: [],
    };

    (
      utils.fetchDriverStandings as jest.Mock<() => Promise<StandingsTable>>
    ).mockResolvedValue(mockStandingsTable);
    (
      utils.fetchRaceResults as jest.Mock<() => Promise<RaceTable>>
    ).mockResolvedValue(mockRaceTable);

    // Mock the mapper to return some data
    (mapErgastData as jest.Mock).mockReturnValue({
      drivers: [
        {
          slug: "test",
          name: "Test",
          nationality: "Test",
          dateOfBirth: "2000-01-01",
        },
      ],
      teams: [{ id: "test", name: "Test", nationality: "Test" }],
      circuits: [{ id: "test", name: "Test", country: "Test" }],
      seasons: [{ year: 2020, isActive: false }],
      races: [
        {
          id: "test",
          seasonYear: 2020,
          round: 1,
          name: "Test",
          date: "2020-01-01",
        },
      ],
      raceResults: [
        {
          id: "test",
          raceId: "test",
          driverId: "test",
          teamId: "test",
          position: 1,
          points: 25,
        },
      ],
    });

    // Mock database error
    (
      prisma.driver.createMany as jest.Mock<() => Promise<Prisma.BatchPayload>>
    ).mockRejectedValue(new Error("Database error"));

    await expect(saveAllSeasons(2020, 2020)).rejects.toThrow("Database error");

    // Verify error was logged
    expect(logger.error).toHaveBeenCalledWith(
      "Failed to save data to database",
      expect.objectContaining({
        error: expect.any(Error),
      })
    );
  });
});

describe("deleteAllData", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should delete all data from all tables", async () => {
    // Mock all deleteMany calls to resolve
    (
      prisma.driver.deleteMany as jest.Mock<() => Promise<Prisma.BatchPayload>>
    ).mockResolvedValue({ count: 1 });
    (
      prisma.team.deleteMany as jest.Mock<() => Promise<Prisma.BatchPayload>>
    ).mockResolvedValue({ count: 1 });
    (
      prisma.circuit.deleteMany as jest.Mock<() => Promise<Prisma.BatchPayload>>
    ).mockResolvedValue({ count: 1 });
    (
      prisma.season.deleteMany as jest.Mock<() => Promise<Prisma.BatchPayload>>
    ).mockResolvedValue({ count: 1 });
    (
      prisma.race.deleteMany as jest.Mock<() => Promise<Prisma.BatchPayload>>
    ).mockResolvedValue({ count: 1 });
    (
      prisma.result.deleteMany as jest.Mock<() => Promise<Prisma.BatchPayload>>
    ).mockResolvedValue({ count: 1 });

    await deleteAllData();

    expect(prisma.driver.deleteMany).toHaveBeenCalled();
    expect(prisma.team.deleteMany).toHaveBeenCalled();
    expect(prisma.circuit.deleteMany).toHaveBeenCalled();
    expect(prisma.season.deleteMany).toHaveBeenCalled();
    expect(prisma.race.deleteMany).toHaveBeenCalled();
    expect(prisma.result.deleteMany).toHaveBeenCalled();
  });

  it("should log error if deletion fails", async () => {
    (
      prisma.driver.deleteMany as jest.Mock<() => Promise<Prisma.BatchPayload>>
    ).mockRejectedValue(new Error("Deletion failed"));

    await expect(deleteAllData()).rejects.toThrow("Deletion failed");

    expect(logger.error).toHaveBeenCalledWith(
      "Failed to delete existing data",
      expect.objectContaining({
        error: expect.any(Error),
      })
    );
  });
});
