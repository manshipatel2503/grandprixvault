import { Request, Response, NextFunction } from "express";
import { getRaceWinnersByYearService } from "../services";
import {
  
  RaceWinnersResponse,
  ErrorResponse,
  SuccessResponse,
} from "../types/api.types";
import {  NotFoundError } from "../utils/app-error-utils";
import { asyncHandler } from "../middleware/error.middleware";

/**
 * Controller for handling race-related requests
 */
export const getRaceWinnersByYear = asyncHandler(
  async (
    req: Request,
    res: Response<SuccessResponse<RaceWinnersResponse> | ErrorResponse>,
    next: NextFunction
  ) => {
    try {
      const { year } = req.params;
      const yearNum = parseInt(year, 10);
      const winners = await getRaceWinnersByYearService(yearNum);
      if (!winners || winners.length === 0) {
        return next(new NotFoundError("No race winners found for this year"));
      }
      res.status(200).json({
        success: true,
        data: {
          year: yearNum,
          winners,
        },
      });
    } catch (error) {
      next(error);
    }
  }
);
