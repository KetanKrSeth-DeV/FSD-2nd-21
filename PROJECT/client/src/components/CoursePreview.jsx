import { BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

export function CoursePreview({ course, assignments }) {
  const open = assignments.filter(a => a.courseId === course._id && !a.completed).length;
  return <Link className={`course-preview tone-${course.color}`} to={`/assignments?course=${encodeURIComponent(course._id)}`}>
    <span className="course-preview-icon"><BookOpen size={19}/></span>
    <span className="course-preview-code">{course.code}</span>
    <strong>{course.name}</strong>
    <small>{open} open {open === 1 ? 'assignment' : 'assignments'}</small>
  </Link>;
}
