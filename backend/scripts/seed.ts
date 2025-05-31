import { END_YEAR, START_YEAR } from "../src/constant";
import { saveAllSeasons } from "../src/services";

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
