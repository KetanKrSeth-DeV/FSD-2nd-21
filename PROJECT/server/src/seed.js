import { dateOffset } from './utils.js';

export function createSeed(now = new Date()) {
  const courses = [
    { _id: 'course-web', code: 'CS 301', name: 'Web Engineering', color: 'violet' },
    { _id: 'course-db', code: 'CS 302', name: 'Database Systems', color: 'blue' },
    { _id: 'course-design', code: 'DES 210', name: 'Interaction Design', color: 'rose' },
    { _id: 'course-math', code: 'MAT 204', name: 'Discrete Mathematics', color: 'amber' },
  ];
  const rows = [
    ['a1', 'Build a REST API', 'course-web', 1, 'High', false, 'Implement the endpoints and document the response formats.'],
    ['a2', 'Database normalization lab', 'course-db', 2, 'Medium', false, 'Normalize the provided schema to third normal form.'],
    ['a3', 'Prototype usability review', 'course-design', 3, 'High', false, 'Summarize findings from the prototype review.'],
    ['a4', 'Graph theory problem set', 'course-math', 5, 'Low', false, 'Complete exercises on trees and graph traversal.'],
    ['a5', 'React component exercise', 'course-web', -2, 'Medium', true, 'Submit the reusable component exercise.'],
    ['a6', 'SQL query practice', 'course-db', -1, 'Low', true, 'Practice joins and aggregation.'],
    ['a7', 'Wireframe study', 'course-design', 7, 'Medium', false, 'Prepare low-fidelity wireframes.'],
  ];
  const assignments = rows.map(([id, title, courseId, offset, priority, completed, notes]) => ({
    _id: id, title, courseId, dueDate: dateOffset(offset, now), priority, completed, notes,
  }));
  return { courses, assignments };
}
