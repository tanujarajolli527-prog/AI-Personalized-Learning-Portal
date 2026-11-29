
const Course = require("../models/Course");

// Get all courses
const getCourses = async (req, res) => {
  try {
    const courses = await Course.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: courses.length,
      courses
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch courses",
      error: error.message
    });
  }
};

// Add a new course
const createCourse = async (req, res) => {
  try {
    const { title, description, category, level, duration } = req.body;

    if (!title || !description || !category || !duration) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields"
      });
    }

    const course = await Course.create({
      title,
      description,
      category,
      level,
      duration
    });

    res.status(201).json({
      success: true,
      message: "Course created successfully",
      course
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create course",
      error: error.message
    });
  }
};

module.exports = {
  getCourses,
  createCourse
};
