export interface Circuit {
  id: string;
  name: string;
  country: string;
  city: string;
  latitude: number;
  longitude: number;
}

export interface RaceWinner {
  driverId: string;
  driverName: string;
  constructorId: string;
  constructorName: string;
  raceName: string;
  raceDate: string;
  position: number;
  points: number;
  circuit: Circuit;
}

export interface SeasonChampion {
  year: number;
  driverId: string;
  driverName: string;
  constructorId: string;
  constructorName: string;
  points: number;
  wins: number;
  podiums: number;
}

export interface ApiError {
  message: string;
  status: number;
  details?: unknown;
}
