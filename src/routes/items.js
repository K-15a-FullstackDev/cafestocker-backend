const express = require("express");
const router = express.Router();
const pool = require("../db/pool");
const { sendLowStockSMS } = require("../services/alerts");

// CREATE
router.post("/", async (req, res) => {
  try {
    const { name, sku, quantity = 0, threshold = 0, unit = "units" } = req.body;
    const [result] = await pool.query(
      "INSERT INTO items (name, sku, quantity, threshold, unit) VALUES (?, ?, ?, ?, ?)",
      [name, sku, quantity, threshold, unit]
    );
    res
      .status(201)
      .json({ id: result.insertId, name, sku, quantity, threshold, unit });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "create failed" });
  }
});

// READ (all)
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM items ORDER BY name");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "list failed" });
  }
});

// READ (one)
router.get("/:id", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM items WHERE id = ?", [
      req.params.id,
    ]);
    if (!rows.length) return res.status(404).json({ error: "not found" });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "get failed" });
  }
});

// UPDATE
router.put("/:id", async (req, res) => {
  try {
    const { name, sku, quantity, threshold, unit } = req.body;
    await pool.query(
      "UPDATE items SET name=?, sku=?, quantity=?, threshold=?, unit=? WHERE id=?",
      [name, sku, quantity, threshold, unit, req.params.id]
    );
    res.json({
      id: Number(req.params.id),
      name,
      sku,
      quantity,
      threshold,
      unit,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "update failed" });
  }
});

const [chkRows] = await pool.query("SELECT * FROM items WHERE id = ?", [
  result?.insertId || req.params.id,
]);
const item = chkRows[0];
if (item && item.quantity <= item.threshold && item.threshold > 0) {
  try {
    await sendLowStockSMS(item);
  } catch (e) {
    console.error("SMS failed", e);
  }
}

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    await pool.query("DELETE FROM items WHERE id = ?", [req.params.id]);
    res.status(204).end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "delete failed" });
  }
});

module.exports = router;
