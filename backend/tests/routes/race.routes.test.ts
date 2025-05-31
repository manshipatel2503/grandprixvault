import request from "supertest";
import express from "express";
import raceRoutes from "../../src/routes/race.routes";
import { getRaceWinnersByYear } from "../../src/controllers";
import {
  mockRaceWinnersResponse,
  mockNotFoundError,
  mockServerError,
} from "../__mocks__/api-mocks";

// Mock the controller
jest.mock("../../src/controllers", () => ({
  getRaceWinnersByYear: jest.fn(),
}));

describe("Race Routes", () => {
  let app: express.Application;

  beforeEach(() => {
    app = express();
    app.use("/api/races", raceRoutes);
    jest.clearAllMocks();
  });

  describe("GET /api/races/:year/winners", () => {
    it("should return race winners for a valid year", async () => {
      (getRaceWinnersByYear as jest.Mock).mockImplementation((req, res) => {
        res.json(mockRaceWinnersResponse);
      });

      const response = await request(app).get("/api/races/2020/winners");

      expect(response.status).toBe(200);
      expect(response.body).toEqual(mockRaceWinnersResponse);
      expect(getRaceWinnersByYear).toHaveBeenCalled();
    });

    it("should handle no race winners found", async () => {
      (getRaceWinnersByYear as jest.Mock).mockImplementation((req, res) => {
        res.status(404).json(mockNotFoundError);
      });

      const response = await request(app).get("/api/races/9999/winners");

      expect(response.status).toBe(404);
      expect(response.body).toHaveProperty("success", false);
      expect(response.body).toHaveProperty("message");
    });

    it("should handle server errors", async () => {
      (getRaceWinnersByYear as jest.Mock).mockImplementation((req, res) => {
        res.status(500).json(mockServerError);
      });

      const response = await request(app).get("/api/races/2020/winners");

      expect(response.status).toBe(500);
      expect(response.body).toHaveProperty("success", false);
      expect(response.body).toHaveProperty("message");
    });
  });
});
