// App.ts
import express from "express";
import dotenv from "dotenv";
import swaggerUi from "swagger-ui-express";
import cors from "cors";
import { raceRoutes, seasonRoutes } from "./routes";
import {
  asyncHandler,
  errorHandler,
  notFoundHandler,
} from "./middleware/error.middleware";
import { swaggerSpec } from "./config/swagger";
import { apiLimiter, helmetConfig } from "./middleware";
import { corsOptions } from "./config/cors.config";
import { performHealthCheck } from "./services/health.service";
import { syncDatabase } from "./jobs/f1DataSync.job";

dotenv.config();

const app = express();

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


app.use("/api/races", raceRoutes);
app.use("/api/seasons", seasonRoutes);
// sync database
syncDatabase();
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
