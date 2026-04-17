import { Pool } from "pg";
import { env } from "../config/env.js";
const pool = new Pool({
    connectionString: env.DATABASE_URL,
});
export async function query(text, params = []) {
    return pool.query(text, params);
}
export async function closePool() {
    await pool.end();
}
