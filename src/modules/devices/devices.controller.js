import * as service from "./devices.service.js";

export async function getDevices(req, res) {
  const result = await service.listDevices(req.userId);
  res.json(result);
}

export async function getDevice(req, res) {
  const result = await service.getOwnedDevice(req.userId, req.params.id);
  res.json(result);
}
