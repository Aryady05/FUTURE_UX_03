import type { Request, Response } from "express";
import { getDashboardSnapshot } from "../services/dashboard.service.js";

export async function getDashboardController(_request: Request, response: Response) {
  const data = await getDashboardSnapshot();
  response.status(200).json(data);
}
