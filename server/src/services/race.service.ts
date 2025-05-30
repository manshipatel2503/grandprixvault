import prisma from "../connections/prisma";
import { RaceWinner } from "../types";
import { getCachedData, setCachedData } from "./cache.service";

export const getRaceWinnersByYearService = async (
  year: number
): Promise<RaceWinner[]> => {
  const cacheKey = `race-winners-${year}`;
  const cached = await getCachedData(cacheKey);
  if (cached) {
    return cached;
  }

  const races = await prisma.race.findMany({
    where: {
      season: {
        year: year,
      },
    },
    include: {
      results: {
        where: {
          position: 1,
        },
        include: {
          driver: true,
          team: true,
        },
      },
      circuit: true,
    },
  });

  const winners = races
    .map((race: any) => {
      const winner = race.results[0];
      if (!winner?.driver || !winner?.team) return null;

      return {
        driverId: winner.driver.id,
        driverName: `${winner.driver.given_name} ${winner.driver.family_name}`,
        constructorId: winner.team.id,
        constructorName: winner.team.name,
        constructorUrl: winner.team.url,
        raceName: race.name,
        raceDate: race.date.toISOString(),
        position: winner.position,
        points: winner.points,
        circuit: {
          id: race.circuit.id,
          name: race.circuit.name,
          country: race.circuit.country,
          city: race.circuit.city,
          latitude: race.circuit.latitude,
          longitude: race.circuit.longitude,
          url: race.circuit.url,
        },
      };
    })
    .filter((item): item is RaceWinner => item !== null);
  await setCachedData(cacheKey, winners);
  return winners;
};
