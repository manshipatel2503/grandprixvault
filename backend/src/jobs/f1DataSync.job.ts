import cron from "node-cron";
import logger from "../config/logger";
import { updateCurrentSeason } from "../services/ergast.service";

// Run every Saturday at 1 AM
const CRON_SCHEDULE = "0 1 * * 6";

export const syncDatabase = () => {
  logger.info(
    "Registering F1 data sync job for 2025 season (runs every Saturday at 1 AM)"
  );

  cron.schedule(CRON_SCHEDULE, async () => {
    try {
      logger.info("Starting scheduled update for 2025 season");
      const result = await updateCurrentSeason(2025);
      logger.info("Successfully updated 2025 season data", result);
    } catch (error) {
      logger.error("Failed to update 2025 season data", { error });
    }
  });
};
