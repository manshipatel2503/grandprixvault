import { PrismaClient } from "@prisma/client";
import { END_YEAR, START_YEAR } from "../constant";
import { saveAllSeasons } from "../services";
import logger from "../config/logger";
/**
 * Seed script to populate the database with season data
 * from START_YEAR to END_YEAR using the saveAllSeasons service.
 */
const prisma = new PrismaClient();

const run = async () => {
  try {
    logger.info("Starting seed process...");
    const result = await saveAllSeasons(START_YEAR, END_YEAR);
    logger.info("Seed completed successfully:", result);
  } catch (error) {
    logger.error("Seed failed:", error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
};

// Run the seed process
run()
  .then(() => {
    logger.info("Seed process completed");
    process.exit(0);
  })
  .catch((error) => {
    logger.error("Seed process failed:", error);
    process.exit(1);
  });
