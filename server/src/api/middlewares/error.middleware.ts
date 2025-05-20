import { Request, Response, NextFunction } from "express";
import { ErrorResponse } from "../../types/api.types";

/**
 * Global error handling middleware
 */
export const errorHandler = (
  err: Error,
  req: Request,
  res: Response<ErrorResponse>,
  next: NextFunction
) => {
  console.error(err.stack);

  res.status(500).json({
    message: "Internal Server Error",
    statusCode: 500,
  });
};

/**
 * Not found middleware
 */
export const notFoundHandler = (req: Request, res: Response<ErrorResponse>) => {
  res.status(404).json({
    message: "Route not found",
    statusCode: 404,
  });
};
