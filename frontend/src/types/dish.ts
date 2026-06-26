export interface Dish {
  id: string;
  dishId: number;
  dishName: string;
  imageUrl: string;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export type DishStatusFilter = "all" | "published" | "unpublished";
