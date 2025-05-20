import prisma from "../libs/prisma";
import { SeasonChampion } from "../types/api.types";

export const getAllSeasonChampionsService = async (): Promise<
  SeasonChampion[]
> => {
  const seasons = await prisma.season.findMany({
    orderBy: { year: "asc" },
    include: {
      champion: true,
      team: true,
    },
  });

  return seasons.map((season) => {
    const champion: SeasonChampion = {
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

    return champion;
  });
};
