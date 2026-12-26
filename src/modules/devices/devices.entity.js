import {
  pgTable,
  integer,
  text,
  smallint,
  timestamp,
  unique,
} from "drizzle-orm/pg-core";

import { users } from "../auth/auth.entity.js";
import { board } from "../board/board.entity.js";
export const device = pgTable(
  "devices",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id),
    controllerId: text("controller_id")
      .notNull()
      .references(() => board.controllerId),
    typeOfDevice: text("type_of_device").notNull(),
    channel: smallint().notNull(),
    name: text().notNull(),
    state: text().notNull().default("UNKNOWN"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    stateUpdatedAt: timestamp("state_updated_at", {
      withTimezone: true,
    }).$onUpdate(() => new Date()),
  },
  (t) => [unique().on(t.userId, t.typeOfDevice, t.controllerId, t.channel)],
);
