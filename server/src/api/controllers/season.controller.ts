import { Request, Response } from "express";
import { getAllSeasonChampionsService } from "../../services/season.service";
import { SeasonChampionsResponse, ErrorResponse } from "../../types/api.types";

/**
 * Controller for handling season-related requests
 */
export const getAllSeasonChampions = async (
  req: Request,
  res: Response<SeasonChampionsResponse | ErrorResponse>
): Promise<void> => {
  try {
    const champions = await getAllSeasonChampionsService();
    res.json({ champions });
  } catch (error) {
    console.error("Error fetching season champions:", error);
    res.status(500).json({
      message: "Internal Server Error",
      statusCode: 500,
    });
  }
};
