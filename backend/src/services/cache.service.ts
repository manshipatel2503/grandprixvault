import { getRedisClient } from "../config/redis";
import logger from "../config/logger";
import { CACHE_TTL_DEFAULT } from "../constant";

/**
 * Retrieves cached data by key from Redis.
 * Parses JSON string back to object. Returns null if not found or error occurs.
 */
export async function getCachedData(key: string) {
  const redis = getRedisClient();
  try {
    const cached = await redis.get(key);
    return cached ? JSON.parse(cached) : null;
  } catch (err) {
    logger.error("Redis read error", { error: err, key });
    return null;
  }
}

/**
 * Stores data in Redis cache with a TTL (in seconds).
 * Data is stringified to JSON before storing.
 */
export async function setCachedData(
  key: string,
  data: unknown,
  ttl = CACHE_TTL_DEFAULT
) {
  const redis = getRedisClient();
  try {
    await redis.setEx(key, ttl, JSON.stringify(data));
  } catch (err) {
    logger.error("Redis write error", { error: err, key });
  }
}

/**
 * Clears cached keys matching a pattern (default '*').
 * Returns the number of keys deleted.
 * Throws on error.
 */
export async function clearCache(pattern: string = "*") {
  const redis = getRedisClient();
  try {
    const keys = await redis.keys(pattern);
    if (keys.length > 0) {
      await redis.del(keys);
      logger.info(
        `Cleared ${keys.length} cache keys matching pattern: ${pattern}`
      );
    }
    return keys.length;
  } catch (err) {
    logger.error("Redis clear cache error", { error: err, pattern });
    throw err;
  }
}
