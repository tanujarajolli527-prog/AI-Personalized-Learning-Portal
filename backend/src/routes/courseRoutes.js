
const express = require("express");
const router = express.Router();

const {
  getCourses,
  createCourse
} = require("../controllers/courseController");

// Get all courses
router.get("/", getCourses);

// Create a new course
router.post("/", createCourse);

module.exports = router;
