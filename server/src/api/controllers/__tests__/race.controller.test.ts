import { getRaceWinnersByYear } from "../race.controller";
import { getRaceWinnersByYearService } from "../../../services";
import { BadRequestError, NotFoundError } from "../../../utils/errors/AppError";
import { Request, Response, NextFunction } from "express";
import { RaceWinner } from "../../../types";

// Mock the service
jest.mock("../../../services", () => ({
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

  it("should throw BadRequestError when year is invalid", async () => {
    mockReq.params = { year: "invalid" };

    await getRaceWinnersByYear(
      mockReq as Request,
      mockRes as Response,
      mockNext as NextFunction
    );

    expect(mockNext).toHaveBeenCalledWith(expect.any(BadRequestError));
    expect(getRaceWinnersByYearService).not.toHaveBeenCalled();
    expect(mockJson).not.toHaveBeenCalled();
    expect(mockStatus).not.toHaveBeenCalled();
  });

  it("should throw BadRequestError when year is not a 4-digit number", async () => {
    mockReq.params = { year: "123" };

    await getRaceWinnersByYear(
      mockReq as Request,
      mockRes as Response,
      mockNext as NextFunction
    );

    expect(mockNext).toHaveBeenCalledWith(expect.any(BadRequestError));
    expect(getRaceWinnersByYearService).not.toHaveBeenCalled();
    expect(mockJson).not.toHaveBeenCalled();
    expect(mockStatus).not.toHaveBeenCalled();
  });

  it("should throw BadRequestError when year is out of range", async () => {
    mockReq.params = { year: "2000" };

    await getRaceWinnersByYear(
      mockReq as Request,
      mockRes as Response,
      mockNext as NextFunction
    );

    expect(mockNext).toHaveBeenCalledWith(expect.any(BadRequestError));
    expect(getRaceWinnersByYearService).not.toHaveBeenCalled();
    expect(mockJson).not.toHaveBeenCalled();
    expect(mockStatus).not.toHaveBeenCalled();
  });

  it("should return race winners when data is available", async () => {
    const mockWinners: RaceWinner[] = [
      {
        driverId: "driver1",
        driverName: "Lewis Hamilton",
        constructorId: "team1",
        constructorName: "Mercedes",
        constructorUrl: "http://mercedes.com",
        raceName: "British Grand Prix",
        raceDate: "2023-07-09T14:00:00.000Z",
        position: 1,
        points: 25,
        circuit: {
          id: "circuit1",
          name: "Silverstone Circuit",
          country: "UK",
          city: "Silverstone",
          latitude: 52.0786,
          longitude: -1.0169,
          url: "http://silverstone.com",
        },
      },
    ];

    mockReq.params = { year: "2023" };
    (getRaceWinnersByYearService as jest.Mock).mockResolvedValue(mockWinners);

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
        winners: mockWinners,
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
