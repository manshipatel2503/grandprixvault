import { getRaceWinnersByYear } from "../../src/controllers/race.controller";
import { getRaceWinnersByYearService } from "../../src/services";
import {
  NotFoundError,
} from "../../src/utils/app-error-utils";
import { Request, Response, NextFunction } from "express";
import { RaceWinner } from "../../src/types";
import { mockRaceWinner } from "../__mocks__/api-mocks";

// Mock the service
jest.mock("../../src/services/race.service", () => ({
  getRaceWinnersByYearService: jest.fn(),
}));

describe("Race Controller", () => {
  let mockReq: Partial<Request>;
  let mockRes: Partial<Response>;
  let mockJson: jest.Mock;
  let mockStatus: jest.Mock;
  let mockNext: jest.Mock;

  beforeEach(() => {
    mockJson = jest.fn();
    mockStatus = jest.fn(() => ({ json: mockJson }));
    mockNext = jest.fn();
    mockReq = {
      params: {},
    };
    mockRes = {
      status: mockStatus,
      json: mockJson,
    } as unknown as Response;
    jest.clearAllMocks();
  });


  it("should return race winners when data is available", async () => {
    mockReq.params = { year: "2023" };
    (getRaceWinnersByYearService as jest.Mock).mockResolvedValue([mockRaceWinner]);

    await getRaceWinnersByYear(
      mockReq as Request,
      mockRes as Response,
      mockNext as NextFunction
    );

    expect(getRaceWinnersByYearService).toHaveBeenCalledWith(2023);
    expect(mockJson).toHaveBeenCalledWith({
      success: true,
      data: {
        year: 2023,
        winners: [mockRaceWinner],
      },
    });
    expect(mockNext).not.toHaveBeenCalled();
  });

  it("should throw NotFoundError when no winners are found", async () => {
    mockReq.params = { year: "2023" };
    (getRaceWinnersByYearService as jest.Mock).mockResolvedValue([]);

    await getRaceWinnersByYear(
      mockReq as Request,
      mockRes as Response,
      mockNext as NextFunction
    );

    expect(mockNext).toHaveBeenCalledWith(expect.any(NotFoundError));
    expect(mockJson).not.toHaveBeenCalled();
    expect(mockStatus).not.toHaveBeenCalled();
  });

  it("should handle service errors", async () => {
    const error = new Error("Service error");
    mockReq.params = { year: "2023" };
    (getRaceWinnersByYearService as jest.Mock).mockRejectedValue(error);

    await getRaceWinnersByYear(
      mockReq as Request,
      mockRes as Response,
      mockNext as NextFunction
    );

    expect(mockNext).toHaveBeenCalledWith(error);
    expect(mockJson).not.toHaveBeenCalled();
    expect(mockStatus).not.toHaveBeenCalled();
  });
});
