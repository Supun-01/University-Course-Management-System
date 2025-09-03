const express = require('express');
const Course = require('../models/Course');
const User = require('../models/User');
const auth = require('../middleware/authMiddleware');
const authorize = require('../middleware/roleMiddleware');

const router = express.Router();

// GET /courses - list all courses
router.get('/', auth, async (req, res) => {
  const courses = await Course.find().populate('instructor', 'name email');
  res.json(courses);
});

// POST /courses - create course (instructor or admin)
router.post('/', auth, authorize('instructor', 'admin'), async (req, res) => {
  try {
    const { title, code, description, credits, instructor } = req.body;
    const instructorId = instructor || req.user.id;
    const created = await Course.create({ title, code, description, credits, instructor: instructorId });
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ message: 'Create failed', error: err.message });
  }
});

// GET /courses/:id
router.get('/:id', auth, async (req, res) => {
  const course = await Course.findById(req.params.id).populate('instructor', 'name email').populate('students', 'name email');
  if (!course) return res.status(404).json({ message: 'Course not found' });
  res.json(course);
});

// PUT /courses/:id - update (owner instructor or admin)
router.put('/:id', auth, async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (!course) return res.status(404).json({ message: 'Course not found' });
  if (!(req.user.role === 'admin' || String(course.instructor) === req.user.id)) {
    return res.status(403).json({ message: 'Forbidden' });
  }
  Object.assign(course, req.body);
  await course.save();
  res.json(course);
});

// DELETE /courses/:id - delete (owner instructor or admin)
router.delete('/:id', auth, async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (!course) return res.status(404).json({ message: 'Course not found' });
  if (!(req.user.role === 'admin' || String(course.instructor) === req.user.id)) {
    return res.status(403).json({ message: 'Forbidden' });
  }
  await course.deleteOne();
  res.json({ message: 'Deleted' });
});

// POST /courses/register/:id - student registers
router.post('/register/:id', auth, authorize('student'), async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (!course) return res.status(404).json({ message: 'Course not found' });
  if (course.students.includes(req.user.id)) {
    return res.status(400).json({ message: 'Already registered' });
  }
  course.students.push(req.user.id);
  await course.save();
  await User.findByIdAndUpdate(req.user.id, { $addToSet: { enrolledCourses: course._id } });
  res.json({ message: 'Registered', courseId: course._id });
});

module.exports = router;


