import { Router } from "express";
import { dishRouter } from "./dishRoutes";

export const apiRouter = Router();

apiRouter.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "API is healthy",
    data: {
      uptime: process.uptime()
    }
  });
});

apiRouter.use("/dishes", dishRouter);
