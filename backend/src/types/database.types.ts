// database schema types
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
