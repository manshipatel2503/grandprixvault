export * from "./database.types";
export * from "./api.types";
export * from "./ergast.types";
export * from "./guards.types";

export interface RaceWinner {
  driverId: string;
  driverName: string;
  constructorId: string;
  constructorName: string;
  constructorUrl: string;
  raceName: string;
  raceDate: string;
  position: number;
  points: number;
  circuit: {
    id: string;
    name: string;
    country: string;
    city: string;
    latitude: number;
    longitude: number;
    url: string;
  };
}
