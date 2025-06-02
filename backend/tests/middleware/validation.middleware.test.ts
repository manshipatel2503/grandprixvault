import { jest, describe, it, expect, beforeEach } from "@jest/globals";
import { Request, Response, NextFunction } from "express";
import { validate } from "../../src/middleware/validation.middleware";
import { z } from "zod";
import { ZodError } from "zod";

describe("Validation Middleware", () => {
  let mockReq: Partial<Request>;
  let mockRes: Partial<Response>;
  let mockNext: jest.Mock;
  let mockJson: jest.Mock;
  let mockStatus: jest.Mock;

  beforeEach(() => {
    mockJson = jest.fn();
    mockStatus = jest.fn(() => ({ json: mockJson }));
    mockNext = jest.fn();
    mockReq = {
      body: {},
      query: {},
      params: {},
    };
    mockRes = {
      status: mockStatus,
      json: mockJson,
    } as unknown as Response;
  });

  it("should pass validation for valid data", async () => {
    const schema = z.object({
      params: z.object({
        year: z.string().regex(/^\d{4}$/),
      }),
    });

    mockReq.params = { year: "2023" };
    const middleware = validate(schema);

    await middleware(mockReq as Request, mockRes as Response, mockNext);

    expect(mockNext).toHaveBeenCalled();
    expect(mockStatus).not.toHaveBeenCalled();
    expect(mockJson).not.toHaveBeenCalled();
  });

  it("should fail validation for invalid data", async () => {
    const schema = z.object({
      params: z.object({
        year: z.string().regex(/^\d{4}$/),
      }),
    });

    mockReq.params = { year: "invalid" };
    const middleware = validate(schema);

    await middleware(mockReq as Request, mockRes as Response, mockNext);

    expect(mockNext).not.toHaveBeenCalled();
    expect(mockStatus).toHaveBeenCalledWith(400);
    expect(mockJson).toHaveBeenCalledWith({
      success: false,
      message: "Validation Error",
      statusCode: 400,
      errors: expect.any(Array),
    });
  });

  it("should handle non-Zod errors", async () => {
    const schema = z.object({
      params: z.object({
        year: z.string().regex(/^\d{4}$/),
      }),
    });

    mockReq.params = { year: "2023" };
    const middleware = validate(schema);
    const error = new Error("Unexpected error");

    jest.spyOn(schema, "parseAsync").mockRejectedValue(error);

    await middleware(mockReq as Request, mockRes as Response, mockNext);

    expect(mockNext).toHaveBeenCalledWith(error);
    expect(mockStatus).not.toHaveBeenCalled();
    expect(mockJson).not.toHaveBeenCalled();
  });
});
