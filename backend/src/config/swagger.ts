/**
 * Swagger configuration for API documentation
 *
 * - Defines basic info about the API (title, version, description)
 * - Lists server URLs where the API is hosted (e.g., localhost for development)
 * - Organizes endpoints with tags like "Races" and "Seasons"
 * - Specifies where to find API route files to generate docs automatically
 * - Exports the Swagger specification object used to serve API docs
 */

import swaggerJsdoc from "swagger-jsdoc";
import dotenv from "dotenv";

dotenv.config();

const API_URL = "https://grandprix-backend.fly.dev";

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Grand Prix Vault API",
      version: "1.0.0",
      description: "API for Formula 1 race data and statistics",
      contact: {
        name: "API Support",
      },
    },
    servers: [
      {
        url: API_URL,
        description:
          process.env.NODE_ENV === "production"
            ? "Production server"
            : "Development server",
      },
    ],
    tags: [
      {
        name: "Races",
        description: "Race related endpoints",
      },
      {
        name: "Seasons",
        description: "Season related endpoints",
      },
    ],
    components: {},
  },
  apis: ["./src/routes/*.ts"],
};

export const swaggerSpec = swaggerJsdoc(options);
