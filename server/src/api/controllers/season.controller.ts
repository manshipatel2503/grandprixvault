import { Request, Response } from "express";
import { getAllSeasonChampionsService } from "../../services";
import {
  SeasonChampion,
  SuccessResponse,
  ErrorResponse,
} from "../../types/api.types";
import { NotFoundError } from "../../utils/errors/AppError";
import { asyncHandler } from "../middlewares/error.middleware";

/**
 * Controller for handling season-related requests
 */
export const getAllSeasonChampions = asyncHandler(
  async (
    req: Request,
    res: Response<SuccessResponse<SeasonChampion[]> | ErrorResponse>
  ) => {
    const champions = await getAllSeasonChampionsService();

    if (!champions || champions.length === 0) {
      throw new NotFoundError("No season champions found");
    }

    res.json({
      success: true,
      data: champions,
    });
  }
);
