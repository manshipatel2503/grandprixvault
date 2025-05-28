import { NextFunction, Request, Response } from "express";
import { getAllSeasonChampionsService } from "../../services";
import {
  SeasonChampion,
  SuccessResponse,
  ErrorResponse,
} from "../../types/api.types";
import { NotFoundError } from "../../utils/errors/AppError";
import { asyncHandler } from "../middlewares/error.middleware";

export const getAllSeasonChampions = asyncHandler(
  async (
    req: Request,
    res: Response<SuccessResponse<SeasonChampion[]> | ErrorResponse>,
    next: NextFunction
  ) => {
    try {
      const champions = await getAllSeasonChampionsService();

      if (!champions || champions.length === 0) {
        return next(new NotFoundError("No season champions found"));
      }

      res.status(200).json({ success: true, data: champions });
    } catch (error) {
      next(error);
    }
  }
);
