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

/**
 * Checks Redis connectivity by sending a PING command.
 * Returns health status indicating whether Redis is reachable.
 */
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

/**
 * Checks database connectivity by running a simple raw SQL query.
 * Returns health status based on whether query succeeds or fails.
 */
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
/**
 * Basic synchronous check that server is running.
 * Always returns healthy since if this function runs, server is alive.
 */
export const checkServerHealth = (): HealthStatus => {
  return {
    status: "healthy",
    message: "Server is running",
    timestamp: new Date().toISOString(),
  };
};

/**
 * Checks Ergast API availability by sending a GET request to the current season endpoint.
 * Returns healthy if status 200 received, otherwise unhealthy.
 */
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

// Determines overall health based on individual statuses.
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
