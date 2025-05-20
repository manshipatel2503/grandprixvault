import express, { RequestHandler } from "express";
import { getRaceWinnersByYear } from "../controllers/race";

const router = express.Router();

router.get("/:year/winners", getRaceWinnersByYear as RequestHandler);

export default router;
