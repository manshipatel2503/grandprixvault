import prisma from "../connections/prisma";
import { RaceWinner } from "../types/api.types";
import { getCachedData, setCachedData } from "./cache.service";

/**
 * Retrieves the race winners for a given year.
 *
 * This function first checks if the data for the specified year is cached.
 * If cached data exists, it returns that to improve performance.
 * Otherwise, it queries the database for races in the given year,
 * including the winner results, their drivers and teams, and circuit info.
 *
 * The results are then mapped into the RaceWinner format and cached for future requests.
 *
 * @param year - The racing season year to fetch winners for.
 * @returns A promise resolving to an array of RaceWinner objects.
 */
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
    .map(
      (race: {
        results: {
          driver?: { id: string; given_name: string; family_name: string };
          team?: { id: string; name: string };
          position: number;
          points: number;
        }[];
        name: string;
        date: Date;
        circuit: {
          id: string;
          name: string;
          country: string;
          city: string;
          latitude: number;
          longitude: number;
        };
      }) => {
        const winner = race.results[0];
        if (!winner?.driver || !winner?.team) return null;

        return {
          driverId: winner.driver.id,
          driverName: `${winner.driver.given_name} ${winner.driver.family_name}`,
          constructorId: winner.team.id,
          constructorName: winner.team.name,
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
          },
        };
      }
    )
    .filter((item: unknown): item is RaceWinner => item !== null);
  await setCachedData(cacheKey, winners);
  return winners;
};
