/**
 * Represents a race winner with driver and constructor details
 */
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

/**
 * Response type for race winners endpoint
 */
export interface RaceWinnersResponse {
  year: number;
  winners: RaceWinner[];
}

/**
 * Request parameters for race year endpoints
 */
export interface RaceYearParams {
  year: string;
}

/**
 * Represents a season champion with driver and constructor details
 */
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

/**
 * Response type for season champions endpoint
 */
export interface SeasonChampionsResponse {
  champions: SeasonChampion[];
}

/**
 * Standard error response type
 */
export interface ErrorResponse {
  message: string;
  statusCode?: number;
}
