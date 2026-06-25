const express = require("express");
const router = express.Router();
const Application = require("../models/Application");

// Apply for Job
router.post("/apply", async (req, res) => {
  try {
    const application = await Application.create(req.body);

    res.json({
      message: "Application submitted successfully",
      application,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

// Get All Applications
router.get("/", async (req, res) => {
  try {
    const applications = await Application.find();

    res.json(applications);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

module.exports = router;