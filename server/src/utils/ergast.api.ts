import axios from "axios";
import { ERGAST_BASE_URL } from "../constant";
import { RaceTable, StandingsTable } from "../model/ergast.model";

export async function fetchDriverStandings(
  year: number
): Promise<StandingsTable> {
  const res = await axios.get(
    `${ERGAST_BASE_URL}/${year}/driverstandings/1.json`
  );
  return res.data.MRData.StandingsTable;
}

export async function fetchRaceResults(year: number): Promise<RaceTable> {
  const res = await axios.get(`${ERGAST_BASE_URL}/${year}/results/1.json`);
  return res.data.MRData.RaceTable.Races;
}

export async function getSeasons(
  fromYear: number,
  toYear: number
): Promise<number[]> {
  const seasons: number[] = [];
  for (let year = fromYear; year <= toYear; year++) {
    seasons.push(year);
  }
  return seasons;
}
