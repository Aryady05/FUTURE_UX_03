import { Router } from "express";
import {
  getActivitiesController,
  getClientsController,
  getLeadsController,
  getTasksController,
} from "../controllers/crm.controller.js";
import { requireAuth } from "../middleware/auth.js";
import { asyncHandler } from "../utils/async-handler.js";

export const crmRouter = Router();

crmRouter.get("/leads", requireAuth, asyncHandler(getLeadsController));
crmRouter.get("/clients", requireAuth, asyncHandler(getClientsController));
crmRouter.get("/tasks", requireAuth, asyncHandler(getTasksController));
crmRouter.get("/activities", requireAuth, asyncHandler(getActivitiesController));
