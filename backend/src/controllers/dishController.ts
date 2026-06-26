import type { Request, Response } from "express";
import { HTTP_STATUS } from "../constants/httpStatus";
import { dishService, type DishService } from "../services/dishService";
import { emitDishUpdated } from "../socket/socketServer";
import { sendResponse } from "../utils/apiResponse";

export class DishController {
  constructor(private readonly service: DishService) {}

  getDishes = async (_req: Request, res: Response): Promise<void> => {
    const dishes = await this.service.getAllDishes();
    sendResponse(res, HTTP_STATUS.OK, "Dishes fetched successfully", dishes);
  };

  toggleDish = async (req: Request, res: Response): Promise<void> => {
    const dishId = Number(req.params.id);
    const dish = await this.service.toggleDishPublishStatus(dishId);

    emitDishUpdated(dish);
    sendResponse(res, HTTP_STATUS.OK, "Dish updated successfully", dish);
  };
}

export const dishController = new DishController(dishService);
