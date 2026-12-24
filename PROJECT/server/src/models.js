import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema({
  _id: String,
  code: { type: String, required: true, maxlength: 20 },
  name: { type: String, required: true, maxlength: 80 },
  color: { type: String, enum: ['violet', 'blue', 'rose', 'amber', 'teal'], required: true },
}, { versionKey: false });

export const Course = mongoose.models.Course || mongoose.model('Course', courseSchema);
