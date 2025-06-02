/**
 * Winston logger setup for the app:
 * 
 * - Logs go to the console and files
 * - Console logs are colorized for better readability
 * - Errors are saved in 'logs/error.log'
 * - All logs are saved in 'logs/combined.log'
 * - Each log file is max 5MB, up to 5 files kept
 * - Logs are in JSON format with timestamps and error stack traces
 * - Log level can be set via LOG_LEVEL environment variable (default: "info")
 */

import winston from "winston";

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || "info",
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  defaultMeta: { service: "grand-prix-vault" },
  transports: [
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
      ),
    }),
    new winston.transports.File({
      filename: "logs/error.log",
      level: "error",
      maxsize: 5242880, // 5MB
      maxFiles: 5,
    }),
    new winston.transports.File({
      filename: "logs/combined.log",
      maxsize: 5242880, // 5MB
      maxFiles: 5,
    }),
  ],
});

export default logger;
