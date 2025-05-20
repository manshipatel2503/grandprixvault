// App.ts
import express from "express";
import dotenv from "dotenv";
import seasonRoutes from "./routes/season";
import raceRoutes from "./routes/race";

dotenv.config();
const app = express();

app.use(express.json());
app.use("/api/seasons", seasonRoutes);
app.use("/api/races", raceRoutes);

export default app;
