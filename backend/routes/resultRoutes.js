const express = require('express');
const Result = require('../models/Result');
const Course = require('../models/Course');
const auth = require('../middleware/authMiddleware');

const router = express.Router();

// POST /results - instructor creates/updates a result
router.post('/', auth, async (req, res) => {
  try {
    if (req.user.role !== 'instructor' && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Forbidden' });
    }
    const { student, course, grade } = req.body;
    const courseDoc = await Course.findById(course);
    if (!courseDoc) return res.status(404).json({ message: 'Course not found' });
    if (req.user.role === 'instructor' && String(courseDoc.instructor) !== req.user.id) {
      return res.status(403).json({ message: 'Only the course instructor can publish results' });
    }
    const result = await Result.findOneAndUpdate(
      { student, course },
      { grade },
      { new: true, upsert: true, runValidators: true }
    );
    res.status(201).json(result);
  } catch (err) {
    res.status(400).json({ message: 'Create result failed', error: err.message });
  }
});

// GET /results - view results
router.get('/', auth, async (req, res) => {
  const filter = {};
  if (req.user.role === 'student') {
    filter.student = req.user.id;
  } else if (req.user.role === 'instructor') {
    // Instructors see results for their courses
    const courses = await Course.find({ instructor: req.user.id }).select('_id');
    filter.course = { $in: courses.map((c) => c._id) };
  }
  const results = await Result.find(filter)
    .populate('student', 'name email')
    .populate('course', 'title code');
  res.json(results);
});

module.exports = router;


