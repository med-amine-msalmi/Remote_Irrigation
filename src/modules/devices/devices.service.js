import { asc, eq } from "drizzle-orm";
import { db } from "../../db/index.js";
import { device } from "./devices.entity.js";
import { HttpError } from "../../utils/error.js";
export async function listDevices(userId) {
  return db
    .select()
    .from(devices)
    .where(eq(devices.userId, userId))
    .orderBy(asc(devices.id));
}

export async function getOwnedDevice(userId, deviceId) {
  const [device] = await db
    .select()
    .from(devices)
    .where(and(eq(devices.id, deviceId), eq(devices.userId, userId)));

  if (!device) throw new HttpError(404, "NOT_FOUND", "Device not found");
  return device;
}
