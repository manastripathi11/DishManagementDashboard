import type { Dish, DishStatusFilter } from "../types/dish";

interface FilterDishesParams {
  dishes: Dish[];
  searchTerm: string;
  status: DishStatusFilter;
  sortDirection: "asc" | "desc";
}

export const filterDishes = ({
  dishes,
  searchTerm,
  status,
  sortDirection
}: FilterDishesParams): Dish[] => {
  const normalizedSearchTerm = searchTerm.trim().toLowerCase();

  return dishes
    .filter((dish) => {
      const matchesSearch = dish.dishName.toLowerCase().includes(normalizedSearchTerm);
      const matchesStatus =
        status === "all" ||
        (status === "published" && dish.isPublished) ||
        (status === "unpublished" && !dish.isPublished);

      return matchesSearch && matchesStatus;
    })
    .sort((firstDish, secondDish) => {
      const comparison = firstDish.dishName.localeCompare(secondDish.dishName);
      return sortDirection === "asc" ? comparison : -comparison;
    });
};
