import express from "express";
import { getAllSeasonChampions } from "../controllers/season.controller";

const router = express.Router();

/**
 * @route   GET /api/seasons/champions
 * @desc    Get all season champions
 * @access  Public
 */
router.get("/champions", getAllSeasonChampions);

export default router;
