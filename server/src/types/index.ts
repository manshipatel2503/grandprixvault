export * from "./database.types";
export * from "./api.types";
export * from "./ergast.types";
export * from "./guards.types";

// Database Models
export type Driver = {
  id: string;
  slug: string;
  given_name: string;
  family_name: string;
  permanent_number: number;
  code: string;
  nationality: string;
  date_of_birth: Date;
};

export type Team = {
  id: string;
  slug: string;
  name: string;
  nationality: string;
  url: string;
};

export type Circuit = {
  id: string;
  slug: string;
  name: string;
  country: string;
  city: string;
  url: string;
  latitude: number;
  longitude: number;
};

export type Race = {
  id: string;
  name: string;
  circuit_id: string;
  season_id: string;
  date: Date;
  url: string;
};

export type RaceResult = {
  id: string;
  race_id: string;
  driver_id: string;
  team_id: string;
  position: number;
  grid: number;
  laps: number;
  time: string;
  points: number;
  round: number;
};

export type Season = {
  id: string;
  year: number;
  champion_id: string;
  champion_points: number;
  champion_wins: number;
  team_id: string;
};

// API Types
export interface RaceWinner {
  driverId: string;
  driverName: string;
  constructorId: string;
  constructorName: string;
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
  };
}

export interface RaceWinnersResponse {
  year: number;
  winners: RaceWinner[];
}

export interface RaceYearParams {
  year: string;
}

export interface SeasonChampion {
  year: number;
  driverId: string;
  driverName: string;
  driverUrl?: string;
  driverNationality: string;
  constructorId: string;
  constructorName: string;
  constructorUrl?: string;
  points: number;
  wins: number;
}

export interface SeasonChampionsResponse {
  champions: SeasonChampion[];
}

export interface ErrorResponse {
  message: string;
  statusCode?: number;
}

// Ergast API Types
export interface ErgastLocation {
  lat: string;
  long: string;
  locality: string;
  country: string;
}

export interface ErgastCircuit {
  circuitId: string;
  circuitName: string;
  url: string;
  Location: ErgastLocation;
}

export interface ErgastConstructor {
  constructorId: string;
  name: string;
  nationality: string;
  url: string;
}

export interface ErgastDriver {
  driverId: string;
  permanentNumber?: string;
  code: string;
  url: string;
  givenName: string;
  familyName: string;
  dateOfBirth: string;
  nationality: string;
}

export interface ErgastResult {
  number: string;
  position: string;
  positionText: string;
  points: string;
  Driver: ErgastDriver;
  Constructor: ErgastConstructor;
  grid: string;
  laps: string;
  status: string;
  Time: {
    millis: string;
    time: string;
  };
}

export interface ErgastRace {
  season: string;
  round: string;
  url: string;
  raceName: string;
  Circuit: ErgastCircuit;
  date: string;
  time: string;
  Results: ErgastResult[];
}

export interface RaceTable {
  season: string;
  Races: ErgastRace[];
}

export interface DriverStanding {
  position: string;
  positionText: string;
  points: string;
  wins: string;
  Driver: ErgastDriver;
  Constructors: ErgastConstructor[];
}

export interface StandingList {
  season: string;
  round: string;
  DriverStandings: DriverStanding[];
}

export interface StandingsTable {
  season: string;
  StandingsLists: StandingList[];
}

// Type Guards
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
