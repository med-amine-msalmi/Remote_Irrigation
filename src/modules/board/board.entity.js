import {
  pgTable,
  pgEnum,
  uuid,
  text,
  timestamp,
  index,
} from "drizzle-orm/pg-core";
import { users } from "../auth/auth.entity.js";
export const connectionStatus = pgEnum("connection_status", [
  "ONLINE",
  "OFFLINE",
]);
export const board = pgTable(
  "boards",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    controllerId: text("controller_id").notNull().unique(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id),
    connectionStatus: connectionStatus("connection_status")
      .notNull()
      .default("OFFLINE"),
    lastSeen: timestamp("last_seen", { withTimezone: true }),
    lastBootAt: timestamp("last_boot_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (t) => [index("boards_owner_idx").on(t.userId)],
);
