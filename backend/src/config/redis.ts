import { createClient } from "redis";
import logger from "./logger";

let redisClient: ReturnType<typeof createClient> | null = null;
let isConnecting = false;
let connectionAttempts = 0;
const MAX_RECONNECT_ATTEMPTS = 3;

export const getRedisClient = () => {
  if (!redisClient) {
    redisClient = createClient({
      url: process.env.REDIS_URL || "redis://localhost:6379",
      socket: {
        reconnectStrategy: (retries) => {
          if (retries > MAX_RECONNECT_ATTEMPTS) {
            logger.error("Max Redis reconnection attempts reached");
            return new Error("Max reconnection attempts reached");
          }
          return Math.min(retries * 100, 3000);
        },
      },
    });

    redisClient.on("error", (err) => {
      logger.error("Redis client error", { error: err });
      connectionAttempts++;

      if (connectionAttempts >= MAX_RECONNECT_ATTEMPTS) {
        logger.error("Redis connection failed after max attempts", {
          attempts: connectionAttempts,
        });
        redisClient = null;
        isConnecting = false;
      }
    });

    redisClient.on("connect", () => {
      logger.info("Redis connected successfully");
      connectionAttempts = 0;
      isConnecting = false;
    });

    if (!isConnecting) {
      isConnecting = true;
      redisClient
        .connect()
        .then(() => {
          logger.info("Redis connected");
          isConnecting = false;
        })
        .catch((err) => {
          logger.error("Redis connect error", { error: err });
          isConnecting = false;
          redisClient = null;
        });
    }
  }

  return redisClient;
};
