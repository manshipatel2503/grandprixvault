import { jest, describe, it, expect, beforeEach } from "@jest/globals";
import { getAllSeasonChampions } from "../../src/controllers/season.controller";
import * as seasonService from "../../src/services";
import { NotFoundError } from "../../src/utils/app-error-utils";
import { Request, Response, NextFunction } from "express";
import { SeasonChampion } from "../../src/types/api.types";

describe("Season Controller", () => {
  let mockReq: Partial<Request>;
  let mockRes: Partial<Response>;
  let mockJson: jest.Mock;
  let mockStatus: jest.Mock;
  let mockNext: jest.Mock;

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

  it("should return season champions", async () => {
    const mockData: SeasonChampion[] = [
      {
        year: 2020,
        driverId: "driver1",
        driverName: "Lewis Hamilton",
        driverNationality: "British",
        constructorId: "team1",
        constructorName: "Mercedes",
        constructorUrl: "http://mercedes.com",
        points: 300,
        wins: 10,
      },
    ];

    jest
      .spyOn(seasonService, "getAllSeasonChampionsService")
      .mockResolvedValue(mockData);

    await getAllSeasonChampions(
      mockReq as Request,
      mockRes as Response,
      mockNext as NextFunction
    );

    expect(mockStatus).toHaveBeenCalledWith(200);
    expect(mockJson).toHaveBeenCalledWith({ success: true, data: mockData });
    expect(mockNext).not.toHaveBeenCalled();
  });

  it("should throw NotFoundError when no champions are found", async () => {
    jest
      .spyOn(seasonService, "getAllSeasonChampionsService")
      .mockResolvedValue([]);

    await getAllSeasonChampions(
      mockReq as Request,
      mockRes as Response,
      mockNext as NextFunction
    );

    expect(mockNext).toHaveBeenCalledWith(expect.any(NotFoundError));
    expect(mockJson).not.toHaveBeenCalled();
    expect(mockStatus).not.toHaveBeenCalled();
  });

  it("should throw NotFoundError when champions is null", async () => {
    jest
      .spyOn(seasonService, "getAllSeasonChampionsService")
      .mockResolvedValue([] as SeasonChampion[]);

    await getAllSeasonChampions(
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
    jest
      .spyOn(seasonService, "getAllSeasonChampionsService")
      .mockRejectedValue(error);

    await getAllSeasonChampions(
      mockReq as Request,
      mockRes as Response,
      mockNext as NextFunction
    );

    expect(mockNext).toHaveBeenCalledWith(error);
    expect(mockJson).not.toHaveBeenCalled();
    expect(mockStatus).not.toHaveBeenCalled();
  });

  it("should handle asyncHandler wrapper correctly", async () => {
    const error = new Error("Service error");
    jest
      .spyOn(seasonService, "getAllSeasonChampionsService")
      .mockRejectedValue(error);

    const wrappedHandler = getAllSeasonChampions;
    await wrappedHandler(
      mockReq as Request,
      mockRes as Response,
      mockNext as NextFunction
    );

    expect(mockNext).toHaveBeenCalledWith(error);
    expect(mockJson).not.toHaveBeenCalled();
    expect(mockStatus).not.toHaveBeenCalled();
  });
});
