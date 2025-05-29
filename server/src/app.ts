// App.ts
import express from "express";
import dotenv from "dotenv";
import swaggerUi from "swagger-ui-express";
import cors from "cors";
import { raceRoutes, seasonRoutes } from "./api/routes";
import {
  asyncHandler,
  errorHandler,
  notFoundHandler,
} from "./api/middlewares/error.middleware";
import { saveAllSeasons } from "./services/ergast.service";
import { swaggerSpec } from "./config/swagger";
import { apiLimiter, helmetConfig } from "./security";
import { performHealthCheck } from "./services/health.service";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

const corsOptions = {
  origin: [
    "http://localhost:4300",
    "http://127.0.0.1:4300",
    "http://localhost:8080",
    "http://127.0.0.1:8080",
  ],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
  optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));

helmetConfig.forEach((middleware) => app.use(middleware));

app.use(express.json());

app.use("/api/", apiLimiter);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get(
  "/health",
  asyncHandler(async (req, res) => {
    const healthStatus = await performHealthCheck();
    res
      .status(healthStatus.overall === "healthy" ? 200 : 503)
      .json(healthStatus);
  })
);

app.get("/temp", async (req, res) => {
  const result = await saveAllSeasons(2005, 2025);
  res.json({ data: result });
});

app.use("/api/races", raceRoutes);
app.use("/api/seasons", seasonRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
