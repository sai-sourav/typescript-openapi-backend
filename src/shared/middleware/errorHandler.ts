import { NextFunction, Request, Response } from "express";
import { logger } from "../../config/logger";

export interface ApiError extends Error {
  statusCode?: number;
  code?: string;
  responseData?: unknown;
}

export const errorHandler = (err: ApiError, _req: Request, res: Response, _next: NextFunction) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";
  const code = err.code || "INTERNAL_SERVER_ERROR";

  logger.error({
    message: `${code}: ${message}`,
    statusCode,
    stack: err.stack,
  });

  res.status(statusCode).json(err.responseData);
};
