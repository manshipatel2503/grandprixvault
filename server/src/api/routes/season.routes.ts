import express from "express";
import { getAllSeasonChampions } from "../controllers";

const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     SeasonChampion:
 *       type: object
 *       properties:
 *         year:
 *           type: number
 *         driverId:
 *           type: string
 *         driverName:
 *           type: string
 *         driverUrl:
 *           type: string
 *         driverNationality:
 *           type: string
 *         constructorId:
 *           type: string
 *         constructorName:
 *           type: string
 *         constructorUrl:
 *           type: string
 *         points:
 *           type: number
 *         wins:
 *           type: number
 *
 * /api/seasons/champions:
 *   get:
 *     summary: Get all season champions
 *     tags: [Seasons]
 *     responses:
 *       200:
 *         description: List of season champions
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/SeasonChampion'
 *       404:
 *         description: No season champions found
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
router.get("/champions", getAllSeasonChampions);

export default router;
