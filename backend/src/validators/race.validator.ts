import { z } from "zod";

export const raceYearParamSchema = z.object({
  params: z.object({
    year: z
      .string()
      .regex(/^\d{4}$/, "Year must be a 4-digit number")
      .refine((val) => {
        const year = parseInt(val);
        return year >= 2005 && year <= new Date().getFullYear();
      }, "Year must be between 2005 and current year"),
  }),
});
