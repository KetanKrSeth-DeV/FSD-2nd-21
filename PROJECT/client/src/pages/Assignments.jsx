import { useSearchParams } from 'react-router-dom';
import { Plus, Search } from 'lucide-react';
import { PageHeading } from '../components/PageHeading.jsx';
import { AssignmentRow } from '../components/AssignmentRow.jsx';
import { byDueDate, courseLookup } from '../derived.js';

export function Assignments({ courses, assignments, onCreate, onEdit, onToggle, busy }) {
  const [params, setParams] = useSearchParams();
  const query = params.get('q') || '';
  const status = params.get('status') || 'all';
  const courseId = params.get('course') || 'all';
  function change(key, value) {
    const next = new URLSearchParams(params);
    if (!value || value === 'all') next.delete(key); else next.set(key, value);
    setParams(next, { replace: true });
  }
  const lookup = courseLookup(courses);
  const visible = assignments.filter(item => {
    const matchesStatus = status === 'all' || (status === 'completed' ? item.completed : !item.completed);
    const matchesCourse = courseId === 'all' || item.courseId === courseId;
    const matchesText = `${item.title} ${lookup[item.courseId]?.name || ''}`.toLowerCase().includes(query.toLowerCase().trim());
    return matchesStatus && matchesCourse && matchesText;
  }).sort(byDueDate);
  return <div className="page-stack">
    <PageHeading title="Assignments" description="Manage your coursework and track every deadline.">
      <button className="button primary" onClick={onCreate}><Plus size={18}/> New assignment</button>
    </PageHeading>
    <section className="panel list-panel">
      <div className="filter-bar">
        <label className="search-field"><Search size={18}/><input placeholder="Search assignments" value={query} onChange={e => change('q', e.target.value)}/></label>
        <select aria-label="Filter by course" value={courseId} onChange={e => change('course', e.target.value)}>
          <option value="all">All courses</option>
          {courses.map(course => <option value={course._id} key={course._id}>{course.code} · {course.name}</option>)}
        </select>
      </div>
      <div className="status-tabs" aria-label="Assignment status">
        {[['all', 'All'], ['open', 'Open'], ['completed', 'Completed']].map(([value, label]) =>
          <button key={value} className={status === value ? 'selected' : ''} onClick={() => change('status', value)}>{label}</button>)}
      </div>
      <div className="row-list">
        {visible.map(item => <AssignmentRow key={item._id} item={item} course={lookup[item.courseId]} onEdit={onEdit} onToggle={onToggle} busy={busy}/>)}
        {!visible.length && <p className="empty-inline">No assignments match these filters.</p>}
      </div>
    </section>
  </div>;
}
