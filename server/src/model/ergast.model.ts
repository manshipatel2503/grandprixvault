export interface ErgastDriver {
  driverId: string;
  permanentNumber: string;
  code: string;
  url: string;
  givenName: string;
  familyName: string;
  dateOfBirth: Date;
  nationality: string;
}

export interface ErgastConstructor {
  constructorId: string;
  url: string;
  name: string;
  nationality: string;
}

export interface ErgastLocation {
  lat: string;
  long: string;
  locality: string;
  country: string;
}

export interface ErgastCircuit {
  circuitId: string;
  url: string;
  circuitName: string;
  Location: ErgastLocation;
}

export interface ErgastTime {
  millis?: string;
  time: string;
}

export interface ErgastAverageSpeed {
  units: "kph" | "mph";
  speed: string;
}

export interface ErgastFastestLap {
  rank: string;
  lap: string;
  Time: ErgastTime;
  AverageSpeed: ErgastAverageSpeed;
}

export interface ErgastDriverStandingsResponse {
  MRData: DriverStandingsMRData;
}

export interface DriverStandingsMRData {
  xmlns: string;
  series: "f1";
  url: string;
  limit: string;
  offset: string;
  total: string;
  StandingsTable: StandingsTable;
}

export interface StandingsTable {
  driverStandings: string;
  season: string;
  round: string;
  StandingsLists: StandingsList[];
}

export interface StandingsList {
  season: string;
  round: string;
  DriverStandings: DriverStanding[];
}

export interface DriverStanding {
  position: string;
  positionText: string;
  points: string;
  wins: string;
  Driver: ErgastDriver;
  Constructors: ErgastConstructor[];
}

export interface ErgastRaceResultsResponse {
  MRData: RaceResultsMRData;
}

export interface RaceResultsMRData {
  xmlns: string;
  series: "f1";
  url: string;
  limit: string;
  offset: string;
  total: string;
  RaceTable: RaceTable;
}

export interface RaceTable {
  season: string;
  round: string;
  Races: Race[];
}

export interface Race {
  season: string;
  round: string;
  url: string;
  raceName: string;
  Circuit: ErgastCircuit;
  date: Date;
  time: string;
  Results: Result[];
}

export interface Result {
  number: string;
  position: string;
  positionText: string;
  points: string;
  Driver: ErgastDriver;
  Constructor: ErgastConstructor;
  grid: string;
  laps: string;
  Time: ErgastTime;
  FastestLap?: ErgastFastestLap;
}

export function isDriverStandingsResponse(
  response: unknown
): response is ErgastDriverStandingsResponse {
  return (
    (response as ErgastDriverStandingsResponse)?.MRData?.StandingsTable !==
    undefined
  );
}

export function isRaceResultsResponse(
  response: unknown
): response is ErgastRaceResultsResponse {
  return (
    (response as ErgastRaceResultsResponse)?.MRData?.RaceTable !== undefined
  );
}
