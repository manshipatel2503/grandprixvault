import { createClient } from "redis";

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
            console.error("Max Redis reconnection attempts reached");
            return new Error("Max reconnection attempts reached");
          }
          return Math.min(retries * 100, 3000);
        },
      },
    });

    redisClient.on("error", (err) => {
      console.error("Redis client error:", err);
      connectionAttempts++;

      if (connectionAttempts >= MAX_RECONNECT_ATTEMPTS) {
        console.error("Redis connection failed after max attempts");
        redisClient = null;
        isConnecting = false;
      }
    });

    redisClient.on("connect", () => {
      console.log("Redis connected successfully");
      connectionAttempts = 0;
      isConnecting = false;
    });

    if (!isConnecting) {
      isConnecting = true;
      redisClient
        .connect()
        .then(() => {
          console.log("Redis connected");
          isConnecting = false;
        })
        .catch((err) => {
          console.error("Redis connect error:", err);
          isConnecting = false;
          redisClient = null;
        });
    }
  }

  return redisClient;
};
