import { useState } from 'react';
import { Modal } from './Modal.jsx';
import { dateKey } from '../dates.js';

export function AssignmentEditor({ item, courses, initialDate, onClose, onSave, onDelete, onCreateCourse, busy, error }) {
  const [form, setForm] = useState(() => item ? { ...item } : {
    title: '', courseId: courses[0]?._id || '', dueDate: initialDate || dateKey(),
    priority: 'Medium', completed: false, notes: '',
  });
  const set = (key, value) => setForm(prev => ({ ...prev, [key]: value }));
  return <Modal title={item ? 'Edit assignment' : 'New assignment'} description="Keep the details of your coursework in one place." onClose={onClose} busy={busy}>
    <form className="editor-form" onSubmit={e => { e.preventDefault(); onSave(form, item?._id); }}>
      <label>Assignment title<input required maxLength={120} value={form.title} onChange={e => set('title', e.target.value)} placeholder="e.g. Research essay" autoFocus/></label>
      <label>Course<select required value={form.courseId} onChange={e => set('courseId', e.target.value)}>
        <option value="" disabled>Select a course</option>
        {courses.map(c => <option key={c._id} value={c._id}>{c.code} · {c.name}</option>)}
      </select></label>
      {!courses.length && <button type="button" className="inline-link" onClick={onCreateCourse}>Create a course first →</button>}
      <div className="form-columns">
        <label>Due date<input type="date" required value={form.dueDate} onChange={e => set('dueDate', e.target.value)}/></label>
        <label>Priority<select value={form.priority} onChange={e => set('priority', e.target.value)}>
          {['Low', 'Medium', 'High'].map(p => <option key={p}>{p}</option>)}
        </select></label>
      </div>
      <label>Notes<textarea maxLength={2000} rows={3} value={form.notes} onChange={e => set('notes', e.target.value)} placeholder="Add instructions or reminders"/></label>
      <label className="checkbox-label"><input type="checkbox" checked={form.completed} onChange={e => set('completed', e.target.checked)}/> Completed</label>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="modal-actions">
        {item && <button type="button" className="button danger-quiet" onClick={() => onDelete(item)} disabled={busy}>Delete</button>}
        <span className="spacer"/><button type="button" className="button secondary" onClick={onClose} disabled={busy}>Cancel</button>
        <button className="button primary" disabled={busy || !courses.length}>{busy ? 'Saving…' : 'Save assignment'}</button>
      </div>
    </form>
  </Modal>;
}
