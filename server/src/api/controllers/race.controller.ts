import { NextFunction, Request, Response } from "express";
import { getRaceWinnersByYearService } from "../../services";
import {
  RaceWinnersResponse,
  ErrorResponse,
  RaceYearParams,
  SuccessResponse,
} from "../../types/api.types";
import { raceYearParamSchema } from "../validators/race.validator";
import { BadRequestError, NotFoundError } from "../../utils/errors/AppError";
import { asyncHandler } from "../middlewares/error.middleware";

/**
 * Controller for handling race-related requests
 */
export const getRaceWinnersByYear = asyncHandler(
  async (
    req: Request<RaceYearParams>,
    res: Response<SuccessResponse<RaceWinnersResponse> | ErrorResponse>,
    next: NextFunction
  ): Promise<void> => {
    try {
      const validation = raceYearParamSchema.safeParse(req.params);

      if (!validation.success) {
        throw new BadRequestError(validation.error.errors[0].message);
      }

      const year = parseInt(validation.data.year);

      if (isNaN(year)) {
        throw new BadRequestError("Invalid year parameter");
      }

      const winners = await getRaceWinnersByYearService(year);

      if (!winners || winners.length === 0) {
        throw new NotFoundError(`No race winners found for year ${year}`);
      }

      res.json({
        success: true,
        data: {
          year,
          winners,
        },
      });
    } catch (error) {
      next(error);
    }
  }
);
