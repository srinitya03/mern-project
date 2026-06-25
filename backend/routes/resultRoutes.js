const express = require("express");
const router = express.Router();
const Result = require("../models/Result");

// Save Result
router.post("/save", async (req, res) => {
  try {
    const result = await Result.create(req.body);

    res.json({
      message: "Result saved successfully",
      result,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get All Results
router.get("/", async (req, res) => {
  try {
    const results = await Result.find();
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;