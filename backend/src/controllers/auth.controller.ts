import { z } from "zod";
import type { Request, Response } from "express";
import { getProfile, login } from "../services/auth.service.js";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export async function loginController(request: Request, response: Response) {
  const { email, password } = loginSchema.parse(request.body);
  const result = await login(email, password);
  response.status(200).json(result);
}

export async function meController(request: Request, response: Response) {
  const profile = await getProfile(request.user!.id);
  response.status(200).json({ user: profile });
}
