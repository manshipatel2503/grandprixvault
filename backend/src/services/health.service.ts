import { getRedisClient } from "../config/redis";
import prisma from "../connections/prisma";
import logger from "../config/logger";
import axios from "axios";

interface HealthStatus {
  status: "healthy" | "unhealthy";
  message: string;
  timestamp: string;
}

interface HealthCheckResponse {
  server: HealthStatus;
  redis: HealthStatus;
  database: HealthStatus;
  ergastApi: HealthStatus;
  overall: "healthy" | "unhealthy";
}

export const checkRedisHealth = async (): Promise<HealthStatus> => {
  const redis = getRedisClient();
  try {
    await redis.ping();
    return {
      status: "healthy",
      message: "Redis connection is healthy",
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    logger.error("Redis health check failed", { error });
    return {
      status: "unhealthy",
      message: "Redis connection failed",
      timestamp: new Date().toISOString(),
    };
  }
};

export const checkDatabaseHealth = async (): Promise<HealthStatus> => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return {
      status: "healthy",
      message: "Database connection is healthy",
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    logger.error("Database health check failed", { error });
    return {
      status: "unhealthy",
      message: "Database connection failed",
      timestamp: new Date().toISOString(),
    };
  }
};

export const checkServerHealth = (): HealthStatus => {
  return {
    status: "healthy",
    message: "Server is running",
    timestamp: new Date().toISOString(),
  };
};

export const checkErgastApiHealth = async (): Promise<HealthStatus> => {
  try {
    const response = await axios.get("http://ergast.com/api/f1/current.json");

    if (response.status === 200) {
      return {
        status: "healthy",
        message: "Ergast API is accessible",
        timestamp: new Date().toISOString(),
      };
    }

    throw new Error(`Unexpected status code: ${response.status}`);
  } catch (error) {
    logger.error("Ergast API health check failed", { error });
    return {
      status: "unhealthy",
      message: "Ergast API is not accessible",
      timestamp: new Date().toISOString(),
    };
  }
};

export const performHealthCheck = async (): Promise<HealthCheckResponse> => {
  const [redisHealth, databaseHealth, ergastApiHealth] = await Promise.all([
    checkRedisHealth(),
    checkDatabaseHealth(),
    checkErgastApiHealth(),
  ]);

  const serverHealth = checkServerHealth();

  const overall =
    redisHealth.status === "healthy" &&
    databaseHealth.status === "healthy" &&
    serverHealth.status === "healthy" &&
    ergastApiHealth.status === "healthy"
      ? "healthy"
      : "unhealthy";

  return {
    server: serverHealth,
    redis: redisHealth,
    database: databaseHealth,
    ergastApi: ergastApiHealth,
    overall,
  };
};
