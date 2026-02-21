const express = require("express");

const app = express();
const port = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.json({
    status: "ok",
    message: "Hello from Dockerized Node API",
    timestamp: new Date().toISOString(),
  });
});

app.get("/health", (req, res) => {
  res.json({ status: "up" });
});

app.listen(port, () => {
  console.log(`API listening on port ${port}`);
});
