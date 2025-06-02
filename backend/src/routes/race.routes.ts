import express from "express";
import { getRaceWinnersByYear } from "../controllers";
import {
  RaceYearParams,
  RaceWinnersResponse,
  ErrorResponse,
} from "../types/api.types";
import { raceYearParamSchema } from "../validators/race.validator";
import { validate } from "../middleware/validation.middleware";

const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     RaceResult:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           example: "2023-1-1"
 *         raceId:
 *           type: string
 *           example: "2023-1"
 *         driverId:
 *           type: string
 *           example: "max_verstappen"
 *         teamId:
 *           type: string
 *           example: "red_bull"
 *         position:
 *           type: number
 *           example: 1
 *         points:
 *           type: number
 *           example: 25
 *         grid:
 *           type: number
 *           example: 1
 *         status:
 *           type: string
 *           example: "Finished"
 *         fastestLap:
 *           type: boolean
 *           example: true
 *         fastestLapTime:
 *           type: string
 *           example: "1:30.275"
 *         fastestLapRank:
 *           type: number
 *           example: 1
 *         driver:
 *           type: object
 *           properties:
 *             id:
 *               type: string
 *             givenName:
 *               type: string
 *             familyName:
 *               type: string
 *             code:
 *               type: string
 *             nationality:
 *               type: string
 *         team:
 *           type: object
 *           properties:
 *             id:
 *               type: string
 *             name:
 *               type: string
 *             nationality:
 *               type: string
 *         race:
 *           type: object
 *           properties:
 *             id:
 *               type: string
 *             name:
 *               type: string
 *             date:
 *               type: string
 *             round:
 *               type: number
 *             circuit:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                 name:
 *                   type: string
 *                 country:
 *                   type: string
 *                 city:
 *                   type: string
 *                 latitude:
 *                   type: number
 *                 longitude:
 *                   type: number
 *     SuccessResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         data:
 *           type: object
 *           properties:
 *             year:
 *               type: number
 *             winners:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   driverId:
 *                     type: string
 *                   driverName:
 *                     type: string
 *                   constructorId:
 *                     type: string
 *                   constructorName:
 *                     type: string
 *                   raceName:
 *                     type: string
 *                   raceDate:
 *                     type: string
 *                   position:
 *                     type: number
 *                   points:
 *                     type: number
 *                   circuit:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                       name:
 *                         type: string
 *                       country:
 *                         type: string
 *                       city:
 *                         type: string
 *                       latitude:
 *                         type: number
 *                       longitude:
 *                         type: number
 *     ErrorResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: false
 *         message:
 *           type: string
 *         statusCode:
 *           type: number
 *         errors:
 *           type: array
 *           items:
 *             type: string
 *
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
 *               $ref: '#/components/schemas/SuccessResponse'
 *       400:
 *         description: Invalid year parameter
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: No race winners found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get<RaceYearParams, RaceWinnersResponse | ErrorResponse>(
  "/:year/winners",
  validate(raceYearParamSchema),
  getRaceWinnersByYear
);

export default router;
