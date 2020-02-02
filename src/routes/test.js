const express = require("express");
const router = express.Router();
const pool = require("../db/pool");

router.get("/db-ping", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT 1 AS ok");
    res.json({ db: "connected", rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "db connection failed" });
  }
});

module.exports = router;
