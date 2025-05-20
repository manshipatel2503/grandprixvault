// App.ts
import express from "express";
import dotenv from "dotenv";
import raceRoutes from "./api/routes/race.routes";
import seasonRoutes from "./api/routes/season.routes";
import {
  errorHandler,
  notFoundHandler,
} from "./api/middlewares/error.middleware";

dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/api/races", raceRoutes);
app.use("/api/seasons", seasonRoutes);

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
