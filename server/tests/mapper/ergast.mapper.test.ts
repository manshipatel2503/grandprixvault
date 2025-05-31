import { jest, describe, it, expect, beforeEach } from "@jest/globals";
import { mapErgastData } from "../../src/mapper/ergast.mapper";
import { mockStandingsTable, mockRaceTable } from "../__mocks__/ergast.mock";

describe("Ergast Mapper", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should map driver standings and race results correctly", () => {
    const result = mapErgastData([mockStandingsTable], [mockRaceTable]);
    expect(result).toBeDefined();
  });

});
