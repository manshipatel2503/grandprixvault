import { Request, Response } from "express";
import { getRaceWinnersByYearService } from "../../services";
import {
  RaceWinnersResponse,
  ErrorResponse,
  RaceYearParams,
} from "../../types/api.types";
import { raceYearParamSchema } from "../validators/race.validator";

/**
 * Controller for handling race-related requests
 */
export const getRaceWinnersByYear = async (
  req: Request<RaceYearParams>,
  res: Response<RaceWinnersResponse | ErrorResponse>
): Promise<void> => {
  const validation = raceYearParamSchema.safeParse(req.params);

  if (!validation.success) {
    res.status(400).json({
      message: validation.error.errors[0].message,
      statusCode: 400,
    });
    return;
  }

  const year = parseInt(validation.data.year);

  if (isNaN(year)) {
    res.status(400).json({
      message: "Invalid year parameter",
      statusCode: 400,
    });
    return;
  }

  try {
    const winners = await getRaceWinnersByYearService(year);
    res.json({
      year,
      winners,
    });
  } catch (error) {
    console.error("Error fetching race winners:", error);
    res.status(500).json({
      message: "Internal Server Error",
      statusCode: 500,
    });
  }
};
