import { z } from "zod";

export const dishParamsSchema = z.object({
  id: z.coerce.number().int().positive("Dish id must be a positive number")
});

export const seedDishSchema = z.object({
  dishId: z.coerce.number().int().positive(),
  dishName: z.string().trim().min(1),
  imageUrl: z.string().trim().url(),
  isPublished: z.coerce.boolean().default(false)
});
