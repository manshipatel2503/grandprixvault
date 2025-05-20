import { Request, Response } from "express";
import { getRaceWinnersByYearService } from "../../services/race.service";
import {
  RaceWinnersResponse,
  ErrorResponse,
  RaceYearParams,
} from "../../types/api.types";

/**
 * Controller for handling race-related requests
 */
export const getRaceWinnersByYear = async (
  req: Request<RaceYearParams>,
  res: Response<RaceWinnersResponse | ErrorResponse>
): Promise<void> => {
  const year = parseInt(req.params.year);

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
