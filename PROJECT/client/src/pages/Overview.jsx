import { Link } from 'react-router-dom';
import { ClipboardList, BookOpen, CircleCheck, ArrowRight } from 'lucide-react';
import { WelcomeBanner } from '../components/WelcomeBanner.jsx';
import { MetricCard } from '../components/MetricCard.jsx';
import { AssignmentRow } from '../components/AssignmentRow.jsx';
import { WeeklyProgress } from '../components/WeeklyProgress.jsx';
import { courseLookup, workspaceStats } from '../derived.js';
import { CoursePreview } from '../components/CoursePreview.jsx';

export function Overview({ courses, assignments, onCreate, onEdit, onToggle, busy }) {
  const stats = workspaceStats(assignments);
  const lookup = courseLookup(courses);
  return <div className="page-stack">
    <WelcomeBanner onCreate={onCreate}/>
    <div className="metrics-grid">
      <MetricCard icon={ClipboardList} tone="violet" label="Open assignments" value={stats.open} caption="to do"/>
      <MetricCard icon={BookOpen} tone="blue" label="Active courses" value={courses.length} caption="courses"/>
      <MetricCard icon={CircleCheck} tone="teal" label="Completed" value={stats.completed} caption="assignments"/>
    </div>
    <div className="overview-grid">
      <section className="panel upcoming-panel">
        <div className="panel-heading"><div><h2>Upcoming assignments</h2><p>Your next deadlines, in order.</p></div>
          <Link className="inline-link" to="/assignments">View all <ArrowRight size={15}/></Link></div>
        <div className="row-list">
          {stats.upcoming.slice(0, 4).map(item => <AssignmentRow key={item._id} item={item} course={lookup[item.courseId]}
            onEdit={onEdit} onToggle={onToggle} busy={busy}/>)}
          {!stats.upcoming.length && <p className="empty-inline">No open assignments. Add one to get started.</p>}
        </div>
      </section>
      <WeeklyProgress stats={stats}/>
    </div>
    <section>
      <div className="section-heading"><div><h2>Your courses</h2><p>A quick look at your course workload.</p></div>
        <Link className="inline-link" to="/courses">All courses <ArrowRight size={15}/></Link></div>
      <div className="course-grid">{courses.map(course => <CoursePreview key={course._id} course={course} assignments={assignments}/>)}</div>
      {!courses.length && <p className="empty-inline">Add a course to organize your assignments.</p>}
    </section>
  </div>;
}
