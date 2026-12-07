import { Router } from "express";
import { requireAuth } from "../../middleware/auth.js";

import * as controller from "./devices.controller.js";
const router = Router();
router.get("/", requireAuth, controller.getDevices);
router.get("/:id", requireAuth, controller.getDevice);

export default router;
