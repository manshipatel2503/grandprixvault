import express from "express";
import dotenv from "dotenv";
import { fetchDriverStandings, fetchSeasons } from "./services/f1sync";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json()); // to parse JSON bodies

export default app;
