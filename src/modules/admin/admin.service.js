import { eq } from "drizzle-orm";
import { HttpError } from "../../utils/error.js";
import { db } from "../../db/index.js";
import { device } from "../devices/devices.entity.js";
import { users } from "../auth/auth.entity.js";
function buildDevices({ userId, controllerId, numberOfValves, numberOfPumps }) {
  const valves = Array.from({ length: numberOfValves }, (_, i) => ({
    userId,
    controllerId,
    typeOfDevice: "valve",
    channel: i + 1,
    name: `Valve ${i + 1}`,
  }));

  const pumps = Array.from({ length: numberOfPumps }, (_, i) => ({
    userId,
    controllerId,
    typeOfDevice: "pump",
    channel: i + 1,
    name: numberOfPumps === 1 ? "Pump" : `Pump ${i + 1}`,
  }));

  return [...valves, ...pumps];
}
export async function CreateBoardWithDevices({
  userId,
  adminCode,
  controllerId,
  numberOfValves,
  numberOfPumps,
}) {
  //check Admin authorization code
  if (process.env.ADMIN_CODE !== adminCode) {
    throw new HttpError(401, "Unauthorized: Invalid admin code");
  }
  //check the existence of the owner
  const [owner] = await db.select().from(users).where(eq(users.id, userId));
  if (!owner) {
    throw new HttpError(404, "owner not found with the provided id", userId);
  }
  //verify if the controllerId  already exists
  const existingControllers = await db
    .select()
    .from(device)
    .where(eq(device.controllerId, controllerId))
    .limit(1);
  if (existingControllers.length > 0) {
    throw new HttpError(409, "Board already exists");
  }

  const devicesToInsert = buildDevices({
    userId,
    controllerId,
    numberOfValves,
    numberOfPumps,
  });
  // one INSERT statement: all 4 rows are created, or none
  return db.insert(device).values(devicesToInsert).returning();
}
