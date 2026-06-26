import { Schema, model, type HydratedDocument } from "mongoose";

export interface Dish {
  dishId: number;
  dishName: string;
  imageUrl: string;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export type DishDocument = HydratedDocument<Dish>;

const dishSchema = new Schema<Dish>(
  {
    dishId: {
      type: Number,
      required: true,
      unique: true,
      index: true,
      immutable: true
    },
    dishName: {
      type: String,
      required: true,
      trim: true,
      index: true
    },
    imageUrl: {
      type: String,
      required: true,
      trim: true
    },
    isPublished: {
      type: Boolean,
      required: true,
      default: false,
      index: true
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

dishSchema.index({ dishName: 1, dishId: 1 });

export const DishModel = model<Dish>("Dish", dishSchema);
