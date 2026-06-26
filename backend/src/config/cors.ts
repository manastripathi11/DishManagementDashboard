import type { CorsOptions } from "cors";
import { env } from "./env";

export const corsOptions: CorsOptions = {
  origin: env.CLIENT_URL,
  credentials: true,
  methods: ["GET", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
};
