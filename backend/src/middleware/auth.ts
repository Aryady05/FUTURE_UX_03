import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import type { AuthenticatedUser } from "../types/domain.js";
import { ApiError } from "../utils/api-error.js";

type TokenPayload = AuthenticatedUser & {
  iat: number;
  exp: number;
};

export function requireAuth(request: Request, _response: Response, next: NextFunction) {
  const header = request.headers.authorization;

  if (!header?.startsWith("Bearer ")) {
    return next(new ApiError(401, "Authorization token is required"));
  }

  try {
    const token = header.replace("Bearer ", "");
    const payload = jwt.verify(token, env.JWT_SECRET) as TokenPayload;

    request.user = {
      id: payload.id,
      email: payload.email,
      name: payload.name,
    };

    return next();
  } catch {
    return next(new ApiError(401, "Invalid or expired token"));
  }
}
