import { createClient } from "redis";
import { NotFoundError } from "../utils/errors/AppError";

let redisClient: ReturnType<typeof createClient> | null = null;

export const getRedisClient = () => {
  if (!redisClient) {
    redisClient = createClient({
      url: process.env.REDIS_URL || "redis://localhost:6379",
    });

    redisClient.on("error", (err) => {
      throw new NotFoundError(`Redis client error: ${err}`);
    });

    redisClient
      .connect()
      .then(() => console.log(" Redis connected"))
      .catch((err) => {
        throw new NotFoundError(`Redis connect error: ${err}`);
      });
  }

  return redisClient;
};
