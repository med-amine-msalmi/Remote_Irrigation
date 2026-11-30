import "dotenv/config";
import { defineConfig } from "drizzle-kit";

const databaseUrl = `postgresql://${process.env.DATABASE_USER}:${process.env.DATABASE_PASSWORD}@${process.env.DATABASE_HOST}:${process.env.DATABASE_PORT}/${process.env.DATABASE_NAME}`;
export default defineConfig({
  dialect: "postgresql",
  schema: "../src/modules/**/*.entity.js",
  out: "./drizzle",
  dbCredentials: { url: databaseUrl },
});
