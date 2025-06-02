import { jest, describe, it, expect, beforeEach } from "@jest/globals";
import { mapErgastData } from "../../src/mapper/ergast.mapper";
import { mockStandingsTable, mockRaceTable } from "../__mocks__/ergast.mock";
import { Driver, Team, Circuit } from "../../src/types/database.types";

describe("Ergast Mapper", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should map driver standings and race results correctly", () => {
    const existingDrivers: Driver[] = [];
    const existingTeams: Team[] = [];
    const existingCircuits: Circuit[] = [];

    const result = mapErgastData(
      [mockStandingsTable],
      [mockRaceTable],
      existingDrivers,
      existingTeams,
      existingCircuits
    );

    // Check if all required entities are present
    expect(result).toBeDefined();
    expect(result.drivers).toHaveLength(1);
    expect(result.teams).toHaveLength(1);
    expect(result.circuits).toHaveLength(1);
    expect(result.seasons).toHaveLength(1);
    expect(result.races).toHaveLength(1);
    expect(result.raceResults).toHaveLength(1);

    // Verify driver mapping
    const driver = result.drivers[0];
    expect(driver.slug).toBe("lewis-hamilton");
    expect(driver.given_name).toBe("Lewis");
    expect(driver.family_name).toBe("Hamilton");
    expect(driver.permanent_number).toBe(44);
    expect(driver.code).toBe("HAM");
    expect(driver.nationality).toBe("British");

    // Verify team mapping
    const team = result.teams[0];
    expect(team.slug).toBe("mercedes");
    expect(team.name).toBe("Mercedes");
    expect(team.nationality).toBe("German");

    // Verify circuit mapping
    const circuit = result.circuits[0];
    expect(circuit.slug).toBe("red_bull_ring");
    expect(circuit.name).toBe("Red Bull Ring");
    expect(circuit.city).toBe("Spielberg");
    expect(circuit.country).toBe("Austria");
    expect(circuit.latitude).toBe(47.2197);
    expect(circuit.longitude).toBe(14.7647);

    // Verify season mapping
    const season = result.seasons[0];
    expect(season.year).toBe(2020);
    expect(season.champion_points).toBe(347);
    expect(season.champion_wins).toBe(11);

    // Verify race mapping
    const race = result.races[0];
    expect(race.name).toBe("Austrian Grand Prix");
    expect(race.date).toEqual(new Date("2020-07-05"));
    expect(race.url).toBe(
      "http://en.wikipedia.org/wiki/2020_Austrian_Grand_Prix"
    );

    // Verify race result mapping
    const raceResult = result.raceResults[0];
    expect(raceResult.position).toBe(1);
    expect(raceResult.grid).toBe(1);
    expect(raceResult.laps).toBe(71);
    expect(raceResult.points).toBe(25);
    expect(raceResult.time).toBe("+0.699");
    expect(raceResult.round).toBe(1);
  });

  it("should reuse existing entities when available", () => {
    const existingDriver = {
      id: "existing-driver-id",
      slug: "lewis-hamilton",
      given_name: "Lewis",
      family_name: "Hamilton",
      permanent_number: 44,
      code: "HAM",
      nationality: "British",
      date_of_birth: new Date("1985-01-07"),
    };

    const existingTeam = {
      id: "existing-team-id",
      slug: "mercedes",
      name: "Mercedes",
      nationality: "German",
      url: "http://example.com/mercedes",
    };

    const existingCircuit = {
      id: "existing-circuit-id",
      slug: "red_bull_ring",
      name: "Red Bull Ring",
      url: "http://example.com/red-bull-ring",
      city: "Spielberg",
      country: "Austria",
      latitude: 47.2197,
      longitude: 14.7647,
    };

    const result = mapErgastData(
      [mockStandingsTable],
      [mockRaceTable],
      [existingDriver],
      [existingTeam],
      [existingCircuit]
    );

    // Verify that existing entities are reused
    expect(result.drivers[0].id).toBe("existing-driver-id");
    expect(result.teams[0].id).toBe("existing-team-id");
    expect(result.circuits[0].id).toBe("existing-circuit-id");
  });
});
