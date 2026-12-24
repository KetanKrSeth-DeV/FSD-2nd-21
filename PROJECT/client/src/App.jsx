import { useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Sidebar } from './components/Sidebar.jsx';
import { Topbar } from './components/Topbar.jsx';
import { AssignmentEditor } from './components/AssignmentEditor.jsx';
import { CourseEditor } from './components/CourseEditor.jsx';
import { ConfirmDialog } from './components/ConfirmDialog.jsx';
import { ProfileEditor } from './components/ProfileEditor.jsx';
import { Overview } from './pages/Overview.jsx';
import { Assignments } from './pages/Assignments.jsx';
import { Courses } from './pages/Courses.jsx';
import { Calendar } from './pages/Calendar.jsx';
import { useWorkspace } from './useWorkspace.js';
import { workspaceStats } from './derived.js';

const pageNames = { '/': 'Overview', '/assignments': 'Assignments', '/courses': 'Courses', '/calendar': 'Calendar' };

export default function App() {
  const workspace = useWorkspace();
  const { courses, assignments, storageMode, loading, error, reload, save, remove } = workspace;
  const location = useLocation();
  const [name, setName] = useState(() => localStorage.getItem('studylane-name') || 'Ketan Seth');
  const [menuOpen, setMenuOpen] = useState(false);
  const [modal, setModal] = useState(null);
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState('');
  const [notice, setNotice] = useState('');
  const open = (type, item, initialDate) => { setFormError(''); setModal({ type, item, initialDate }); setMenuOpen(false); };
  const close = () => { setModal(null); setFormError(''); };
  const notify = message => {
    setNotice(message);
    window.clearTimeout(window.studyLaneNoticeTimer);
    window.studyLaneNoticeTimer = window.setTimeout(() => setNotice(''), 3500);
  };

  async function handleSave(collection, values, id) {
    if (busy) return;
    setBusy(true); setFormError('');
    try { await save(collection, values, id); close(); notify(id ? 'Changes saved.' : 'Created successfully.'); }
    catch (err) { setFormError(err.message); }
    finally { setBusy(false); }
  }
  async function handleDelete() {
    if (busy || !modal) return;
    setBusy(true); setFormError('');
    try { await remove(modal.type === 'deleteCourse' ? 'courses' : 'assignments', modal.item._id); close(); notify('Deleted successfully.'); }
    catch (err) { setFormError(err.message); }
    finally { setBusy(false); }
  }
  async function toggle(item) {
    if (busy) return;
    setBusy(true);
    try { await save('assignments', { completed: !item.completed }, item._id); notify(item.completed ? 'Assignment reopened.' : 'Assignment completed.'); }
    catch (err) { notify(err.message); }
    finally { setBusy(false); }
  }
  const assignmentProps = {
    courses, assignments, busy, onCreate: date => open('assignment', null, date),
    onEdit: item => open('assignment', item), onToggle: toggle,
  };
  const stats = workspaceStats(assignments);
  return <div className="app-shell">
    <Sidebar name={name} storageMode={storageMode} open={menuOpen} onClose={() => setMenuOpen(false)} onProfile={() => open('profile')}/>
    <div className="main-shell">
      <Topbar page={pageNames[location.pathname] || 'Workspace'} upcoming={stats.upcoming}
        onMenu={() => setMenuOpen(true)} onAssignment={item => open('assignment', item)}/>
      <main className="main-content">
        {loading ? <div className="state-panel">Loading your workspace…</div> : error
          ? <div className="state-panel"><p>{error}</p><button className="button primary" onClick={reload}>Try again</button></div>
          : <Routes>
            <Route path="/" element={<Overview {...assignmentProps}/>}/>
            <Route path="/assignments" element={<Assignments {...assignmentProps}/>}/>
            <Route path="/calendar" element={<Calendar {...assignmentProps}/>}/>
            <Route path="/courses" element={<Courses courses={courses} assignments={assignments} onCreate={() => open('course')}
              onEdit={item => open('course', item)} onDelete={item => open('deleteCourse', item)}/>}/>
            <Route path="*" element={<Navigate to="/" replace/>}/>
          </Routes>}
      </main>
    </div>
    {modal?.type === 'assignment' && <AssignmentEditor key={modal.item?._id || 'new-assignment'} item={modal.item} courses={courses}
      initialDate={modal.initialDate} onClose={close} onSave={(values, id) => handleSave('assignments', values, id)}
      onDelete={item => open('deleteAssignment', item)} onCreateCourse={() => open('course')} busy={busy} error={formError}/>}
    {modal?.type === 'course' && <CourseEditor key={modal.item?._id || 'new-course'} item={modal.item} onClose={close}
      onSave={(values, id) => handleSave('courses', values, id)} busy={busy} error={formError}/>}
    {(modal?.type === 'deleteCourse' || modal?.type === 'deleteAssignment') && <ConfirmDialog
      title={modal.type === 'deleteCourse' ? 'Delete course?' : 'Delete assignment?'}
      message={`“${modal.item.name || modal.item.title}” will be removed from the workspace.`}
      onClose={close} onConfirm={handleDelete} busy={busy} error={formError}/>}
    {modal?.type === 'profile' && <ProfileEditor name={name} onClose={close} onSave={value => {
      localStorage.setItem('studylane-name', value); setName(value); close(); notify('Profile saved.');
    }}/>}
    {notice && <div className="toast" role="status">{notice}</div>}
  </div>;
}
