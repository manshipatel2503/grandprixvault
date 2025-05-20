import { mapErgastFullData } from "../mapper/ergast.mapper";
import { RaceTable, StandingsTable } from "../model/ergast.model";
import {
  fetchDriverStandings,
  fetchRaceResults,
  getSeasons,
} from "../utils/ergast.api";
import prisma from "../libs/prisma";

export async function fetchSeasonData(year: number): Promise<{
  driverStandingsData: StandingsTable;
  raceResultsData: RaceTable;
}> {
  const [driverStandingsData, raceResultsData] = await Promise.all([
    fetchDriverStandings(year),
    fetchRaceResults(year),
  ]);

  return {
    driverStandingsData,
    raceResultsData,
  };
}

export async function saveAllSeasons(fromYear: number, toYear: number) {
  // : Promise<{
  // allDriverStandings: StandingsTable[];
  // allRaceResults: RaceTable[];
  // }>
  const seasons = await getSeasons(fromYear, toYear);

  const allDriverStandings = [];
  const allRaceResults = [];

  for (const year of seasons) {
    try {
      console.log(`Saving data for season ${year}...`);
      const { driverStandingsData, raceResultsData } = await fetchSeasonData(
        year
      );

      allDriverStandings.push(driverStandingsData);
      allRaceResults.push(raceResultsData);
    } catch (error) {
      console.error(`Failed to save data for season ${year}:`, error);
    }
  }

  const mapped = mapErgastFullData(allDriverStandings, allRaceResults);
  // await prisma.result.deleteMany();
  // await prisma.race.deleteMany();
  // await prisma.season.deleteMany();
  // await prisma.circuit.deleteMany();
  // await prisma.team.deleteMany();
  // await prisma.driver.deleteMany();
  await prisma.driver.createMany({
    data: mapped.drivers,
    skipDuplicates: true,
  });
  await prisma.team.createMany({ data: mapped.teams, skipDuplicates: true });
  await prisma.circuit.createMany({
    data: mapped.circuits,
    skipDuplicates: true,
  });

  for (const season of mapped.seasons) {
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

  await prisma.race.createMany({ data: mapped.races, skipDuplicates: true });
  await prisma.result.createMany({
    data: mapped.raceResults,
    skipDuplicates: true,
  });

  return {
    mapped: mapped as any,
  };
}
