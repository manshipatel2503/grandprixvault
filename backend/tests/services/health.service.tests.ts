import {
  checkRedisHealth,
  checkDatabaseHealth,
  checkServerHealth,
  performHealthCheck,
} from "../../src/services/health.service";

import { getRedisClient } from "../../src/config/redis";
import prisma from "../../src/connections/prisma";
import logger from "../../src/config/logger";

jest.mock("../../config/redis");
jest.mock("../../libs/prisma");
jest.mock("../../config/logger");

describe("Health Check Module", () => {
  const mockPing = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (getRedisClient as jest.Mock).mockReturnValue({
      ping: mockPing,
    });
  });

  describe("checkRedisHealth", () => {
    it("returns healthy status when ping succeeds", async () => {
      mockPing.mockResolvedValue("PONG");

      const result = await checkRedisHealth();

      expect(result.status).toBe("healthy");
      expect(result.message).toBe("Redis connection is healthy");
      expect(mockPing).toHaveBeenCalled();
    });

    it("returns unhealthy status when ping fails", async () => {
      const error = new Error("Redis down");
      mockPing.mockRejectedValue(error);

      const result = await checkRedisHealth();

      expect(result.status).toBe("unhealthy");
      expect(result.message).toBe("Redis connection failed");
      expect(logger.error).toHaveBeenCalledWith("Redis health check failed", {
        error,
      });
    });
  });

  describe("checkDatabaseHealth", () => {
    it("returns healthy status when query succeeds", async () => {
      (prisma.$queryRaw as jest.Mock).mockResolvedValue(1);

      const result = await checkDatabaseHealth();

      expect(result.status).toBe("healthy");
      expect(result.message).toBe("Database connection is healthy");
      expect(prisma.$queryRaw).toHaveBeenCalledWith(`SELECT 1`);
    });

    it("returns unhealthy status when query fails", async () => {
      const error = new Error("DB down");
      (prisma.$queryRaw as jest.Mock).mockRejectedValue(error);

      const result = await checkDatabaseHealth();

      expect(result.status).toBe("unhealthy");
      expect(result.message).toBe("Database connection failed");
      expect(logger.error).toHaveBeenCalledWith(
        "Database health check failed",
        {
          error,
        }
      );
    });
  });

  describe("checkServerHealth", () => {
    it("always returns healthy server status", () => {
      const result = checkServerHealth();

      expect(result.status).toBe("healthy");
      expect(result.message).toBe("Server is running");
      expect(typeof result.timestamp).toBe("string");
    });
  });

  describe("performHealthCheck", () => {
    it("returns overall healthy when all services are healthy", async () => {
      mockPing.mockResolvedValue("PONG");
      (prisma.$queryRaw as jest.Mock).mockResolvedValue(1);

      const result = await performHealthCheck();

      expect(result.overall).toBe("healthy");
      expect(result.server.status).toBe("healthy");
      expect(result.redis.status).toBe("healthy");
      expect(result.database.status).toBe("healthy");
    });

    it("returns overall unhealthy when Redis is unhealthy", async () => {
      mockPing.mockRejectedValue(new Error("Redis down"));
      (prisma.$queryRaw as jest.Mock).mockResolvedValue(1);

      const result = await performHealthCheck();

      expect(result.overall).toBe("unhealthy");
      expect(result.redis.status).toBe("unhealthy");
      expect(result.database.status).toBe("healthy");
    });

    it("returns overall unhealthy when Database is unhealthy", async () => {
      mockPing.mockResolvedValue("PONG");
      (prisma.$queryRaw as jest.Mock).mockRejectedValue(new Error("DB down"));

      const result = await performHealthCheck();

      expect(result.overall).toBe("unhealthy");
      expect(result.redis.status).toBe("healthy");
      expect(result.database.status).toBe("unhealthy");
    });

    it("returns overall unhealthy when both Redis and Database are unhealthy", async () => {
      mockPing.mockRejectedValue(new Error("Redis down"));
      (prisma.$queryRaw as jest.Mock).mockRejectedValue(new Error("DB down"));

      const result = await performHealthCheck();

      expect(result.overall).toBe("unhealthy");
      expect(result.redis.status).toBe("unhealthy");
      expect(result.database.status).toBe("unhealthy");
    });
  });
});
