import { Request, Response, NextFunction } from "express";
import { AnyZodObject, ZodError } from "zod";
import { BadRequestError } from "../utils/app-error-utils";

export const validate = (schema: AnyZodObject) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      await schema.parseAsync({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const zodError = new BadRequestError("Validation Error");
        res.status(zodError.statusCode).json({
          success: false,
          message: zodError.message,
          statusCode: zodError.statusCode,
          errors: error.errors,
        });
        return;
      }
      next(error);
    }
  };
};
