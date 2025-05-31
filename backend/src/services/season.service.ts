import prisma from "../connections/prisma";
import { SeasonChampion } from "../types";
import { getCachedData, setCachedData } from "./cache.service";

const CACHE_KEY_SEASON_CHAMPIONS = "seasonChampions";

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

  const champions = seasons.map((season) => {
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
  });

  await setCachedData(CACHE_KEY_SEASON_CHAMPIONS, champions);

  return champions;
};
