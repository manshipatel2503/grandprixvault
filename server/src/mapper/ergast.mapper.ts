import {
  Circuit,
  Team,
  Driver,
  Race,
  RaceResult,
  Season,
} from "../model/db.model";
import { RaceTable, StandingsTable } from "../model/ergast.model";

export function mapErgastFullData(
  standingsData: StandingsTable[],
  raceResultData: RaceTable[]
) {
  const driversMap = new Map<string, Driver>();
  const constructorsMap = new Map<string, Team>();
  const circuitsMap = new Map<string, Circuit>();

  const seasons: Season[] = [];
  const races: Race[] = [];
  const raceResults: RaceResult[] = [];

  for (const standingTable of standingsData) {
    if (
      !standingTable.StandingsLists ||
      standingTable.StandingsLists.length === 0
    ) {
      continue;
    }

    const standingList = standingTable.StandingsLists[0];

    if (
      !standingList.DriverStandings ||
      standingList.DriverStandings.length === 0
    ) {
      continue;
    }

    const champion = standingList.DriverStandings[0];

    const driver = champion.Driver;
    if (!driversMap.has(driver.driverId)) {
      driversMap.set(driver.driverId, {
        driver_id: driver.driverId,
        given_name: driver.givenName,
        family_name: driver.familyName,
        permanent_number: driver.permanentNumber
          ? parseInt(driver.permanentNumber)
          : 0,
        code: driver.code,
        nationality: driver.nationality,
        date_of_birth: new Date(driver.dateOfBirth),
      });
    }

    // Map champion constructor
    const constructor = champion.Constructors[0];
    if (!constructorsMap.has(constructor.constructorId)) {
      constructorsMap.set(constructor.constructorId, {
        team_id: constructor.constructorId,
        name: constructor.name,
        nationality: constructor.nationality,
        url: constructor.url,
      });
    }

    seasons.push({
      year: parseInt(standingTable.season),
      champion_id: driver.driverId,
      champion_points: parseInt(champion.points),
      champion_wins: parseInt(champion.wins),
      team_id: constructor.constructorId,
    });
  }

  // Process races and race results, including circuits, drivers, constructors
  for (const seasonRaces of raceResultData) {
    // console.log("seasonRaces", seasonRaces);
    for (const race of seasonRaces as any) {
      const circuit = race.Circuit;
      if (!circuitsMap.has(circuit.circuitId)) {
        circuitsMap.set(circuit.circuitId, {
          circuit_id: circuit.circuitId,
          name: circuit.circuitName,
          url: circuit.url,
          city: circuit.Location.locality,
          country: circuit.Location.country,
          latitude: parseFloat(circuit.Location.lat),
          longitude: parseFloat(circuit.Location.long),
        });
      }

      const raceId = `${race.season}_${race.round.padStart(2, "0")}`; // Ensure 2-digit round
      races.push({
        race_id: raceId,
        name: race.raceName,
        season_id: parseInt(race.season),
        circuit_id: circuit.circuitId,
        date: new Date(race.date),
        url: race.url,
      });

      for (const result of race.Results) {
        const driver = result.Driver;
        if (!driversMap.has(driver.driverId)) {
          driversMap.set(driver.driverId, {
            driver_id: driver.driverId,
            given_name: driver.givenName,
            family_name: driver.familyName,
            permanent_number: driver.permanentNumber
              ? parseInt(driver.permanentNumber)
              : 0,
            code: driver.code,
            nationality: driver.nationality,
            date_of_birth: new Date(driver.dateOfBirth),
          });
        }

        // Add constructors if not exist
        const constructor = result.Constructor;
        if (!constructorsMap.has(constructor.constructorId)) {
          constructorsMap.set(constructor.constructorId, {
            team_id: constructor.constructorId,
            name: constructor.name,
            nationality: constructor.nationality,
            url: constructor.url,
          });
        }

        raceResults.push({
          race_id: raceId,
          driver_id: driver.driverId,
          team_id: constructor.constructorId,
          position: parseInt(result.position),
          grid: parseInt(result.grid),
          laps: parseInt(result.laps),
          time: result.Time.time,
          points: parseFloat(result.points),
          round: parseInt(race.round),
        });
      }
    }
  }

  return {
    drivers: Array.from(driversMap.values()),
    teams: Array.from(constructorsMap.values()),
    circuits: Array.from(circuitsMap.values()),
    seasons,
    races,
    raceResults,
  };
}
