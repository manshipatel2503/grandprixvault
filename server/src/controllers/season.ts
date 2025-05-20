import { Request, Response } from "express";
import { getAllSeasonChampionsService } from "../services/season.service";

export const getAllSeasonChampions = async (req: Request, res: Response) => {
  try {
    const data = await getAllSeasonChampionsService();
    res.json(data);
  } catch (error) {
    console.error("Error fetching champions:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
