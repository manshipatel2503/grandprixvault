import { Request, Response } from "express";
import { getRaceWinnersByYearService } from "../services/race.service";

export const getRaceWinnersByYear = async (req: Request, res: Response) => {
  const year = parseInt(req.params.year);

  if (isNaN(year)) {
    return res.status(400).json({ message: "Invalid year parameter" });
  }

  try {
    const winners = await getRaceWinnersByYearService(year);
    res.json(winners);
  } catch (error) {
    console.error("Error fetching race winners:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
