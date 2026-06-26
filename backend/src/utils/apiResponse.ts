import type { Response } from "express";
import type { ApiResponse } from "../types/apiResponse";

export const sendResponse = <T>(
  res: Response,
  statusCode: number,
  message: string,
  data: T
): void => {
  const payload: ApiResponse<T> = {
    success: true,
    message,
    data
  };

  res.status(statusCode).json(payload);
};
