import request from "supertest";
import express from "express";
import seasonRoutes from "../../src/routes/season.routes";
import { getAllSeasonChampions } from "../../src/controllers";
import {
  mockSeasonChampionsResponse,
  mockNotFoundError,
  mockServerError,
} from "../__mocks__/api-mocks";

// Mock the controller
jest.mock("../../src/controllers", () => ({
  getAllSeasonChampions: jest.fn(),
}));

describe("Season Routes", () => {
  let app: express.Application;

  beforeEach(() => {
    app = express();
    app.use("/api/seasons", seasonRoutes);
    jest.clearAllMocks();
  });

  describe("GET /api/seasons/champions", () => {
    it("should return all season champions", async () => {
      (getAllSeasonChampions as jest.Mock).mockImplementation((req, res) => {
        res.json(mockSeasonChampionsResponse);
      });

      const response = await request(app).get("/api/seasons/champions");

      expect(response.status).toBe(200);
      expect(response.body).toEqual(mockSeasonChampionsResponse);
      expect(getAllSeasonChampions).toHaveBeenCalled();
    });

    it("should handle no season champions found", async () => {
      (getAllSeasonChampions as jest.Mock).mockImplementation((req, res) => {
        res.status(404).json(mockNotFoundError);
      });

      const response = await request(app).get("/api/seasons/champions");

      expect(response.status).toBe(404);
      expect(response.body).toHaveProperty("success", false);
      expect(response.body).toHaveProperty("message");
    });

    it("should handle server errors", async () => {
      (getAllSeasonChampions as jest.Mock).mockImplementation((req, res) => {
        res.status(500).json(mockServerError);
      });

      const response = await request(app).get("/api/seasons/champions");

      expect(response.status).toBe(500);
      expect(response.body).toHaveProperty("success", false);
      expect(response.body).toHaveProperty("message");
    });
  });
});
