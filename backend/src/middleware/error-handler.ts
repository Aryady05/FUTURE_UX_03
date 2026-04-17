import type { NextFunction, Request, Response } from "express";
import { ApiError } from "../utils/api-error.js";

export function notFoundHandler(_request: Request, _response: Response, next: NextFunction) {
  next(new ApiError(404, "Route not found"));
}

export function errorHandler(
  error: Error,
  _request: Request,
  response: Response,
  _next: NextFunction,
) {
  const statusCode = error instanceof ApiError ? error.statusCode : 500;

  response.status(statusCode).json({
    error: {
      message: error.message || "Something went wrong",
      statusCode,
    },
  });
}
