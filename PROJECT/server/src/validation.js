import { isDateString } from './utils.js';

export const COURSE_COLORS = ['violet', 'blue', 'rose', 'amber', 'teal'];
export const PRIORITIES = ['Low', 'Medium', 'High'];

export class InputError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}

function requiredText(value, label, max) {
  if (typeof value !== 'string' || !value.trim() || value.trim().length > max) {
    throw new InputError(`${label} must contain 1–${max} characters.`);
  }
  return value.trim();
}

export function validateCourse(input) {
  const code = requiredText(input.code, 'Course code', 20).toUpperCase();
  const name = requiredText(input.name, 'Course name', 80);
  if (!COURSE_COLORS.includes(input.color)) throw new InputError('Choose a valid course color.');
  return { code, name, color: input.color };
}
