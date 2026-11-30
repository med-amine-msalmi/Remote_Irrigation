import { drizzle } from "drizzle-orm/node-postgres";
const {
  DATABASE_USER,
  DATABASE_PASSWORD,
  DATABASE_HOST,
  DATABASE_PORT,
  DATABASE_NAME,
} = process.env;

const connectionString = `postgresql://${encodeURIComponent(DATABASE_USER ?? "")}:${encodeURIComponent(DATABASE_PASSWORD ?? "")}@${DATABASE_HOST}:${DATABASE_PORT}/${DATABASE_NAME ?? ""}`;
export const db = drizzle(connectionString);
