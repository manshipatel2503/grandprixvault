"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchSeasons = fetchSeasons;
exports.fetchDriverStandings = fetchDriverStandings;
async function fetchSeasons() {
    const res = await fetch("https://api.jolpi.ca/ergast/f1/seasons");
    const json = await res.json();
    return json.MRData.SeasonTable.Seasons;
}
async function fetchDriverStandings() {
    const res = await fetch(`http://ergast.com/api/f1/driverstandings`);
    const json = await res.json();
    return json.MRData;
}
//# sourceMappingURL=f1sync.js.map