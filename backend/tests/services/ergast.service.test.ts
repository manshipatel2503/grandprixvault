import { jest, describe, it, expect, beforeEach } from "@jest/globals";
import { PrismaClient, Prisma } from "@prisma/client";
import prisma from "../../src/connections/prisma";
import * as utils from "../../src/utils/ergast-api-utils";
import logger from "../../src/config/logger";
import {
  saveAllSeasons,
  deleteAllData,
  fetchSeasonData,
  updateCurrentSeason,
} from "../../src/services/ergast.service";
import { mapErgastData } from "../../src/mapper/ergast.mapper";
import { mockStandingsTable, mockRaceTable } from "../__mocks__/ergast.mock";
import { RaceTable, StandingsTable } from "../../src/types/ergast.types";
import { Driver, Team, Circuit } from "../../src/types/database.types";

type MockPrismaClient = {
  driver: {
    createMany: jest.Mock<() => Promise<Prisma.BatchPayload>>;
    deleteMany: jest.Mock<() => Promise<Prisma.BatchPayload>>;
    findMany: jest.Mock<() => Promise<Driver[]>>;
    upsert: jest.Mock<() => Promise<Driver>>;
  };
  team: {
    createMany: jest.Mock<() => Promise<Prisma.BatchPayload>>;
    deleteMany: jest.Mock<() => Promise<Prisma.BatchPayload>>;
    findMany: jest.Mock<() => Promise<Team[]>>;
    upsert: jest.Mock<() => Promise<Team>>;
  };
  circuit: {
    createMany: jest.Mock<() => Promise<Prisma.BatchPayload>>;
    deleteMany: jest.Mock<() => Promise<Prisma.BatchPayload>>;
    findMany: jest.Mock<() => Promise<Circuit[]>>;
    upsert: jest.Mock<() => Promise<Circuit>>;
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
  $transaction: jest.Mock<
    (callback: (tx: MockPrismaClient) => Promise<void>) => Promise<void>
  >;
};

jest.mock("../../src/connections/prisma", () => {
  const mockPrisma: MockPrismaClient = {
    driver: {
      createMany: jest.fn(),
      deleteMany: jest.fn(),
      findMany: jest.fn(),
      upsert: jest.fn(),
    },
    team: {
      createMany: jest.fn(),
      deleteMany: jest.fn(),
      findMany: jest.fn(),
      upsert: jest.fn(),
    },
    circuit: {
      createMany: jest.fn(),
      deleteMany: jest.fn(),
      findMany: jest.fn(),
      upsert: jest.fn(),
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
    $transaction: jest.fn((callback) => callback(mockPrisma)),
  };

  return {
    __esModule: true,
    default: mockPrisma as unknown as PrismaClient,
  };
});

jest.mock("../../src/utils/ergast-api-utils", () => ({
  fetchDriverStandings: jest.fn<() => Promise<StandingsTable>>(),
  fetchRaceResults: jest.fn<() => Promise<RaceTable>>(),
  getSeasons: jest.fn<() => Promise<number[]>>(),
}));

jest.mock("../../src/config/logger", () => ({
  __esModule: true,
  default: {
    info: jest.fn<() => void>(),
    error: jest.fn<() => void>(),
  },
}));

jest.mock("../../src/mapper/ergast.mapper", () => ({
  mapErgastData: jest.fn<() => Record<string, unknown>>(),
}));

jest.mock("../../src/services/cache.service", () => ({
  clearCache: jest.fn<() => Promise<void>>(),
}));

describe("saveAllSeasons", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should fetch season data, map it and save to DB skipping duplicates", async () => {
    (utils.getSeasons as jest.Mock<() => Promise<number[]>>).mockResolvedValue([
      2020,
    ]);
    (
      prisma.season.findMany as unknown as jest.Mock<
        () => Promise<Array<{ year: number }>>
      >
    ).mockResolvedValue([]);
    (
      utils.fetchDriverStandings as jest.Mock<() => Promise<StandingsTable>>
    ).mockResolvedValue(mockStandingsTable);
    (
      utils.fetchRaceResults as jest.Mock<() => Promise<RaceTable>>
    ).mockResolvedValue(mockRaceTable);

    // Mock existing entities
    const mockDriver: Driver = {
      id: "driver-1",
      slug: "lewis-hamilton",
      given_name: "Lewis",
      family_name: "Hamilton",
      permanent_number: 44,
      code: "HAM",
      nationality: "British",
      date_of_birth: new Date("1985-01-07"),
    };

    const mockTeam: Team = {
      id: "team-1",
      slug: "mercedes",
      name: "Mercedes",
      nationality: "German",
      url: "http://example.com/mercedes",
    };

    const mockCircuit: Circuit = {
      id: "circuit-1",
      slug: "red_bull_ring",
      name: "Red Bull Ring",
      url: "http://example.com/red-bull-ring",
      city: "Spielberg",
      country: "Austria",
      latitude: 47.2197,
      longitude: 14.7647,
    };

    (
      prisma.driver.findMany as unknown as jest.Mock<() => Promise<Driver[]>>
    ).mockResolvedValue([mockDriver]);
    (
      prisma.team.findMany as unknown as jest.Mock<() => Promise<Team[]>>
    ).mockResolvedValue([mockTeam]);
    (
      prisma.circuit.findMany as unknown as jest.Mock<() => Promise<Circuit[]>>
    ).mockResolvedValue([mockCircuit]);

    (mapErgastData as jest.Mock).mockReturnValue({
      drivers: [mockDriver],
      teams: [mockTeam],
      circuits: [mockCircuit],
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

    // Mock upsert responses
    (
      prisma.driver.upsert as unknown as jest.Mock<() => Promise<Driver>>
    ).mockResolvedValue(mockDriver);
    (
      prisma.team.upsert as unknown as jest.Mock<() => Promise<Team>>
    ).mockResolvedValue(mockTeam);
    (
      prisma.circuit.upsert as unknown as jest.Mock<() => Promise<Circuit>>
    ).mockResolvedValue(mockCircuit);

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

    // Verify that existing entities were fetched
    expect(prisma.driver.findMany).toHaveBeenCalled();
    expect(prisma.team.findMany).toHaveBeenCalled();
    expect(prisma.circuit.findMany).toHaveBeenCalled();

    // Verify that upsert was called for each entity
    expect(prisma.driver.upsert).toHaveBeenCalled();
    expect(prisma.team.upsert).toHaveBeenCalled();
    expect(prisma.circuit.upsert).toHaveBeenCalled();
  });

  it("should handle errors during season fetch without crashing", async () => {
    (utils.getSeasons as jest.Mock<() => Promise<number[]>>).mockResolvedValue([
      2020,
    ]);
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
    (
      prisma.season.findMany as unknown as jest.Mock<
        () => Promise<Array<{ year: number }>>
      >
    ).mockResolvedValue([]);
    (
      utils.fetchDriverStandings as jest.Mock<() => Promise<StandingsTable>>
    ).mockResolvedValue(mockStandingsTable);
    (
      utils.fetchRaceResults as jest.Mock<() => Promise<RaceTable>>
    ).mockResolvedValue(mockRaceTable);

    // Mock existing entities
    const mockDriver: Driver = {
      id: "driver-1",
      slug: "lewis-hamilton",
      given_name: "Lewis",
      family_name: "Hamilton",
      permanent_number: 44,
      code: "HAM",
      nationality: "British",
      date_of_birth: new Date("1985-01-07"),
    };

    const mockTeam: Team = {
      id: "team-1",
      slug: "mercedes",
      name: "Mercedes",
      nationality: "German",
      url: "http://example.com/mercedes",
    };

    const mockCircuit: Circuit = {
      id: "circuit-1",
      slug: "red_bull_ring",
      name: "Red Bull Ring",
      url: "http://example.com/red-bull-ring",
      city: "Spielberg",
      country: "Austria",
      latitude: 47.2197,
      longitude: 14.7647,
    };

    (
      prisma.driver.findMany as unknown as jest.Mock<() => Promise<Driver[]>>
    ).mockResolvedValue([mockDriver]);
    (
      prisma.team.findMany as unknown as jest.Mock<() => Promise<Team[]>>
    ).mockResolvedValue([mockTeam]);
    (
      prisma.circuit.findMany as unknown as jest.Mock<() => Promise<Circuit[]>>
    ).mockResolvedValue([mockCircuit]);

    (mapErgastData as jest.Mock).mockReturnValue({
      drivers: [mockDriver],
      teams: [mockTeam],
      circuits: [mockCircuit],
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

    // Mock upsert to fail
    (
      prisma.driver.upsert as unknown as jest.Mock<() => Promise<Driver>>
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
    (
      utils.fetchDriverStandings as jest.Mock<() => Promise<StandingsTable>>
    ).mockResolvedValue(mockStandingsTable);
    const error = new Error("API Error");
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

describe("updateCurrentSeason", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should update current season data successfully", async () => {
    // Mock API responses
    (
      utils.fetchDriverStandings as jest.Mock<() => Promise<StandingsTable>>
    ).mockResolvedValue(mockStandingsTable);
    (
      utils.fetchRaceResults as jest.Mock<() => Promise<RaceTable>>
    ).mockResolvedValue(mockRaceTable);

    // Mock existing entities
    const mockDriver: Driver = {
      id: "driver-1",
      slug: "lewis-hamilton",
      given_name: "Lewis",
      family_name: "Hamilton",
      permanent_number: 44,
      code: "HAM",
      nationality: "British",
      date_of_birth: new Date("1985-01-07"),
    };

    const mockTeam: Team = {
      id: "team-1",
      slug: "mercedes",
      name: "Mercedes",
      nationality: "German",
      url: "http://example.com/mercedes",
    };

    const mockCircuit: Circuit = {
      id: "circuit-1",
      slug: "red_bull_ring",
      name: "Red Bull Ring",
      url: "http://example.com/red-bull-ring",
      city: "Spielberg",
      country: "Austria",
      latitude: 47.2197,
      longitude: 14.7647,
    };

    // Mock database queries
    (
      prisma.driver.findMany as unknown as jest.Mock<() => Promise<Driver[]>>
    ).mockResolvedValue([mockDriver]);
    (
      prisma.team.findMany as unknown as jest.Mock<() => Promise<Team[]>>
    ).mockResolvedValue([mockTeam]);
    (
      prisma.circuit.findMany as unknown as jest.Mock<() => Promise<Circuit[]>>
    ).mockResolvedValue([mockCircuit]);

    // Mock upsert responses
    (
      prisma.driver.upsert as unknown as jest.Mock<() => Promise<Driver>>
    ).mockResolvedValue(mockDriver);
    (
      prisma.team.upsert as unknown as jest.Mock<() => Promise<Team>>
    ).mockResolvedValue(mockTeam);
    (
      prisma.circuit.upsert as unknown as jest.Mock<() => Promise<Circuit>>
    ).mockResolvedValue(mockCircuit);

    // Mock deleteMany responses
    (
      prisma.result.deleteMany as jest.Mock<() => Promise<Prisma.BatchPayload>>
    ).mockResolvedValue({ count: 1 });
    (
      prisma.race.deleteMany as jest.Mock<() => Promise<Prisma.BatchPayload>>
    ).mockResolvedValue({ count: 1 });
    (
      prisma.season.deleteMany as jest.Mock<() => Promise<Prisma.BatchPayload>>
    ).mockResolvedValue({ count: 1 });

    // Mock createMany responses
    (
      prisma.season.createMany as jest.Mock<() => Promise<Prisma.BatchPayload>>
    ).mockResolvedValue({ count: 1 });
    (
      prisma.race.createMany as jest.Mock<() => Promise<Prisma.BatchPayload>>
    ).mockResolvedValue({ count: 1 });
    (
      prisma.result.createMany as jest.Mock<() => Promise<Prisma.BatchPayload>>
    ).mockResolvedValue({ count: 1 });

    // Mock mapped data
    (mapErgastData as jest.Mock).mockReturnValue({
      drivers: [mockDriver],
      teams: [mockTeam],
      circuits: [mockCircuit],
      seasons: [{ year: 2025, isActive: true }],
      races: [
        {
          id: "2025-1",
          seasonYear: 2025,
          round: 1,
          name: "Bahrain Grand Prix",
          date: "2025-03-02",
        },
      ],
      raceResults: [
        {
          id: "2025-1-1",
          raceId: "2025-1",
          driverId: "lewis-hamilton",
          teamId: "mercedes",
          position: 1,
          points: 25,
        },
      ],
    });

    const result = await updateCurrentSeason(2025);

    // Verify API calls
    expect(utils.fetchDriverStandings).toHaveBeenCalledWith(2025);
    expect(utils.fetchRaceResults).toHaveBeenCalledWith(2025);

    // Verify database operations
    expect(prisma.result.deleteMany).toHaveBeenCalled();
    expect(prisma.race.deleteMany).toHaveBeenCalled();
    expect(prisma.season.deleteMany).toHaveBeenCalled();
    expect(prisma.season.createMany).toHaveBeenCalled();
    expect(prisma.race.createMany).toHaveBeenCalled();
    expect(prisma.result.createMany).toHaveBeenCalled();

    // Verify result
    expect(result).toEqual({
      totalSeasonsProcessed: 1,
      totalDriversSaved: 1,
      totalTeamsSaved: 1,
      totalCircuitsSaved: 1,
      totalRacesSaved: 1,
      totalResultsSaved: 1,
      years: [2025],
      message: "Current season data successfully updated.",
    });
  });

  it("should handle API errors gracefully", async () => {
    const error = new Error("API Error");
    (
      utils.fetchDriverStandings as jest.Mock<() => Promise<StandingsTable>>
    ).mockRejectedValue(error);

    await expect(updateCurrentSeason(2025)).rejects.toThrow("API Error");
    expect(logger.error).toHaveBeenCalledWith(
      "Failed to update current season data",
      expect.objectContaining({
        error,
        year: 2025,
      })
    );
  });

  it("should handle database errors gracefully", async () => {
    (
      utils.fetchDriverStandings as jest.Mock<() => Promise<StandingsTable>>
    ).mockResolvedValue(mockStandingsTable);
    (
      utils.fetchRaceResults as jest.Mock<() => Promise<RaceTable>>
    ).mockResolvedValue(mockRaceTable);

    const error = new Error("Database Error");
    (
      prisma.driver.upsert as unknown as jest.Mock<() => Promise<Driver>>
    ).mockRejectedValue(error);

    await expect(updateCurrentSeason(2025)).rejects.toThrow("Database Error");
    expect(logger.error).toHaveBeenCalledWith(
      "Failed to update current season data",
      expect.objectContaining({
        error,
        year: 2025,
      })
    );
  });
});
