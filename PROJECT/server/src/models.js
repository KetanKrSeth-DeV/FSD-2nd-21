import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema({
  _id: String,
  code: { type: String, required: true, maxlength: 20 },
  name: { type: String, required: true, maxlength: 80 },
  color: { type: String, enum: ['violet', 'blue', 'rose', 'amber', 'teal'], required: true },
}, { versionKey: false });

export const Course = mongoose.models.Course || mongoose.model('Course', courseSchema);

const assignmentSchema = new mongoose.Schema({
  _id: String,
  title: { type: String, required: true, maxlength: 120 },
  courseId: { type: String, required: true, index: true },
  dueDate: { type: String, required: true, index: true },
  priority: { type: String, enum: ['Low', 'Medium', 'High'], required: true },
  completed: { type: Boolean, default: false },
  notes: { type: String, maxlength: 2000, default: '' },
}, { versionKey: false });

export const Assignment = mongoose.models.Assignment || mongoose.model('Assignment', assignmentSchema);
