import * as service from "./devices.service.js";

export async function getDevices(req) {
  return await service.listDevices(req.userId);
}

export async function getDevice(req, res) {
  return await service.getOwnedDevice(req.userId, req.params.deviceId);
}
