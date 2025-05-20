import prisma from "../libs/prisma";

export const getRaceWinnersByYearService = async (year: number) => {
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
    .map((race) => {
      const winner = race.results[0];
      return {
        raceName: race.name,
        date: race.date,
        circuit: race.circuit,
        driver: winner?.driver,
        team: winner?.team,
      };
    })
    .filter((item) => item.driver);

  return winners;
};
