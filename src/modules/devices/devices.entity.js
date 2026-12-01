import {
  pgTable,
  integer,
  text,
  smallint,
  timestamp,
  unique,
} from "drizzle-orm/pg-core";

import { users } from "../auth/users.entity.js";

export const devices = pgTable(
  "devices",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    userId: integer("user_id")
      .notNull()
      .references(() => users.id),
    controller: text("controller").notNull(),
    typeOfDevice: text("type_of_device").notNull(),
    channel: smallint().notNull(),
    name: text().notNull(),
    state: text().notNull().default("UNKNOWN"),
    stateUpdatedAt: timestamp("state_updated_at", { withTimezone: true }),
  },
  (t) => [
    unique().on(t.controller, t.typeOfDevice, t.channel),
  ],
);
