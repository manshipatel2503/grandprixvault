/**
 * CORS configuration for the API
 * 
 * - Allows requests from localhost (for dev) and deployed frontend URL
 * - Supports common HTTP methods and headers
 */
import { CorsOptions } from "cors";

export const corsOptions: CorsOptions = {
  origin: [
    "http://localhost:4300",
    "http://127.0.0.1:4300",
    "https://grandprix-frontend.fly.dev"
  ],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type"],
  optionsSuccessStatus: 200,
};
