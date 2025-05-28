import { mapErgastData } from "../mapper/ergast.mapper";
import { RaceTable, StandingsTable } from "../types";
import { fetchDriverStandings, fetchRaceResults, getSeasons } from "../utils";
import prisma from "../libs/prisma";
import { delay } from "../utils/common-utils";
import logger from "../config/logger";

export interface SaveSeasonsResult {
  totalSeasonsProcessed: number;
  totalDriversSaved: number;
  totalTeamsSaved: number;
  totalCircuitsSaved: number;
  totalRacesSaved: number;
  totalResultsSaved: number;
  years: number[];
  message: string;
  errors?: Array<{ year: number; error: Error }>;
}

export const fetchSeasonData = async (
  year: number
): Promise<{
  driverStandingsData: StandingsTable;
  raceResultsData: RaceTable;
}> => {
  const driverStandingsData = await fetchDriverStandings(year);
  logger.info("Fetching data for year", { year });

  const raceResultsData = await fetchRaceResults(year);

  return {
    driverStandingsData,
    raceResultsData,
  };
};

export const saveAllSeasons = async (
  fromYear: number,
  toYear: number
): Promise<SaveSeasonsResult> => {
  logger.info("Starting data import", { fromYear, toYear });
  const seasons = await getSeasons(fromYear, toYear);

  const allDriverStandings = [];
  const allRaceResults = [];
  const errors: Array<{ year: number; error: Error }> = [];

  for (const year of seasons) {
    try {
      const { driverStandingsData, raceResultsData } = await fetchSeasonData(
        year
      );
      allDriverStandings.push(driverStandingsData);
      allRaceResults.push(raceResultsData);
      await delay(3000);
    } catch (error) {
      logger.error("Failed to save data for season", { year, error });
      errors.push({ year, error: error as Error });
    }
  }

  try {
    await deleteAllData();
    const mappedData = mapErgastData(allDriverStandings, allRaceResults);

    // Use Promise.all for concurrent database operations
    await Promise.all([
      prisma.driver.createMany({
        data: mappedData.drivers,
        skipDuplicates: true,
      }),
      prisma.team.createMany({
        data: mappedData.teams,
        skipDuplicates: true,
      }),
      prisma.circuit.createMany({
        data: mappedData.circuits,
        skipDuplicates: true,
      }),
      prisma.season.createMany({
        data: mappedData.seasons,
        skipDuplicates: true,
      }),
      prisma.race.createMany({
        data: mappedData.races,
        skipDuplicates: true,
      }),
      prisma.result.createMany({
        data: mappedData.raceResults,
        skipDuplicates: true,
      }),
    ]);

    logger.info("Data import completed", {
      totalSeasons: mappedData.seasons.length,
      totalDrivers: mappedData.drivers.length,
      totalTeams: mappedData.teams.length,
      totalCircuits: mappedData.circuits.length,
      totalRaces: mappedData.races.length,
      totalResults: mappedData.raceResults.length,
    });

    return {
      totalSeasonsProcessed: mappedData.seasons.length,
      totalDriversSaved: mappedData.drivers.length,
      totalTeamsSaved: mappedData.teams.length,
      totalCircuitsSaved: mappedData.circuits.length,
      totalRacesSaved: mappedData.races.length,
      totalResultsSaved: mappedData.raceResults.length,
      years: mappedData.seasons.map((s) => s.year),
      message: "Seasons data successfully saved to the database.",
      ...(errors.length > 0 && { errors }),
    };
  } catch (error) {
    logger.error("Failed to save data to database", { error });
    throw error;
  }
};

export const deleteAllData = async () => {
  try {
    await Promise.all([
      prisma.result.deleteMany(),
      prisma.race.deleteMany(),
      prisma.circuit.deleteMany(),
      prisma.season.deleteMany(),
      prisma.team.deleteMany(),
      prisma.driver.deleteMany(),
    ]);
  } catch (error) {
    logger.error("Failed to delete existing data", { error });
    throw error;
  }
};
