import { asc, eq, and } from "drizzle-orm";
import { db } from "../../db/index.js";
import { board } from "./board.entity.js";
import { HttpError } from "../../utils/error.js";
import { users } from "../auth/auth.entity.js";
export async function addBoard({ userId, controllerId }) {
  //check the existence of the owner
  const [user] = await db.select().from(users).where(eq(users.id, userId));
  if (!user) {
    throw new HttpError(404, "user not found");
  }

  const [isboardExists] = await db
    .select()
    .from(board)
    .where(eq(board.controllerId, controllerId));
  if (isboardExists) {
    throw new HttpError(409, "Board already exists");
  }
  const createdBoard = await db
    .insert(board)
    .values({ userId, controllerId })
    .returning();
  return createdBoard;
}
