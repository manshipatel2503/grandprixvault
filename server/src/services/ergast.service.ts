import { mapErgastData } from "../mapper/ergast.mapper";
import { RaceTable, StandingsTable } from "../types";
import {
  fetchDriverStandings,
  fetchRaceResults,
  getSeasons,
} from "../utils/ergast.api";
import prisma from "../libs/prisma";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const fetchSeasonData = async (
  year: number
): Promise<{
  driverStandingsData: StandingsTable;
  raceResultsData: RaceTable;
}> => {
  const driverStandingsData = await fetchDriverStandings(year);
  console.log("fetching data of year", year);
  // Add your desired delay here (e.g., 1000ms = 1 second)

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
  console.log("from", fromYear, "to", toYear);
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
      console.error(`Failed to save data for season ${year}:`, error);
    }
  }

  const mappedData = mapErgastData(allDriverStandings, allRaceResults);
  // await prisma.result.deleteMany();
  // await prisma.race.deleteMany();
  // await prisma.circuit.deleteMany();
  // await prisma.season.deleteMany();
  // await prisma.team.deleteMany();
  // await prisma.driver.deleteMany();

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

  for (const season of mappedData.seasons) {
    await prisma.season.upsert({
      where: { year: season.year },
      create: season,
      update: {
        champion_id: season.champion_id,
        champion_points: season.champion_points,
        champion_wins: season.champion_wins,
        team_id: season.team_id,
      },
    });
  }

  await prisma.race.createMany({
    data: mappedData.races,
    skipDuplicates: true,
  });
  await prisma.result.createMany({
    data: mappedData.raceResults,
    skipDuplicates: true,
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
