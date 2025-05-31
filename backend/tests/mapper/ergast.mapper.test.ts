import { jest, describe, it, expect, beforeEach } from "@jest/globals";
import { mapErgastData } from "../../src/mapper/ergast.mapper";
import { mockStandingsTable, mockRaceTable } from "../__mocks__/ergast.mock";

describe("Ergast Mapper", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should map driver standings and race results correctly", () => {
    const result = mapErgastData([mockStandingsTable], [mockRaceTable]);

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
    expect(driver.slug).toBe("hamilton");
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
});
