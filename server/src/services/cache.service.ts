import { getRedisClient } from "../config/redis";

export async function getCachedData(key: string) {
  const redis = getRedisClient();
  try {
    const cached = await redis.get(key);
    return cached ? JSON.parse(cached) : null;
  } catch (err) {
    console.error("Redis read error:", err);
    return null;
  }
}

export async function setCachedData(key: string, data: any, ttl = 3600) {
  const redis = getRedisClient();
  try {
    await redis.setEx(key, ttl, JSON.stringify(data));
  } catch (err) {
    console.error("Redis write error:", err);
  }
}
