/**
 * Sets up a scheduled job to update the F1 season data automatically every Saturday at 1 AM.
 * Uses the END_YEAR constant to keep the target season year dynamic (END_YEAR is current year).
 */
import cron from "node-cron";
import logger from "../config/logger";
import { updateCurrentSeason } from "../services/ergast.service";
import { END_YEAR } from "../constant";

// Run every Saturday at 1 AM
const CRON_SCHEDULE = "0 1 * * 6";

export const syncDatabase = () => {
  logger.info(
    `Registering F1 data sync job for ${END_YEAR} season (runs every Saturday at 1 AM)`
  );

  cron.schedule(CRON_SCHEDULE, async () => {
    try {
      logger.info(`Starting scheduled update for ${END_YEAR} season`);
      const result = await updateCurrentSeason(END_YEAR);
      logger.info(`Successfully updated ${END_YEAR} season data`, result);
    } catch (error) {
      logger.error(`Failed to update ${END_YEAR} season data`, { error });
    }
  });
};
