// App.ts
import express from "express";
import dotenv from "dotenv";
import raceRoutes from "./api/routes/race.routes";
import seasonRoutes from "./api/routes/season.routes";
import {
  errorHandler,
  notFoundHandler,
} from "./api/middlewares/error.middleware";
import { saveAllSeasons } from "./services/ergast.service";

dotenv.config();

const app = express();

// Middleware
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});
// app.get("/temp", async (req, res) => {
//   const result = await saveAllSeasons(2005, 2025);
//   res.json({ data: result });
// });

// Routes
app.use("/api/races", raceRoutes);
app.use("/api/seasons", seasonRoutes);

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
