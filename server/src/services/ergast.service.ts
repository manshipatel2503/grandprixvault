import { mapErgastData } from "../mapper/ergast.mapper";
import { RaceTable, StandingsTable } from "../types";
import { fetchDriverStandings, fetchRaceResults, getSeasons } from "../utils";
import prisma from "../libs/prisma";
import { delay } from "../utils/common-utils";
import logger from "../config/logger";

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
): Promise<{}> => {
  logger.info("Starting data import", { fromYear, toYear });
  const seasons = await getSeasons(fromYear, toYear);

  const allDriverStandings = [];
  const allRaceResults = [];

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
    }
  }

  await deleteAllData();
  const mappedData = mapErgastData(allDriverStandings, allRaceResults);

  await prisma.driver.createMany({
    data: mappedData.drivers,
    skipDuplicates: true,
  });
  await prisma.team.createMany({
    data: mappedData.teams,
    skipDuplicates: true,
  });
  await prisma.circuit.createMany({
    data: mappedData.circuits,
    skipDuplicates: true,
  });
  await prisma.season.createMany({
    data: mappedData.seasons,
    skipDuplicates: true,
  });

  await prisma.race.createMany({
    data: mappedData.races,
    skipDuplicates: true,
  });
  await prisma.result.createMany({
    data: mappedData.raceResults,
    skipDuplicates: true,
  });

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
  };
};

export const deleteAllData = async () => {
  await prisma.result.deleteMany();
  await prisma.race.deleteMany();
  await prisma.circuit.deleteMany();
  await prisma.season.deleteMany();
  await prisma.team.deleteMany();
  await prisma.driver.deleteMany();
};
