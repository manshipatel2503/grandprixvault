import { END_YEAR, START_YEAR } from "../constant";
import { saveAllSeasons } from "../services";
/**
 * Seed script to populate the database with season data 
 * from START_YEAR to END_YEAR using the saveAllSeasons service.
 */
const run = async () => {
  try {
    const result = await saveAllSeasons(START_YEAR, END_YEAR);
    console.log("✅ Seed completed successfully:");
    console.table(result);
  } catch (error) {
    console.error("Seed failed:", error);
    process.exit(1);
  }
};

run();
