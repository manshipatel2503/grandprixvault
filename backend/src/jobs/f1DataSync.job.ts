import cron from 'node-cron';
import logger from '../config/logger';
import { saveAllSeasons } from '../services';
import { END_YEAR, START_YEAR, DATA_SYNC_TIME } from '../constant';

export const syncDatabase = () => {
    logger.info("register job *******************");

    // cron.schedule(DATA_SYNC_TIME, () => {
    //     saveAllSeasons(START_YEAR, END_YEAR)
    // });
};
  
  