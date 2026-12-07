import express from "express";
import { errorHandler } from "./middleware/errorHandler.js";
import { requireAuth } from "./middleware/auth.js";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./modules/auth/auth.js";
import devicesRouter from "./modules/devices/devices.route.js";
import adminRouter from "./modules/admin/admin.route.js";
const app = express();
app.all("/api/auth/*splat", toNodeHandler(auth));

app.use(express.json({ limit: "10kb" }));
//centralized all error in one place
app.use(errorHandler);

//mount the devices router
app.use("/api/devices", devicesRouter);

//admin routes
app.use("/api/admin", adminRouter);
//test route
app.get("/me", requireAuth, (req, res) => {
  res.json({ userId: req.userId });
});

export default app;
