import {
  pgTable,
  pgEnum,
  uuid,
  integer,
  text,
  timestamp,
  unique,
  index,
} from "drizzle-orm/pg-core";
import { users } from "../auth/users.entity.js";
import { devices } from "../devices/devices.entity.js";

export const commandAction = pgEnum("command_action", ["OPEN", "CLOSE"]);

export const commandStatus = pgEnum("command_status", [
  "PENDING",
  "PUBLISHED",
  "RECEIVED",
  "EXECUTED",
  "REJECTED",
  "FAILED",
  "TIMED_OUT",
]);

export const commands = pgTable(
  "commands",
  {
    id: uuid().primaryKey().defaultRandom(),
    deviceId: integer("device_id")
      .notNull()
      .references(() => devices.id),
    userId: integer("user_id")
      .notNull()
      .references(() => users.id),
    requestId: text("request_id").notNull(),
    action: commandAction().notNull(),
    status: commandStatus().notNull().default("PENDING"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [
    unique("commands_user_request_unique").on(t.userId, t.requestId),
    index("commands_device_created_idx").on(t.deviceId, t.createdAt),
    index("commands_status_created_idx").on(t.status, t.createdAt),
  ],
);
