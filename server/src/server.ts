import express from "express";
import dotenv from "dotenv";
import { saveAllSeasons } from "./services/ergast.service";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// Basic health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// app.get("/temp", async (req, res) => {
//   const result = await saveAllSeasons(2005, 2025);
//   res.json({ data: result });
// });

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
