// server.ts
import dotenv from "dotenv";
import app from "./app"; // ← use the app you configured
import logger from "./config/logger";
import { SERVER_PORT } from "./constant";
dotenv.config();
const port = process.env.PORT || SERVER_PORT;

app.listen(port, () => {
  logger.info(`Server is running on port ${port}`);
});
