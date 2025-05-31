import { getRedisClient } from "../config/redis";
import logger from "../config/logger";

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

export async function setCachedData(key: string, data: any, ttl = 3600) {
  const redis = getRedisClient();
  try {
    await redis.setEx(key, ttl, JSON.stringify(data));
  } catch (err) {
    logger.error("Redis write error", { error: err, key });
  }
}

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
