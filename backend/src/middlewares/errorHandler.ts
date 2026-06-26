import type { ErrorRequestHandler } from "express";
import { ZodError } from "zod";
import { env } from "../config/env";
import { HTTP_STATUS } from "../constants/httpStatus";
import { ApiError } from "../utils/ApiError";

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  let statusCode: number = HTTP_STATUS.INTERNAL_SERVER_ERROR;
  let message = "Internal server error";

  if (error instanceof ApiError) {
    statusCode = error.statusCode;
    message = error.message;
  } else if (error instanceof ZodError) {
    statusCode = HTTP_STATUS.BAD_REQUEST;
    message = error.issues.map((issue) => issue.message).join(", ");
  } else if (error?.name === "CastError") {
    statusCode = HTTP_STATUS.BAD_REQUEST;
    message = "Invalid resource identifier";
  } else if (error?.code === 11000) {
    statusCode = HTTP_STATUS.CONFLICT;
    message = "Duplicate resource";
  }

  const response: Record<string, unknown> = {
    success: false,
    message,
    data: null
  };

  if (env.NODE_ENV !== "production") {
    response.stack = error instanceof Error ? error.stack : undefined;
  }

  res.status(statusCode).json(response);
};
