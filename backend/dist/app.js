import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { errorHandler, notFoundHandler } from "./middleware/error-handler.js";
import { apiRouter } from "./routes/index.js";
export function createApp() {
    const app = express();
    app.use(cors());
    app.use(helmet());
    app.use(morgan("dev"));
    app.use(express.json());
    app.get("/", (_request, response) => {
        response.status(200).json({
            name: "Leadora API",
            version: "1.0.0",
        });
    });
    app.use("/api", apiRouter);
    app.use(notFoundHandler);
    app.use(errorHandler);
    return app;
}
