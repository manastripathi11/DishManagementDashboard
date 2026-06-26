import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { QUERY_KEYS } from "../constants/queryKeys";
import { dishService } from "../services/dishService";
import type { Dish } from "../types/dish";

export const useDishes = () =>
  useQuery({
    queryKey: QUERY_KEYS.dishes,
    queryFn: dishService.getDishes
  });

export const useToggleDish = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: dishService.toggleDish,
    onMutate: async (dishId) => {
      await queryClient.cancelQueries({ queryKey: QUERY_KEYS.dishes });
      const previousDishes = queryClient.getQueryData<Dish[]>(QUERY_KEYS.dishes);

      queryClient.setQueryData<Dish[]>(QUERY_KEYS.dishes, (currentDishes = []) =>
        currentDishes.map((dish) =>
          dish.dishId === dishId ? { ...dish, isPublished: !dish.isPublished } : dish
        )
      );

      return { previousDishes };
    },
    onError: (_error, _dishId, context) => {
      queryClient.setQueryData(QUERY_KEYS.dishes, context?.previousDishes);
    },
    onSuccess: (updatedDish) => {
      queryClient.setQueryData<Dish[]>(QUERY_KEYS.dishes, (currentDishes = []) =>
        currentDishes.map((dish) => (dish.dishId === updatedDish.dishId ? updatedDish : dish))
      );
    },
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: QUERY_KEYS.dishes });
    }
  });
};
