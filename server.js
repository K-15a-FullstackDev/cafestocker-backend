require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
const testRoutes = require("./src/routes/test");
app.use("/test", testRoutes);

const itemsRoutes = require("./src/routes/items");
app.use("/items", itemsRoutes);

// healthcheck
app.get("/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`CafeStocker API running on http://localhost:${PORT}`);
});
