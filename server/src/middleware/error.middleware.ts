import { Request, Response, NextFunction, ErrorRequestHandler } from "express";
import {
  AppError,
  BadRequestError,
  InternalServerError,
  NotFoundError,
} from "../utils/app-error-utils";
import { ErrorResponse } from "../types/api.types";
import logger from "../config/logger";
import { ZodError } from "zod";
import { Prisma } from "@prisma/client";

/**
 * Global error handling middleware
 */
export const errorHandler: ErrorRequestHandler = (
  err: Error | AppError,
  req: Request,
  res: Response<ErrorResponse>,
  next: NextFunction
): void => {
  logger.error("Error occurred", {
    error: err,
    stack: err.stack,
    path: req.path,
    method: req.method,
  });

  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      success: false,
      message: err.message,
      statusCode: err.statusCode,
    });
    return;
  }

  if (err instanceof ZodError) {
    const zodError = new BadRequestError("Validation Error");
    res.status(zodError.statusCode).json({
      success: false,
      message: zodError.message,
      statusCode: zodError.statusCode,
      errors: err.message,
    });
    return;
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    const dbError = new BadRequestError("Database Error");
    res.status(dbError.statusCode).json({
      success: false,
      message: dbError.message,
      statusCode: dbError.statusCode,
    });
    return;
  }

  const serverError = new InternalServerError();
  res.status(serverError.statusCode).json({
    success: false,
    message: serverError.message,
    statusCode: serverError.statusCode,
  });
};

export const notFoundHandler = (req: Request, res: Response<ErrorResponse>) => {
  logger.warn("Route not found", {
    path: req.path,
    method: req.method,
  });

  const notFoundError = new AppError("Route not found", 404);
  res.status(notFoundError.statusCode).json({
    success: false,
    message: notFoundError.message,
    statusCode: notFoundError.statusCode,
  });
};

/**
 * Async handler wrapper to catch async errors
 */
export const asyncHandler = (
  fn: (req: Request, res: Response, next: NextFunction) => Promise<any>
) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
