const express = require("express");
const router = express.Router();
const Exam = require("../models/Exam");

// CREATE EXAM
router.post("/create", async (req, res) => {
  try {
    const { title, questions } = req.body;

    const exam = await Exam.create({
      title,
      questions,
    });

    res.json({
      message: "Exam created successfully",
      exam,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET ALL EXAMS (FIXED)
router.get("/", async (req, res) => {
  try {
    const exams = await Exam.find().lean();
    res.json(exams);
  } catch (error) {
    console.log("Exam fetch error:", error);
    res.status(500).json({ error: "Failed to fetch exams" });
  }
});

// DELETE EXAM
router.delete("/:id", async (req, res) => {
  try {
    await Exam.findByIdAndDelete(req.params.id);

    res.json({
      message: "Exam deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;