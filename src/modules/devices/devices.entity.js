import {
  pgTable,
  integer,
  text,
  smallint,
  timestamp,
  unique,
} from "drizzle-orm/pg-core";

import { users } from "../auth/auth.entity.js";

export const device = pgTable(
  "devices",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id),
    controllerId: text("controller_id").notNull(),
    typeOfDevice: text("type_of_device").notNull(),
    channel: smallint().notNull(),
    name: text().notNull(),
    state: text().notNull().default("UNKNOWN"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    stateUpdatedAt: timestamp("state_updated_at", { withTimezone: true }),
  },
  (t) => [
    unique().on(t.controllerId),
    unique().on(t.userId, t.typeOfDevice, t.controllerId),
  ],
);
