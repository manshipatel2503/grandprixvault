import { jest, describe, it, expect, beforeEach } from "@jest/globals";
import { PrismaClient, Prisma } from "@prisma/client";
import prisma from "../../src/connections/prisma";
import * as utils from "../../src/utils/ergast.api";
import logger from "../../src/config/logger";
import {
  saveAllSeasons,
  deleteAllData,
  fetchSeasonData,
} from "../../src/services/ergast.service";
import { mapErgastData } from "../../src/mapper/ergast.mapper";
import { RaceTable, StandingsTable } from "../../src/types/ergast.types";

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
    findMany: jest.Mock<() => Promise<Array<{ year: number }>>>;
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

jest.mock("../../src/connections/prisma", () => {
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
      findMany: jest.fn(),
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

jest.mock("../../src/utils/ergast.api");
jest.mock("../../src/config/logger", () => ({
  __esModule: true,
  default: {
    info: jest.fn(),
    error: jest.fn(),
    warn: jest.fn(),
    debug: jest.fn(),
  },
}));
jest.mock("../../src/mapper/ergast.mapper");

describe("saveAllSeasons", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should fetch season data, map it and save to DB skipping duplicates", async () => {
    (utils.getSeasons as jest.Mock<() => Promise<number[]>>).mockResolvedValue([
      2020,
    ]);

    // Mock no existing seasons
    (
      prisma.season.findMany as unknown as jest.Mock<
        () => Promise<Array<{ year: number }>>
      >
    ).mockResolvedValue([]);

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

    expect(result).toEqual({
      totalSeasonsProcessed: 1,
      totalDriversSaved: 1,
      totalTeamsSaved: 1,
      totalCircuitsSaved: 1,
      totalRacesSaved: 1,
      totalResultsSaved: 1,
      years: [2020],
      message: "New seasons successfully saved to the database.",
    });
  });

  it("should handle errors during season fetch without crashing", async () => {
    (utils.getSeasons as jest.Mock<() => Promise<number[]>>).mockResolvedValue([
      2020,
    ]);

    // Mock no existing seasons
    (
      prisma.season.findMany as unknown as jest.Mock<
        () => Promise<Array<{ year: number }>>
      >
    ).mockResolvedValue([]);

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

    expect(logger.error).toHaveBeenCalledWith(
      "Failed to save data for season",
      expect.objectContaining({
        year: 2020,
        error: expect.any(Error),
      })
    );

    expect(result).toEqual({
      totalSeasonsProcessed: 0,
      totalDriversSaved: 0,
      totalTeamsSaved: 0,
      totalCircuitsSaved: 0,
      totalRacesSaved: 0,
      totalResultsSaved: 0,
      years: [],
      message: "No new seasons to import.",
      errors: [{ year: 2020, error: expect.any(Error) }],
    });
  });

  it("should handle database errors gracefully", async () => {
    (utils.getSeasons as jest.Mock<() => Promise<number[]>>).mockResolvedValue([
      2020,
    ]);

    // Mock no existing seasons
    (
      prisma.season.findMany as unknown as jest.Mock<
        () => Promise<Array<{ year: number }>>
      >
    ).mockResolvedValue([]);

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

    (
      prisma.driver.createMany as jest.Mock<() => Promise<Prisma.BatchPayload>>
    ).mockRejectedValue(new Error("Database error"));

    await expect(saveAllSeasons(2020, 2020)).rejects.toThrow("Database error");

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

describe("fetchSeasonData", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should fetch both driver standings and race results for a given year", async () => {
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
          Results: [],
        },
      ],
    };

    (
      utils.fetchDriverStandings as jest.Mock<() => Promise<StandingsTable>>
    ).mockResolvedValue(mockStandingsTable);
    (
      utils.fetchRaceResults as jest.Mock<() => Promise<RaceTable>>
    ).mockResolvedValue(mockRaceTable);

    const result = await fetchSeasonData(2020);

    expect(result).toEqual({
      driverStandingsData: mockStandingsTable,
      raceResultsData: mockRaceTable,
    });
    expect(utils.fetchDriverStandings).toHaveBeenCalledWith(2020);
    expect(utils.fetchRaceResults).toHaveBeenCalledWith(2020);
    expect(logger.info).toHaveBeenCalledWith("Fetching data for year", {
      year: 2020,
    });
  });

  it("should handle errors when fetching driver standings", async () => {
    const error = new Error("driver standings API Error");
    (
      utils.fetchDriverStandings as jest.Mock<() => Promise<StandingsTable>>
    ).mockRejectedValue(error);

    await expect(fetchSeasonData(2020)).rejects.toThrow(
      "driver standings API Error"
    );
    expect(logger.error).toHaveBeenCalledWith(
      "Failed to fetch driver standings",
      expect.objectContaining({
        error,
        year: 2020,
      })
    );
  });

  it("should handle errors when fetching race results", async () => {
    const mockStandingsTable: StandingsTable = {
      season: "2020",
      StandingsLists: [],
    };
    const error = new Error("API Error");

    (
      utils.fetchDriverStandings as jest.Mock<() => Promise<StandingsTable>>
    ).mockResolvedValue(mockStandingsTable);
    (
      utils.fetchRaceResults as jest.Mock<() => Promise<RaceTable>>
    ).mockRejectedValue(error);

    await expect(fetchSeasonData(2020)).rejects.toThrow("API Error");
    expect(logger.error).toHaveBeenCalledWith(
      "Failed to fetch race results",
      expect.objectContaining({
        error,
        year: 2020,
      })
    );
  });
});
