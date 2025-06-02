import { mapErgastData } from "../mapper/ergast.mapper";
import { RaceTable, StandingsTable } from "../types/ergast.types";
import {
  fetchDriverStandings,
  fetchRaceResults,
  getSeasons,
} from "../utils/ergast-api-utils";
import prisma from "../connections/prisma";
import { delay } from "../utils/common-utils";
import logger from "../config/logger";
import { API_DELAY } from "../constant";
import { clearCache } from "./cache.service";
import { Prisma } from "@prisma/client";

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

/**
 * Fetches and returns driver standings and race results for a given year.
 */
export const fetchSeasonData = async (
  year: number
): Promise<{
  driverStandingsData: StandingsTable;
  raceResultsData: RaceTable;
}> => {
  try {
    const driverStandingsData = await fetchDriverStandings(year);
    logger.info("Fetching data for year", { year });

    const raceResultsData = await fetchRaceResults(year);

    return {
      driverStandingsData,
      raceResultsData,
    };
  } catch (error) {
    if (error instanceof Error && error.message.includes("driver standings")) {
      logger.error("Failed to fetch driver standings", { error, year });
    } else {
      logger.error("Failed to fetch race results", { error, year });
    }
    throw error;
  }
};

/**
 * Fetches and saves all seasons between fromYear and toYear.
 * Skips existing seasons to avoid duplicate inserts.
 * Uses API delay to respect rate limits.
 * Clears cache after successful import.
 */
export const saveAllSeasons = async (
  fromYear: number,
  toYear: number
): Promise<SaveSeasonsResult> => {
  logger.info("Starting data import", { fromYear, toYear });
  const seasonsToFetch = await getSeasons(fromYear, toYear);

  const existingSeasons = await prisma.season.findMany({
    where: {
      year: {
        in: seasonsToFetch,
      },
    },
    select: {
      year: true,
    },
  });

  const existingYears = new Set(
    existingSeasons.map((s: { year: number }) => s.year)
  );
  const seasons = seasonsToFetch.filter((year) => !existingYears.has(year));
  logger.info("Seasons to import (excluding existing)", { seasons });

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
      await delay(API_DELAY);
    } catch (error) {
      logger.error("Failed to save data for season", { year, error });
      errors.push({ year, error: error as Error });
    }
  }

  try {
    // Fetch existing entities
    const existingDrivers = await prisma.driver.findMany();
    const existingTeams = await prisma.team.findMany();
    const existingCircuits = await prisma.circuit.findMany();

    // Map the data using the mapper
    const mappedData = mapErgastData(
      allDriverStandings,
      allRaceResults,
      existingDrivers,
      existingTeams,
      existingCircuits
    );

    // First, upsert drivers, teams, and circuits to ensure they exist
    for (const driver of mappedData.drivers) {
      await prisma.driver.upsert({
        where: { slug: driver.slug },
        update: driver,
        create: driver,
      });
    }

    for (const team of mappedData.teams) {
      await prisma.team.upsert({
        where: { slug: team.slug },
        update: team,
        create: team,
      });
    }

    for (const circuit of mappedData.circuits) {
      await prisma.circuit.upsert({
        where: { slug: circuit.slug },
        update: circuit,
        create: circuit,
      });
    }

    await prisma.$transaction(async (prisma: Prisma.TransactionClient) => {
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
    });

    if (seasons.length > 0) {
      await clearCache();
    }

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
      years: mappedData.seasons.map((s: { year: number }) => s.year),
      message:
        mappedData.seasons.length > 0
          ? "New seasons successfully saved to the database."
          : "No new seasons to import.",
      ...(errors.length > 0 && { errors }),
    };
  } catch (error) {
    logger.error("Failed to save data to database", { error });
    throw error;
  }
};

/**
 * Updates current season data by deleting old data and inserting fresh data.
 * Uses transaction to ensure atomicity.
 */
export const updateCurrentSeason = async (
  year: number
): Promise<SaveSeasonsResult> => {
  logger.info("Starting current season update", { year });

  try {
    // Fetch current season data
    const { driverStandingsData, raceResultsData } = await fetchSeasonData(
      year
    );

    // Fetch existing entities
    const existingDrivers = await prisma.driver.findMany();
    const existingTeams = await prisma.team.findMany();
    const existingCircuits = await prisma.circuit.findMany();

    // Map the data using the mapper
    const mappedData = mapErgastData(
      [driverStandingsData],
      [raceResultsData],
      existingDrivers,
      existingTeams,
      existingCircuits
    );

    // First, upsert drivers, teams, and circuits to ensure they exist
    for (const driver of mappedData.drivers) {
      await prisma.driver.upsert({
        where: { slug: driver.slug },
        update: driver,
        create: driver,
      });
    }

    for (const team of mappedData.teams) {
      await prisma.team.upsert({
        where: { slug: team.slug },
        update: team,
        create: team,
      });
    }

    for (const circuit of mappedData.circuits) {
      await prisma.circuit.upsert({
        where: { slug: circuit.slug },
        update: circuit,
        create: circuit,
      });
    }

    // Use transaction to ensure data consistency
    await prisma.$transaction(async (prisma: Prisma.TransactionClient) => {
      // Delete existing season data for the year
      await prisma.result.deleteMany({
        where: {
          race: {
            season: {
              year: year,
            },
          },
        },
      });

      await prisma.race.deleteMany({
        where: {
          season: {
            year: year,
          },
        },
      });

      await prisma.season.deleteMany({
        where: {
          year: year,
        },
      });

      // Create new season data
      await prisma.season.createMany({
        data: mappedData.seasons,
      });

      await prisma.race.createMany({
        data: mappedData.races,
      });

      await prisma.result.createMany({
        data: mappedData.raceResults,
      });
    });

    await clearCache();

    logger.info("Current season update completed", {
      year,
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
      years: mappedData.seasons.map((s: { year: number }) => s.year),
      message: "Current season data successfully updated.",
    };
  } catch (error) {
    logger.error("Failed to update current season data", { error, year });
    throw error;
  }
};

export const deleteAllData = async () => {
  try {
    logger.info("deletion started");

    await prisma.result.deleteMany();
    await prisma.race.deleteMany();
    await prisma.circuit.deleteMany();
    await prisma.season.deleteMany();
    await prisma.team.deleteMany();
    await prisma.driver.deleteMany();
    return { message: "data deleted" };
  } catch (error) {
    logger.error("Failed to delete existing data", { error });
    throw error;
  }
};
