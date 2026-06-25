const express = require("express");
const router = express.Router();
const Job = require("../models/Job");

// Add Job
router.post("/add", async (req, res) => {
  try {
    const job = await Job.create(req.body);

    res.json({
      message: "Job added successfully",
      job,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

// Get All Jobs
router.get("/", async (req, res) => {
  try {
    const jobs = await Job.find();

    res.json(jobs);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

// Delete Job
router.delete("/:id", async (req, res) => {
  try {
    await Job.findByIdAndDelete(req.params.id);

    res.json({
      message: "Job deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

// Add Sample Jobs
router.get("/seed", async (req, res) => {
  try {
    await Job.create([
      {
        companyName: "TCS",
        role: "Software Developer",
        package: "4.5 LPA",
        location: "Hyderabad",
        eligibility: "60%",
      },
      {
        companyName: "Infosys",
        role: "System Engineer",
        package: "3.6 LPA",
        location: "Chennai",
        eligibility: "65%",
      },
      {
        companyName: "Wipro",
        role: "Project Engineer",
        package: "4 LPA",
        location: "Bangalore",
        eligibility: "60%",
      },
    ]);

    res.json({
      message: "Sample jobs added successfully",
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

module.exports = router;