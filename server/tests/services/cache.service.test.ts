import { jest, describe, it, expect, beforeEach } from "@jest/globals";
import logger from "../../src/config/logger";
import {
  getCachedData,
  setCachedData,
  clearCache,
} from "../../src/services/cache.service";

// Mock Redis client with proper types
const mockRedis = {
  get: jest.fn<(key: string) => Promise<string | null>>(),
  setEx: jest.fn<(key: string, ttl: number, value: string) => Promise<"OK">>(),
  keys: jest.fn<(pattern: string) => Promise<string[]>>(),
  del: jest.fn<(keys: string[]) => Promise<number>>(),
};

// Mock Redis client getter
jest.mock("../../src/config/redis", () => ({
  getRedisClient: jest.fn(() => mockRedis),
}));

// Mock logger
jest.mock("../../src/config/logger", () => ({
  __esModule: true,
  default: {
    info: jest.fn(),
    error: jest.fn(),
  },
}));

describe("Cache Service", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("getCachedData", () => {
    it("should return parsed data when cache hit", async () => {
      const mockData = { test: "data" };
      mockRedis.get.mockResolvedValue(JSON.stringify(mockData));

      const result = await getCachedData("test-key");

      expect(mockRedis.get).toHaveBeenCalledWith("test-key");
      expect(result).toEqual(mockData);
    });

    it("should return null when cache miss", async () => {
      mockRedis.get.mockResolvedValue(null);

      const result = await getCachedData("test-key");

      expect(mockRedis.get).toHaveBeenCalledWith("test-key");
      expect(result).toBeNull();
    });

    it("should handle Redis errors gracefully", async () => {
      const error = new Error("Redis error");
      mockRedis.get.mockRejectedValue(error);

      const result = await getCachedData("test-key");

      expect(logger.error).toHaveBeenCalledWith("Redis read error", {
        error,
        key: "test-key",
      });
      expect(result).toBeNull();
    });
  });

  describe("setCachedData", () => {
    it("should set data in cache with default TTL", async () => {
      const data = { test: "data" };
      mockRedis.setEx.mockResolvedValue("OK");

      await setCachedData("test-key", data);

      expect(mockRedis.setEx).toHaveBeenCalledWith(
        "test-key",
        3600,
        JSON.stringify(data)
      );
    });

    it("should set data in cache with custom TTL", async () => {
      const data = { test: "data" };
      const ttl = 7200;
      mockRedis.setEx.mockResolvedValue("OK");

      await setCachedData("test-key", data, ttl);

      expect(mockRedis.setEx).toHaveBeenCalledWith(
        "test-key",
        ttl,
        JSON.stringify(data)
      );
    });

    it("should handle Redis errors gracefully", async () => {
      const error = new Error("Redis error");
      mockRedis.setEx.mockRejectedValue(error);

      await setCachedData("test-key", { test: "data" });

      expect(logger.error).toHaveBeenCalledWith("Redis write error", {
        error,
        key: "test-key",
      });
    });
  });

  describe("clearCache", () => {
    it("should clear all cache when no pattern provided", async () => {
      const mockKeys = ["key1", "key2", "key3"];
      mockRedis.keys.mockResolvedValue(mockKeys);
      mockRedis.del.mockResolvedValue(mockKeys.length);

      const result = await clearCache();

      expect(mockRedis.keys).toHaveBeenCalledWith("*");
      expect(mockRedis.del).toHaveBeenCalledWith(mockKeys);
      expect(logger.info).toHaveBeenCalledWith(
        "Cleared 3 cache keys matching pattern: *"
      );
      expect(result).toBe(mockKeys.length);
    });

    it("should clear cache matching specific pattern", async () => {
      const pattern = "test:*";
      const mockKeys = ["test:1", "test:2"];
      mockRedis.keys.mockResolvedValue(mockKeys);
      mockRedis.del.mockResolvedValue(mockKeys.length);

      const result = await clearCache(pattern);

      expect(mockRedis.keys).toHaveBeenCalledWith(pattern);
      expect(mockRedis.del).toHaveBeenCalledWith(mockKeys);
      expect(logger.info).toHaveBeenCalledWith(
        "Cleared 2 cache keys matching pattern: test:*"
      );
      expect(result).toBe(mockKeys.length);
    });

    it("should handle empty cache", async () => {
      mockRedis.keys.mockResolvedValue([]);

      const result = await clearCache();

      expect(mockRedis.keys).toHaveBeenCalledWith("*");
      expect(mockRedis.del).not.toHaveBeenCalled();
      expect(result).toBe(0);
    });

    it("should throw error when Redis operation fails", async () => {
      const error = new Error("Redis error");
      mockRedis.keys.mockRejectedValue(error);

      await expect(clearCache()).rejects.toThrow(error);

      expect(logger.error).toHaveBeenCalledWith("Redis clear cache error", {
        error,
        pattern: "*",
      });
    });
  });
});
