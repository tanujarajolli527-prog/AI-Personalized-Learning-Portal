
const Enrollment = require("../models/Enrollment");
const Course = require("../models/Course");

// Enroll student in a course
const enrollCourse = async (req, res) => {
  try {
    const { userId, courseId } = req.body;

    if (!userId || !courseId) {
      return res.status(400).json({
        success: false,
        message: "User ID and Course ID are required"
      });
    }

    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found"
      });
    }

    const existingEnrollment = await Enrollment.findOne({
      user: userId,
      course: courseId
    });

    if (existingEnrollment) {
      return res.status(409).json({
        success: false,
        message: "You are already enrolled in this course"
      });
    }

    const enrollment = await Enrollment.create({
      user: userId,
      course: courseId
    });

    res.status(201).json({
      success: true,
      message: "Enrolled successfully",
      enrollment
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Enrollment failed",
      error: error.message
    });
  }
};

// Get student's enrolled courses
const getMyCourses = async (req, res) => {
  try {
    const { userId } = req.params;

    const enrollments = await Enrollment.find({
      user: userId
    }).populate("course");

    const courses = enrollments
      .filter((item) => item.course)
      .map((item) => item.course);

    res.status(200).json({
      success: true,
      count: courses.length,
      courses
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch enrolled courses",
      error: error.message
    });
  }
};

module.exports = {
  enrollCourse,
  getMyCourses
};
