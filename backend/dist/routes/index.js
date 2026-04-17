import { Router } from "express";
import { authRouter } from "./auth.routes.js";
import { crmRouter } from "./crm.routes.js";
import { dashboardRouter } from "./dashboard.routes.js";
export const apiRouter = Router();
apiRouter.get("/health", (_request, response) => {
    response.status(200).json({
        status: "ok",
        service: "leadora-api",
    });
});
apiRouter.use("/auth", authRouter);
apiRouter.use("/dashboard", dashboardRouter);
apiRouter.use("/crm", crmRouter);
