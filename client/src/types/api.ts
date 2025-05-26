export interface Circuit {
  id: string;
  name: string;
  country: string;
  city: string;
  latitude: number;
  longitude: number;
  url: string;
}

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
  circuit: Circuit;
}

export interface RaceWinnersResponse {
  year: number;
  winners: RaceWinner[];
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

export interface SuccessResponse<T> {
  success: true;
  data: T;
}

export interface ErrorResponse {
  success: false;
  message: string;
  statusCode?: number;
  errors?: string | string[];
}

export type ApiResponse<T> = SuccessResponse<T> | ErrorResponse;
