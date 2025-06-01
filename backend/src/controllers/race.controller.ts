import { Request, Response, NextFunction } from "express";
import { getRaceWinnersByYearService } from "../services";
import {
  
  RaceWinnersResponse,
  ErrorResponse,
  SuccessResponse,
} from "../types/api.types";
import { BadRequestError, NotFoundError } from "../utils/app-error-utils";
import { asyncHandler } from "../middleware/error.middleware";
import { END_YEAR, START_YEAR } from "../constant";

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
      if (isNaN(yearNum) || year.length !== 4) {
        return next(new BadRequestError("Invalid year format"));
      }
      if (yearNum < START_YEAR || yearNum > END_YEAR) {
        return next(new BadRequestError("Year out of range"));
      }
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
