import { Eye, EyeOff, Loader2 } from "lucide-react";
import { Button } from "./Button";
import { StatusBadge } from "./StatusBadge";
import type { Dish } from "../types/dish";

interface DishCardProps {
  dish: Dish;
  isUpdating: boolean;
  onToggle: (dishId: number) => void;
}

export const DishCard = ({ dish, isUpdating, onToggle }: DishCardProps) => (
  <article className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-soft dark:border-slate-800 dark:bg-slate-900">
    <div className="aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-800">
      <img
        alt={dish.dishName}
        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        loading="lazy"
        src={dish.imageUrl}
      />
    </div>
    <div className="space-y-4 p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="truncate text-base font-bold text-ink dark:text-white" title={dish.dishName}>
            {dish.dishName}
          </h2>
          <p className="mt-1 text-xs text-muted">Dish ID: {dish.dishId}</p>
        </div>
        <StatusBadge isPublished={dish.isPublished} />
      </div>

      <Button
        className="w-full"
        disabled={isUpdating}
        icon={
          isUpdating ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : dish.isPublished ? (
            <EyeOff className="h-4 w-4" />
          ) : (
            <Eye className="h-4 w-4" />
          )
        }
        variant={dish.isPublished ? "secondary" : "primary"}
        onClick={() => onToggle(dish.dishId)}
      >
        {dish.isPublished ? "Unpublish" : "Publish"}
      </Button>
    </div>
  </article>
);
