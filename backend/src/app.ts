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
import { syncDatabase } from "./jobs/f1-data-sync.job";

dotenv.config();

const app = express();

// Enable CORS with configured options
app.use(cors(corsOptions));

// Apply security-related HTTP headers using Helmet
helmetConfig.forEach((middleware) => app.use(middleware));

app.use(express.json());

// Apply rate limiting to all /api routes
app.use("/api/", apiLimiter);

// Serve Swagger API documentation
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Health check endpoint
app.get(
  "/health",
  asyncHandler(async (req, res) => {
    const healthStatus = await performHealthCheck();
    res
      .status(healthStatus.overall === "healthy" ? 200 : 503)
      .json(healthStatus);
  })
);


// Register route handlers
app.use("/api/races", raceRoutes);
app.use("/api/seasons", seasonRoutes);

// DB sync job (runs in background) to fetch updated data and save to db
syncDatabase();

// Handle 404 - Not Found
app.use(notFoundHandler);

// Global error handler
app.use(errorHandler);

export default app;
