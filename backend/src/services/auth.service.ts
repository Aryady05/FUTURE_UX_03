import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { query } from "../db/pool.js";
import type { AuthenticatedUser } from "../types/domain.js";
import { ApiError } from "../utils/api-error.js";

type UserRow = {
  id: string;
  email: string;
  name: string;
  password_hash: string;
};

function signToken(user: AuthenticatedUser) {
  return jwt.sign(user, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN as jwt.SignOptions["expiresIn"],
  });
}

export async function login(email: string, password: string) {
  const result = await query<UserRow>(
    `
      select id, email, name, password_hash
      from users
      where email = $1
      limit 1
    `,
    [email.toLowerCase()],
  );

  const user = result.rows[0];

  if (!user) {
    throw new ApiError(401, "Invalid email or password");
  }

  const isValid = await bcrypt.compare(password, user.password_hash);

  if (!isValid) {
    throw new ApiError(401, "Invalid email or password");
  }

  const safeUser = {
    id: user.id,
    email: user.email,
    name: user.name,
  };

  return {
    token: signToken(safeUser),
    user: safeUser,
  };
}

export async function getProfile(userId: string) {
  const result = await query<AuthenticatedUser>(
    `
      select id, email, name
      from users
      where id = $1
      limit 1
    `,
    [userId],
  );

  const user = result.rows[0];

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  return user;
}
