import { ApiError } from "../utils/api-error.js";
export function notFoundHandler(_request, _response, next) {
    next(new ApiError(404, "Route not found"));
}
export function errorHandler(error, _request, response, _next) {
    const statusCode = error instanceof ApiError ? error.statusCode : 500;
    response.status(statusCode).json({
        error: {
            message: error.message || "Something went wrong",
            statusCode,
        },
    });
}
