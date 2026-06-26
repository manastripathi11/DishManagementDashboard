import { Router } from "express";
import { dishController } from "../controllers/dishController";
import { asyncHandler } from "../utils/asyncHandler";
import { validateParams } from "../middlewares/validateRequest";
import { dishParamsSchema } from "../validators/dishValidator";

export const dishRouter = Router();

dishRouter.get("/", asyncHandler(dishController.getDishes));
dishRouter.patch(
  "/:id/toggle",
  validateParams(dishParamsSchema),
  asyncHandler(dishController.toggleDish)
);
