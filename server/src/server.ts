// server.ts
import dotenv from "dotenv";
import app from "./app"; // ← use the app you configured
// import { saveAllSeasons } from "./services/ergast.service";
dotenv.config();

const port = process.env.PORT || 3000;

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
