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
  const seasonUpdates = mapped.seasons.map((season) =>
    prisma.season.upsert({
      where: { year: season.year },
      create: season,
      update: {
        champion_id: season.champion_id,
        champion_points: season.champion_points,
        champion_wins: season.champion_wins,
        team_id: season.team_id,
      },
    })
  );

  await prisma.$transaction([
    prisma.driver.createMany({ data: mapped.drivers, skipDuplicates: true }),
    prisma.team.createMany({
      data: mapped.teams,
      skipDuplicates: true,
    }),
    prisma.circuit.createMany({ data: mapped.circuits, skipDuplicates: true }),
    ...seasonUpdates,
    prisma.race.createMany({ data: mapped.races, skipDuplicates: true }),
    prisma.result.createMany({
      data: mapped.raceResults,
      skipDuplicates: true,
    }),
  ]);

  return {
    mapped: mapped as any,
  };
}
