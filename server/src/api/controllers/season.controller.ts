import { Request, Response } from "express";
import { getAllSeasonChampionsService } from "../../services";
import { SeasonChampionsResponse } from "../../types/api.types";

/**
 * Controller for handling season-related requests
 */
export const getAllSeasonChampions = async (req: Request, res: Response) => {
  try {
    const champions = await getAllSeasonChampionsService();
    res.json({ champions });
  } catch (error) {
    console.error("Error fetching champions:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
