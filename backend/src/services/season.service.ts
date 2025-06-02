import prisma from "../connections/prisma";
import { SeasonChampion } from "../types";
import { getCachedData, setCachedData } from "./cache.service";

const CACHE_KEY_SEASON_CHAMPIONS = "seasonChampions";

/**
 * Fetches all season champions, ordered by year ascending.
 *
 * This service first attempts to retrieve cached data for all season champions.
 * If cached data is found, it returns it immediately.
 * Otherwise, it queries the database to get all seasons with related champion and team data,
 * maps the data into the SeasonChampion format,
 * caches the result for subsequent requests, and then returns it.
 *
 * @returns Promise resolving to an array of SeasonChampion objects.
 */
export const getAllSeasonChampionsService = async (): Promise<
  SeasonChampion[]
> => {
  const cached = await getCachedData(CACHE_KEY_SEASON_CHAMPIONS);
  if (cached) {
    return cached;
  }
  const seasons = await prisma.season.findMany({
    orderBy: { year: "asc" },
    include: {
      champion: true,
      team: true,
    },
  });

  const champions = seasons.map(
    (season: {
      year: number;
      champion: {
        id: string;
        given_name: string;
        family_name: string;
        nationality: string;
      };
      team: { id: string; name: string; url: string };
      champion_points: number;
      champion_wins: number;
    }) => {
      return {
        year: season.year,
        driverId: season.champion.id,
        driverName: `${season.champion.given_name} ${season.champion.family_name}`,
        driverNationality: season.champion.nationality,
        constructorId: season.team.id,
        constructorName: season.team.name,
        points: season.champion_points,
        wins: season.champion_wins,
        constructorUrl: season.team.url,
      };
    }
  );

  await setCachedData(CACHE_KEY_SEASON_CHAMPIONS, champions);

  return champions;
};
