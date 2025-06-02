import { Request, Response, NextFunction } from "express";
import { AnyZodObject, ZodError } from "zod";
import { BadRequestError } from "../utils/app-error-utils";

/**
 * Middleware factory for validating request data against a Zod schema.
 * Validates `body`, `query`, and `params` of the request.
 * On validation failure, responds with 400 Bad Request and error details.
 *
 * @param schema - Zod schema object to validate against
 * @returns Express middleware function
 */
export const validate = (schema: AnyZodObject) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
     // Validate request data using the provided schema
      await schema.parseAsync({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      next();
    } catch (error) {
      // Handle Zod validation errors with a 400 response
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
      // Pass unexpected errors to global error handler
      next(error);
    }
  };
};
