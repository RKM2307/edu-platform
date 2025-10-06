import Course from "../models/Course.js";

// Get all courses
export const getCourses = async (req, res) => {
  const courses = await Course.find();
  res.json(courses);
};

// Get single course
export const getCourseById = async (req, res) => {
  const course = await Course.findById(req.params.id);
  res.json(course);
};

// Add new course
export const createCourse = async (req, res) => {
  const course = new Course(req.body);
  await course.save();
  res.json(course);
};
