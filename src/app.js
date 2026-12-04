import express from "express";
import { errorHandler } from "./middleware/errorHandler.js";
import { requireAuth } from "./middleware/auth.js";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./modules/auth/auth.js";
const app = express();
app.all("/api/auth/*splat", toNodeHandler(auth));

app.use(express.json({ limit: "10kb" }));
app.use(errorHandler);

//test route

app.get("/me", requireAuth, (req, res) => {
  res.json({ userId: req.userId });
});

export default app;
