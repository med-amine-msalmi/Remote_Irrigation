import { asc, eq, and } from "drizzle-orm";
import { db } from "../../db/index.js";
import { device } from "./devices.entity.js";
import { HttpError } from "../../utils/error.js";
export async function listDevices(userId) {
  if (!userId) {
    throw new HttpError(400, "BAD_REQUEST", "userId is required");
  }
  const devices = db
    .select()
    .from(device)
    .where(eq(device.userId, userId))
    .orderBy(asc(device.id));
  return devices;
}

export async function getOwnedDevice(userId, deviceId) {
  const [result] = await db
    .select()
    .from(device)
    .where(and(eq(device.id, deviceId), eq(device.userId, userId)));

  if (!result) throw new HttpError(404, "NOT_FOUND", "Device not found");
  return result;
}
