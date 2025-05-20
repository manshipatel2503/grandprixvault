import prisma from "../libs/prisma";

export const getAllSeasonChampionsService = async () => {
  return prisma.season.findMany({
    orderBy: { year: "asc" },
    include: {
      champion: true,
      team: true,
    },
  });
};
