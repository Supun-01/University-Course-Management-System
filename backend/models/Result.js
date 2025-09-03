const mongoose = require('mongoose');

const ResultSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
    grade: { type: String, required: true },
  },
  { timestamps: true }
);

ResultSchema.index({ student: 1, course: 1 }, { unique: true });

module.exports = mongoose.model('Result', ResultSchema);


