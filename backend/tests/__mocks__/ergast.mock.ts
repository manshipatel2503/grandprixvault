import { RaceTable, StandingsTable } from "../../src/types/ergast.types";

export const mockStandingsTable: StandingsTable = {
  season: "2020",
  StandingsLists: [
    {
      season: "2020",
      round: "1",
      DriverStandings: [
        {
          position: "1",
          positionText: "1",
          points: "347",
          wins: "11",
          Driver: {
            driverId: "hamilton",
            permanentNumber: "44",
            code: "HAM",
            url: "http://en.wikipedia.org/wiki/Lewis_Hamilton",
            givenName: "Lewis",
            familyName: "Hamilton",
            dateOfBirth: "1985-01-07",
            nationality: "British",
          },
          Constructors: [
            {
              constructorId: "mercedes",
              url: "http://en.wikipedia.org/wiki/Mercedes-Benz_in_Formula_One",
              name: "Mercedes",
              nationality: "German",
            },
          ],
        },
      ],
    },
  ],
};

export const mockRaceTable: RaceTable = {
  season: "2020",
  Races: [
    {
      season: "2020",
      round: "1",
      url: "http://en.wikipedia.org/wiki/2020_Austrian_Grand_Prix",
      raceName: "Austrian Grand Prix",
      Circuit: {
        circuitId: "red_bull_ring",
        url: "http://en.wikipedia.org/wiki/Red_Bull_Ring",
        circuitName: "Red Bull Ring",
        Location: {
          lat: "47.2197",
          long: "14.7647",
          locality: "Spielberg",
          country: "Austria",
        },
      },
      date: "2020-07-05",
      time: "13:10:00Z",
      Results: [
        {
          number: "44",
          position: "1",
          positionText: "1",
          points: "25",
          Driver: {
            driverId: "hamilton",
            permanentNumber: "44",
            code: "HAM",
            url: "http://en.wikipedia.org/wiki/Lewis_Hamilton",
            givenName: "Lewis",
            familyName: "Hamilton",
            dateOfBirth: "1985-01-07",
            nationality: "British",
          },
          Constructor: {
            constructorId: "mercedes",
            url: "http://en.wikipedia.org/wiki/Mercedes-Benz_in_Formula_One",
            name: "Mercedes",
            nationality: "German",
          },
          grid: "1",
          laps: "71",
          status: "Finished",
          Time: {
            millis: "1:22:50.683",
            time: "+0.699",
          },
        },
      ],
    },
  ],
};
