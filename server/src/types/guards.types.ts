import { RaceWinner, SeasonChampion } from "./api.types";

export const isRaceWinner = (data: unknown): data is RaceWinner => {
  return (
    typeof data === "object" &&
    data !== null &&
    "driverId" in data &&
    "driverName" in data &&
    "constructorId" in data &&
    "constructorName" in data &&
    "raceName" in data &&
    "raceDate" in data &&
    "position" in data &&
    "points" in data &&
    "circuit" in data
  );
};

export const isSeasonChampion = (data: unknown): data is SeasonChampion => {
  return (
    typeof data === "object" &&
    data !== null &&
    "year" in data &&
    "driverId" in data &&
    "driverName" in data &&
    "constructorId" in data &&
    "constructorName" in data &&
    "points" in data &&
    "wins" in data
  );
};
