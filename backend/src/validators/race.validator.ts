import { z } from "zod";
import { END_YEAR, START_YEAR } from "../constant";

// Schema to validate the 'year' route parameter for race-related endpoints
export const raceYearParamSchema = z.object({
  params: z.object({
    year: z
      .string()
      .regex(/^\d{4}$/, "Year must be a 4-digit number")
      .refine((val) => {
        const year = parseInt(val);
        return year >= START_YEAR && year <= END_YEAR;
      }, `Year must be between ${START_YEAR} and ${END_YEAR}`),
  }),
});
