import express from "express";
import { getAllSeasonChampions } from "../controllers";

const router = express.Router();

/**
 * @swagger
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
 *                 champions:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       year:
 *                         type: number
 *                       driverId:
 *                         type: string
 *                       driverName:
 *                         type: string
 *                       driverUrl:
 *                         type: string
 *                       driverNationality:
 *                         type: string
 *                       constructorId:
 *                         type: string
 *                       constructorName:
 *                         type: string
 *                       constructorUrl:
 *                         type: string
 *                       points:
 *                         type: number
 *                       wins:
 *                         type: number
 *       500:
 *         description: Internal server error
 */
router.get("/champions", getAllSeasonChampions);

export default router;
