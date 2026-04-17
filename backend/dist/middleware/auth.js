import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { ApiError } from "../utils/api-error.js";
export function requireAuth(request, _response, next) {
    const header = request.headers.authorization;
    if (!header?.startsWith("Bearer ")) {
        return next(new ApiError(401, "Authorization token is required"));
    }
    try {
        const token = header.replace("Bearer ", "");
        const payload = jwt.verify(token, env.JWT_SECRET);
        request.user = {
            id: payload.id,
            email: payload.email,
            name: payload.name,
        };
        return next();
    }
    catch {
        return next(new ApiError(401, "Invalid or expired token"));
    }
}
