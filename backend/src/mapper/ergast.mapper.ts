/**
 * Maps data from the external Ergast API format to the internal database schema format.
 * Ensures existing entities are reused and new ones are created with unique IDs.
 */
import {
  Driver,
  Team,
  Circuit,
  Race,
  RaceResult,
  Season,
} from "../types/database.types";
import {
  ErgastCircuit,
  ErgastConstructor,
  ErgastDriver,
  RaceTable,
  StandingsTable,
} from "../types/ergast.types";
import { v4 as uuidv4 } from "uuid";

type ErgastToDbMappedResponse = {
  drivers: Driver[];
  teams: Team[];
  circuits: Circuit[];
  seasons: Season[];
  races: Race[];
  raceResults: RaceResult[];
};

const mapDriver = (driver: ErgastDriver, id: string): Driver => {
  return {
    id,
    slug: driver.driverId,
    given_name: driver.givenName,
    family_name: driver.familyName,
    permanent_number: driver.permanentNumber
      ? parseInt(driver.permanentNumber)
      : 0,
    code: driver.code,
    nationality: driver.nationality,
    date_of_birth: new Date(driver.dateOfBirth),
  };
};

const mapTeam = (constructor: ErgastConstructor, id: string): Team => {
  return {
    id,
    slug: constructor.constructorId,
    name: constructor.name,
    nationality: constructor.nationality,
    url: constructor.url,
  };
};

const mapCircuit = (circuit: ErgastCircuit, id: string): Circuit => {
  return {
    id,
    slug: circuit.circuitId,
    name: circuit.circuitName,
    url: circuit.url,
    city: circuit.Location.locality,
    country: circuit.Location.country,
    latitude: parseFloat(circuit.Location.lat),
    longitude: parseFloat(circuit.Location.long),
  };
};

export const mapErgastData = (
  standingsData: StandingsTable[],
  raceResultData: RaceTable[],
  existingDrivers: Driver[],
  existingTeams: Team[],
  existingCircuits: Circuit[]
): ErgastToDbMappedResponse => {
  const driversMap = new Map<string, Driver>();
  const constructorsMap = new Map<string, Team>();
  const circuitsMap = new Map<string, Circuit>();

  const seasons: Season[] = [];
  const races: Race[] = [];
  const raceResults: RaceResult[] = [];

  // Create maps for existing entities
  existingDrivers.forEach((driver) => {
    driversMap.set(driver.slug, driver);
  });
  existingTeams.forEach((team) => {
    constructorsMap.set(team.slug, team);
  });
  existingCircuits.forEach((circuit) => {
    circuitsMap.set(circuit.slug, circuit);
  });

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

    // Add driver if not exists
    const driver = champion.Driver;
    const driverSlug = `${driver.givenName.toLowerCase()}-${driver.familyName.toLowerCase()}`;
    if (!driversMap.has(driverSlug)) {
      const driverId = uuidv4();
      const newDriver = mapDriver(driver, driverId);
      newDriver.slug = driverSlug;
      driversMap.set(driverSlug, newDriver);
    }
    const mappedDriver = driversMap.get(driverSlug)!;

    // Add constructor if not exists
    const constructor = champion.Constructors[0];
    const teamSlug = constructor.name.toLowerCase().replace(/\s+/g, "-");
    if (!constructorsMap.has(teamSlug)) {
      const teamId = uuidv4();
      const newTeam = mapTeam(constructor, teamId);
      newTeam.slug = teamSlug;
      constructorsMap.set(teamSlug, newTeam);
    }
    const mappedTeam = constructorsMap.get(teamSlug)!;

    seasons.push({
      id: uuidv4(),
      year: parseInt(standingTable.season),
      champion_id: mappedDriver.id,
      champion_points: parseInt(champion.points),
      champion_wins: parseInt(champion.wins),
      team_id: mappedTeam.id,
    });
  }

  for (const seasonRaces of raceResultData) {
    for (const race of seasonRaces.Races) {
      // Add circuit if not exists
      const circuit = race.Circuit;
      const circuitSlug = circuit.circuitId;
      if (!circuitsMap.has(circuitSlug)) {
        const circuitId = uuidv4();
        const newCircuit = mapCircuit(circuit, circuitId);
        newCircuit.slug = circuitSlug;
        circuitsMap.set(circuitSlug, newCircuit);
      }
      const mappedCircuit = circuitsMap.get(circuitSlug)!;

      // Create race entity
      const raceId = uuidv4();
      races.push({
        id: raceId,
        name: race.raceName,
        season_id:
          seasons.find((s) => s.year === parseInt(race.season))?.id || "",
        circuit_id: mappedCircuit.id,
        date: new Date(race.date),
        url: race.url,
      });

      for (const result of race.Results) {
        // Add driver if not exists
        const driver = result.Driver;
        const driverSlug = `${driver.givenName.toLowerCase()}-${driver.familyName.toLowerCase()}`;
        if (!driversMap.has(driverSlug)) {
          const driverId = uuidv4();
          const newDriver = mapDriver(driver, driverId);
          newDriver.slug = driverSlug;
          driversMap.set(driverSlug, newDriver);
        }
        const mappedDriver = driversMap.get(driverSlug)!;

        // Add constructor if not exists
        const constructor = result.Constructor;
        const teamSlug = constructor.name.toLowerCase().replace(/\s+/g, "-");
        if (!constructorsMap.has(teamSlug)) {
          const teamId = uuidv4();
          const newTeam = mapTeam(constructor, teamId);
          newTeam.slug = teamSlug;
          constructorsMap.set(teamSlug, newTeam);
        }
        const mappedTeam = constructorsMap.get(teamSlug)!;

        // Create race result entity
        raceResults.push({
          id: uuidv4(),
          race_id: raceId,
          driver_id: mappedDriver.id,
          team_id: mappedTeam.id,
          position: parseInt(result.position),
          grid: parseInt(result.grid),
          laps: parseInt(result.laps),
          time: result.Time.time,
          points: Math.floor(parseFloat(result.points)),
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
};
