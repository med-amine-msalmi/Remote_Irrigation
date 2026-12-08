import * as adminService from "./admin.service.js";

export async function createBoardWithDevices(req, res) {
  res.status(201).json(
    await adminService.CreateBoardWithDevices({
      userId: req.valid.body.userId,
      adminCode: req.valid.body.adminCode,
      controllerId: req.valid.body.controllerId,
      numberOfValves: req.valid.body.numberOfValves,
      numberOfPumps: req.valid.body.numberOfPumps,
    }),
  );
}
