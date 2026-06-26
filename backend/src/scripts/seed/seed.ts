import { connectDatabase, disconnectDatabase } from "../../database/mongoose";
import { dishRepository } from "../../repositories/dishRepository";
import type { SeedDishInput } from "../../types/dish";
import { seedDishSchema } from "../../validators/dishValidator";

const DATA_SOURCE_URL =
  "https://drive.google.com/uc?export=download&id=1iOh0c2r919zNUAz2FHqOSeZBjxjXglj1";

const normalizeSource = (payload: unknown): unknown[] => {
  if (Array.isArray(payload)) {
    return payload;
  }

  if (payload && typeof payload === "object") {
    const record = payload as Record<string, unknown>;
    if (Array.isArray(record.dishes)) {
      return record.dishes;
    }
    if (Array.isArray(record.data)) {
      return record.data;
    }
  }

  return [];
};

const normalizeDish = (dish: unknown): SeedDishInput | null => {
  if (!dish || typeof dish !== "object") {
    return null;
  }

  const record = dish as Record<string, unknown>;
  const parsedDish = seedDishSchema.safeParse({
    dishId: record.dishId ?? record.id,
    dishName: record.dishName ?? record.name,
    imageUrl: record.imageUrl ?? record.image,
    isPublished: record.isPublished ?? record.published ?? false
  });

  return parsedDish.success ? parsedDish.data : null;
};

const seed = async (): Promise<void> => {
  await connectDatabase();

  const response = await fetch(DATA_SOURCE_URL);

  if (!response.ok) {
    throw new Error(`Failed to download JSON. Status: ${response.status}`);
  }

  console.log("Downloaded JSON");

  const payload = (await response.json()) as unknown;
  const validDishes = normalizeSource(payload)
    .map(normalizeDish)
    .filter((dish): dish is SeedDishInput => dish !== null);

  if (validDishes.length === 0) {
    throw new Error("No valid dishes found in source JSON");
  }

  const importedCount = await dishRepository.insertManySkippingExisting(validDishes);
  console.log(`Imported ${importedCount} dishes`);
  console.log("Completed Successfully");
};

void seed()
  .catch((error) => {
    console.error("Seeding failed");
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => {
    void disconnectDatabase();
  });
