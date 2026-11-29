
const express = require("express");
const router = express.Router();

const {
  enrollCourse,
  getMyCourses
} = require("../controllers/enrollmentController");

// Enroll in a course
router.post("/", enrollCourse);

// Get enrolled courses of a student
router.get("/:userId", getMyCourses);

module.exports = router;
