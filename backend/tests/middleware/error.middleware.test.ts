import { jest, describe, it, expect, beforeEach } from "@jest/globals";
import { Request, Response } from "express";
import { asyncHandler } from "../../src/middleware/error.middleware";
import { NotFoundError } from "../../src/utils/app-error-utils";

/* eslint-disable @typescript-eslint/no-unused-vars */
describe("Error Middleware", () => {
  let mockReq: Partial<Request>;
  let mockRes: Partial<Response>;
  let mockNext: jest.Mock;
  let mockJson: jest.Mock;
  let mockStatus: jest.Mock;

  beforeEach(() => {
    mockJson = jest.fn();
    mockStatus = jest.fn(() => ({ json: mockJson }));
    mockNext = jest.fn();
    mockReq = {};
    mockRes = {
      status: mockStatus,
      json: mockJson,
    } as unknown as Response;
  });

  it("should handle successful async operations", async () => {
    const handler = asyncHandler(async (_req, res, _next) => {
      res.status(200).json({ success: true });
    });

    await handler(mockReq as Request, mockRes as Response, mockNext);

    expect(mockStatus).toHaveBeenCalledWith(200);
    expect(mockJson).toHaveBeenCalledWith({ success: true });
    expect(mockNext).not.toHaveBeenCalled();
  });

  it("should handle NotFoundError", async () => {
    const handler = asyncHandler(async (_req, _res, _next) => {
      throw new NotFoundError("Resource not found");
    });

    await handler(mockReq as Request, mockRes as Response, mockNext);

    expect(mockNext).toHaveBeenCalledWith(expect.any(NotFoundError));
    expect(mockStatus).not.toHaveBeenCalled();
    expect(mockJson).not.toHaveBeenCalled();
  });

  it("should handle generic errors", async () => {
    const error = new Error("Something went wrong");
    const handler = asyncHandler(async (_req, _res, _next) => {
      throw error;
    });

    await handler(mockReq as Request, mockRes as Response, mockNext);

    expect(mockNext).toHaveBeenCalledWith(error);
    expect(mockStatus).not.toHaveBeenCalled();
    expect(mockJson).not.toHaveBeenCalled();
  });
});
/* eslint-enable @typescript-eslint/no-unused-vars */
