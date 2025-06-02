import { RaceWinner } from "../../src/types";

// Entity Mock Data
export const mockRaceWinner: RaceWinner = {
  driverId: "hamilton",
  driverName: "Lewis Hamilton",
  constructorId: "mercedes",
  constructorName: "Mercedes",
  raceName: "Austrian Grand Prix",
  raceDate: "2020-07-05",
  position: 1,
  points: 25,
  circuit: {
    id: "red_bull_ring",
    name: "Red Bull Ring",
    country: "Austria",
    city: "Spielberg",
    latitude: 47.2197,
    longitude: 14.7647,
  },
};

export const mockSeasonChampion = {
  year: 2020,
  driverId: "hamilton",
  driverName: "Lewis Hamilton",
  driverUrl: "http://en.wikipedia.org/wiki/Lewis_Hamilton",
  driverNationality: "British",
  constructorId: "mercedes",
  constructorName: "Mercedes",
  constructorUrl: "http://en.wikipedia.org/wiki/Mercedes-Benz_in_Formula_One",
  points: 347,
  wins: 11,
};

// API Response Mocks
export const mockRaceWinnersResponse = {
  success: true,
  data: {
    year: 2020,
    winners: [mockRaceWinner],
  },
};

export const mockSeasonChampionsResponse = {
  success: true,
  data: [mockSeasonChampion],
};

// Error Response Mocks
export const mockNotFoundError = {
  success: false,
  message: "No race winners found for the specified year",
  statusCode: 404,
};

export const mockServerError = {
  success: false,
  message: "Internal server error",
  statusCode: 500,
};

// Database Mock Types
export type MockRace = {
  id: string;
  name: string;
  url: string;
  circuit_id: string;
  season_id: string;
  date: Date;
  circuit: {
    id: string;
    name: string;
    country: string;
    city: string;
    latitude: number;
    longitude: number;
    url: string;
  };
  results: {
    position: number;
    points: number;
    driver: {
      id: string;
      given_name: string;
      family_name: string;
    };
    team: {
      id: string;
      name: string;
      url: string;
    };
  }[];
};

// Database Mock Data
export const mockRace: MockRace = {
  id: "race1",
  name: "Test Grand Prix",
  url: "http://test-race.com",
  circuit_id: "circuit1",
  season_id: "season1",
  date: new Date("2023-01-01"),
  circuit: {
    id: "circuit1",
    name: "Test Circuit",
    country: "Test Country",
    city: "Test City",
    latitude: 0,
    longitude: 0,
    url: "http://test-circuit.com",
  },
  results: [
    {
      position: 1,
      points: 25,
      driver: {
        id: "driver1",
        given_name: "John",
        family_name: "Doe",
      },
      team: {
        id: "team1",
        name: "Test Team",
        url: "http://test-team.com",
      },
    },
  ],
};
