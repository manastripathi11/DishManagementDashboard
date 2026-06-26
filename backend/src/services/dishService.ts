import { HTTP_STATUS } from "../constants/httpStatus";
import { ApiError } from "../utils/ApiError";
import { dishRepository, type DishRepository } from "../repositories/dishRepository";
import type { DishDTO } from "../types/dish";
import type { DishDocument } from "../models/Dish";

export class DishService {
  constructor(private readonly repository: DishRepository) {}

  async getAllDishes(): Promise<DishDTO[]> {
    const dishes = await this.repository.findAll();
    return dishes.map(this.toDTO);
  }

  async toggleDishPublishStatus(dishId: number): Promise<DishDTO> {
    const updatedDish = await this.repository.togglePublishStatus(dishId);

    if (!updatedDish) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, "Dish not found");
    }

    return this.toDTO(updatedDish);
  }

  private toDTO(dish: DishDocument): DishDTO {
    return {
      id: dish.id,
      dishId: dish.dishId,
      dishName: dish.dishName,
      imageUrl: dish.imageUrl,
      isPublished: dish.isPublished,
      createdAt: dish.createdAt,
      updatedAt: dish.updatedAt
    };
  }
}

export const dishService = new DishService(dishRepository);
