import { DishModel, type DishDocument } from "../models/Dish";
import type { SeedDishInput } from "../types/dish";

export class DishRepository {
  async findAll(): Promise<DishDocument[]> {
    return DishModel.find().sort({ dishName: 1 }).exec();
  }

  async findByDishId(dishId: number): Promise<DishDocument | null> {
    return DishModel.findOne({ dishId }).exec();
  }

  async togglePublishStatus(dishId: number): Promise<DishDocument | null> {
    const dish = await this.findByDishId(dishId);

    if (!dish) {
      return null;
    }

    dish.isPublished = !dish.isPublished;
    return dish.save();
  }

  async insertManySkippingExisting(dishes: SeedDishInput[]): Promise<number> {
    if (dishes.length === 0) {
      return 0;
    }

    const existingDishIds = await DishModel.distinct("dishId", {
      dishId: { $in: dishes.map((dish) => dish.dishId) }
    }).exec();
    const existingDishIdSet = new Set(existingDishIds);
    const newDishes = dishes.filter((dish) => !existingDishIdSet.has(dish.dishId));

    if (newDishes.length === 0) {
      return 0;
    }

    const inserted = await DishModel.insertMany(newDishes, { ordered: false });
    return inserted.length;
  }
}

export const dishRepository = new DishRepository();
