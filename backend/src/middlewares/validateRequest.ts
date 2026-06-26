import type { NextFunction, Request, Response } from "express";
import type { ZodSchema } from "zod";
import { HTTP_STATUS } from "../constants/httpStatus";
import { ApiError } from "../utils/ApiError";

export const validateParams =
  (schema: ZodSchema) => (req: Request, _res: Response, next: NextFunction): void => {
    const parsedParams = schema.safeParse(req.params);

    if (!parsedParams.success) {
      const message = parsedParams.error.issues.map((issue) => issue.message).join(", ");
      next(new ApiError(HTTP_STATUS.BAD_REQUEST, message));
      return;
    }

    req.params = parsedParams.data as Request["params"];
    next();
  };
