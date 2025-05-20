import express from "express";
import { getAllSeasonChampions } from "../controllers/season";

const router = express.Router();

router.get("/champions", getAllSeasonChampions);

export default router;
