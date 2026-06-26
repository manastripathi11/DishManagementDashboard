import { apiClient } from "../api/axios";
import type { ApiResponse } from "../types/api";
import type { Dish } from "../types/dish";

export const dishService = {
  async getDishes(): Promise<Dish[]> {
    const response = await apiClient.get<ApiResponse<Dish[]>>("/dishes");
    return response.data.data;
  },

  async toggleDish(dishId: number): Promise<Dish> {
    const response = await apiClient.patch<ApiResponse<Dish>>(`/dishes/${dishId}/toggle`);
    return response.data.data;
  }
};
