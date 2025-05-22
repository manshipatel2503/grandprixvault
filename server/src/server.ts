// server.ts
import dotenv from "dotenv";
import app from "./app"; // ← use the app you configured
import logger from "./config/logger";
dotenv.config();

const port = process.env.PORT || 3000;

app.listen(port, () => {
  logger.info(`Server is running on port ${port}`);
});
