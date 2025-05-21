// server.ts
import dotenv from "dotenv";
import app from "./app"; // ← use the app you configured
import { saveAllSeasons } from "./services/ergast.service";
import express from "express";
dotenv.config();

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
