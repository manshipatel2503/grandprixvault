import { Season } from "./../../generated/prisma/index.d";
import axios from "axios";

const BASE_URL = "https://api.jolpi.ca/ergast/f1";

export async function fetchSeasons(): Promise<any[]> {
  const res = await axios.get(`${BASE_URL}/seasons.json?limit=100`);
  // console.log("Seasong", res.data.MRData.SeasonTable.Seasons);
  console.log("season");
  return res.data.MRData.SeasonTable.Seasons;
}

export async function fetchDriverStandings(year: number): Promise<any[]> {
  console.log("year", year);
  const res = await axios.get(`${BASE_URL}/${year}/driverstandings`);
  return (
    res.data.MRData.StandingsTable.StandingsLists[0]?.DriverStandings || []
  );
}

export async function fetchDriver(): Promise<any[]> {
  const res = await axios.get(`${BASE_URL}/drivers?limit=1000`);
  return res.data.MRData.DriverTable.Drivers;
}
export async function fetchCircuits(): Promise<any[]> {
  const res = await axios.get(`${BASE_URL}/circuits?limit=1000`);
  return res.data.MRData.CircuitTable.Circuits;
}

export async function fetchConstructor(): Promise<any[]> {
  const res = await axios.get(`${BASE_URL}/constructors?limit=1000`);
  return res.data.MRData.ConstructorTable.Constructors;
}

export async function fetchRaces(): Promise<any[]> {
  const res = await axios.get(`${BASE_URL}/races.json?limit=1000`);
  return res.data.MRData.RaceTable.Races;
}
