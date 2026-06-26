import http from "http";
import { app } from "./app";
import { env } from "./config/env";
import { connectDatabase, disconnectDatabase } from "./database/mongoose";
import { initializeSocket } from "./socket/socketServer";

const httpServer = http.createServer(app);

const startServer = async (): Promise<void> => {
  await connectDatabase();
  initializeSocket(httpServer);

  httpServer.listen(env.PORT, () => {
    console.log(`Server running on port ${env.PORT}`);
  });
};

const shutdown = async (signal: string): Promise<void> => {
  console.log(`${signal} received. Shutting down gracefully.`);
  httpServer.close(async () => {
    await disconnectDatabase();
    process.exit(0);
  });
};

void startServer().catch((error) => {
  console.error("Failed to start server", error);
  process.exit(1);
});

process.on("SIGTERM", () => void shutdown("SIGTERM"));
process.on("SIGINT", () => void shutdown("SIGINT"));
