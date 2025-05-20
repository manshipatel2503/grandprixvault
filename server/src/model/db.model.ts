export type Driver = {
  driver_id: string;
  given_name: string;
  family_name: string;
  permanent_number: number;
  code: string;
  nationality: string;
  date_of_birth: Date;
};

export type Team = {
  team_id: string;
  name: string;
  nationality: string;
  url: string;
};

export type Circuit = {
  circuit_id: string;
  name: string;
  country: string;
  city: string;
  url: string;
  latitude: number;
  longitude: number;
};

export type Race = {
  race_id: string;
  name: string;
  circuit_id: string;
  season_id: number;
  date: Date;
  url: string;
};

export type RaceResult = {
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
  year: number;
  champion_id: string;
  champion_points: number;
  champion_wins: number;
  team_id: string;
};
