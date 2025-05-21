// App.ts
import express from "express";
import dotenv from "dotenv";
import swaggerUi from "swagger-ui-express";
import { raceRoutes, seasonRoutes } from "./api/routes";
import {
  errorHandler,
  notFoundHandler,
} from "./api/middlewares/error.middleware";
import { saveAllSeasons } from "./services/ergast.service";
import { swaggerSpec } from "./config/swagger";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});
app.get("/temp", async (req, res) => {
  const result = await saveAllSeasons(2005, 2025);
  res.json({ data: result });
});

// Routes
app.use("/api/races", raceRoutes);
app.use("/api/seasons", seasonRoutes);

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
