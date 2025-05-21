import express, { Request, Response } from "express";
import { getRaceWinnersByYear } from "../controllers";
import {
  RaceYearParams,
  RaceWinnersResponse,
  ErrorResponse,
} from "../../types/api.types";

const router = express.Router();

/**
 * @swagger
 * /api/races/{year}/winners:
 *   get:
 *     summary: Get all race winners for a specific year
 *     tags: [Races]
 *     parameters:
 *       - in: path
 *         name: year
 *         required: true
 *         schema:
 *           type: string
 *         description: The year to get race winners for
 *     responses:
 *       200:
 *         description: List of race winners
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 year:
 *                   type: number
 *                 winners:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       driverId:
 *                         type: string
 *                       driverName:
 *                         type: string
 *                       constructorId:
 *                         type: string
 *                       constructorName:
 *                         type: string
 *                       raceName:
 *                         type: string
 *                       raceDate:
 *                         type: string
 *                       position:
 *                         type: number
 *                       points:
 *                         type: number
 *                       circuit:
 *                         type: object
 *                         properties:
 *                           id:
 *                             type: string
 *                           name:
 *                             type: string
 *                           country:
 *                             type: string
 *                           city:
 *                             type: string
 *                           latitude:
 *                             type: number
 *                           longitude:
 *                             type: number
 *       400:
 *         description: Invalid year parameter
 *       500:
 *         description: Internal server error
 */
router.get<RaceYearParams, RaceWinnersResponse | ErrorResponse>(
  "/:year/winners",
  getRaceWinnersByYear
);

export default router;
