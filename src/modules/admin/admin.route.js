import { Router } from "express";
import * as adminController from "./admin.controller.js";
import { createBoardBody } from "./admin.validation.js";
import { validate } from "../../middleware/validate.js";
const router = Router();

router.post(
  "/create-board",
  validate({ body: createBoardBody }),
  adminController.createBoardWithDevices,
);

export default router;
