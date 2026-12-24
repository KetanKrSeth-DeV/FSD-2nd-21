export function CourseLabel({ course }) {
  return <span className={`course-label tone-${course?.color || 'violet'}`}>
    <i/>{course?.code || 'Unknown course'}
  </span>;
}

export function PriorityLabel({ priority }) {
  return <span className={`priority priority-${priority.toLowerCase()}`}>
    <i/>{priority}
  </span>;
}
