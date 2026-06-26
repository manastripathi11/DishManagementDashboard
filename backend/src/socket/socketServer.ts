import type { Server as HttpServer } from "http";
import { Server } from "socket.io";
import { corsOptions } from "../config/cors";
import { SOCKET_EVENTS } from "../constants/socketEvents";
import type { DishDTO } from "../types/dish";

let io: Server | null = null;

export const initializeSocket = (httpServer: HttpServer): Server => {
  io = new Server(httpServer, {
    cors: corsOptions
  });

  io.on(SOCKET_EVENTS.CONNECTION, (socket) => {
    console.log(`Socket connected: ${socket.id}`);

    socket.on("disconnect", () => {
      console.log(`Socket disconnected: ${socket.id}`);
    });
  });

  return io;
};

export const emitDishUpdated = (dish: DishDTO): void => {
  if (!io) {
    return;
  }

  io.emit(SOCKET_EVENTS.DISH_UPDATED, dish);
};
