import { z } from "zod";
import type { Request, Response } from "express";
import { listActivities, listClients, listLeads, listTasks } from "../services/crm.service.js";

const leadsQuerySchema = z.object({
  search: z.string().optional(),
  stage: z.string().optional(),
});

const tasksQuerySchema = z.object({
  status: z.string().optional(),
});

const activitiesQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export async function getLeadsController(request: Request, response: Response) {
  const { search, stage } = leadsQuerySchema.parse(request.query);
  const leads = await listLeads(search, stage);
  response.status(200).json({ leads });
}

export async function getClientsController(_request: Request, response: Response) {
  const clients = await listClients();
  response.status(200).json({ clients });
}

export async function getTasksController(request: Request, response: Response) {
  const { status } = tasksQuerySchema.parse(request.query);
  const tasks = await listTasks(status);
  response.status(200).json({ tasks });
}

export async function getActivitiesController(request: Request, response: Response) {
  const { limit } = activitiesQuerySchema.parse(request.query);
  const activities = await listActivities(limit);
  response.status(200).json({ activities });
}
