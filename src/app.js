import express from "express";
import { errorHandler } from "./middleware/errorHandler.js";
const app = express();

app.use(express.json({ limit: "10kb" }));
app.use(errorHandler);

//test route
app.get("/test", (req, res) => {
  res.json({ message: "Test route is working!" });
});

app.use((req, res) => {
  res.status(404).json({ error: "NOT_FOUND" });
});



export default app;
