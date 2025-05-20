import express from "express";
import { getRaceWinnersByYear } from "../controllers/race.controller";
import { RaceYearParams } from "../../types/api.types";

const router = express.Router();

/**
 * @route   GET /api/races/:year/winners
 * @desc    Get all race winners for a specific year
 * @access  Public
 */
router.get<RaceYearParams>("/:year/winners", getRaceWinnersByYear);

export default router;
