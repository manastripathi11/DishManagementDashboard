import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { io } from "socket.io-client";
import { QUERY_KEYS } from "../constants/queryKeys";
import { SOCKET_EVENTS } from "../constants/socketEvents";
import type { Dish } from "../types/dish";

export const useDishSocket = () => {
  const queryClient = useQueryClient();

  useEffect(() => {
    const socket = io(import.meta.env.VITE_SOCKET_URL, {
      transports: ["websocket", "polling"]
    });

    socket.on(SOCKET_EVENTS.DISH_UPDATED, (updatedDish: Dish) => {
      queryClient.setQueryData<Dish[]>(QUERY_KEYS.dishes, (currentDishes = []) =>
        currentDishes.map((dish) => (dish.dishId === updatedDish.dishId ? updatedDish : dish))
      );
    });

    return () => {
      socket.disconnect();
    };
  }, [queryClient]);
};
