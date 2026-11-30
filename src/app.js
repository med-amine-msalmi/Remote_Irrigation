import express from "express";

const app = express();

app.use(express.json({ limit: "10kb" }));

//test route
app.get("/test", (req, res) => {
  res.json({ message: "Test route is working!" });
});

export default app;
