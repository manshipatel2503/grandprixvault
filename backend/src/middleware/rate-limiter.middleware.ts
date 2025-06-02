import rateLimit from "express-rate-limit";
/**
 * Rate limiting middleware to prevent abuse and DoS attacks.
 * 
 * Limits each IP to 100 requests per 15 minutes.
 * Sends a friendly message when the limit is exceeded.
 * Uses standard rate limit headers and disables legacy headers.
 */

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 100;
const RATE_LIMIT_MESSAGE = "Too many requests from this IP, please try again after 15 minutes";

export const apiLimiter = rateLimit({
  windowMs: RATE_LIMIT_WINDOW_MS,
  max: RATE_LIMIT_MAX_REQUESTS,
  message: RATE_LIMIT_MESSAGE,
  standardHeaders: true,
  legacyHeaders: false,
});
