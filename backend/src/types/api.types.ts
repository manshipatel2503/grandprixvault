// api reponse types
import { ParamsDictionary } from "express-serve-static-core";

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

export interface RaceYearParams extends ParamsDictionary {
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
