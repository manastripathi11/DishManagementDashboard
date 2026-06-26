export interface DishDTO {
  id: string;
  dishId: number;
  dishName: string;
  imageUrl: string;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface SeedDishInput {
  dishId: number;
  dishName: string;
  imageUrl: string;
  isPublished: boolean;
}
