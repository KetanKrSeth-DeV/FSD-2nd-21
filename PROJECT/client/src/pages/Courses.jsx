import { BookOpen, Pencil, Plus, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeading } from '../components/PageHeading.jsx';

export function Courses({ courses, assignments, onCreate, onEdit, onDelete }) {
  return <div className="page-stack">
    <PageHeading title="Courses" description="Your subjects and their current workload.">
      <button className="button primary" onClick={onCreate}><Plus size={18}/> New course</button>
    </PageHeading>
    <div className="course-management-grid">
      {courses.map(course => {
        const related = assignments.filter(a => a.courseId === course._id);
        const done = related.filter(a => a.completed).length;
        const percent = related.length ? Math.round(done / related.length * 100) : 0;
        return <article key={course._id} className={`panel course-card tone-${course.color}`}>
          <div className="course-card-top"><span className="course-preview-icon"><BookOpen size={22}/></span>
            <div className="card-actions">
              <button className="icon-button" aria-label={`Edit ${course.name}`} onClick={() => onEdit(course)}><Pencil size={16}/></button>
              <button className="icon-button" aria-label={`Delete ${course.name}`} onClick={() => onDelete(course)}><Trash2 size={16}/></button>
            </div>
          </div>
          <span className="course-preview-code">{course.code}</span><h2>{course.name}</h2>
          <div className="course-progress-label"><span>Completion</span><b>{done} / {related.length}</b></div>
          <div className="linear-progress"><i style={{ width: `${percent}%` }}/></div>
          <Link className="inline-link" to={`/assignments?course=${encodeURIComponent(course._id)}`}>View assignments →</Link>
        </article>;
      })}
    </div>
    {!courses.length && <p className="empty-inline">No courses yet. Create your first course to get started.</p>}
  </div>;
}
