import { useState } from 'react';
import { Modal } from './Modal.jsx';
import { Check } from 'lucide-react';

const colors = ['violet', 'blue', 'rose', 'amber', 'teal'];

export function CourseEditor({ item, onClose, onSave, busy, error }) {
  const [form, setForm] = useState(() => item ? { ...item } : { code: '', name: '', color: 'violet' });
  const set = (key, value) => setForm(prev => ({ ...prev, [key]: value }));
  return <Modal title={item ? 'Edit course' : 'New course'} description="Give your course a name, code and color." onClose={onClose} busy={busy}>
    <form className="editor-form" onSubmit={e => { e.preventDefault(); onSave(form, item?._id); }}>
      <label>Course code<input required maxLength={20} value={form.code} onChange={e => set('code', e.target.value)} placeholder="e.g. CS 301" autoFocus/></label>
      <label>Course name<input required maxLength={80} value={form.name} onChange={e => set('name', e.target.value)} placeholder="e.g. Web Engineering"/></label>
      <fieldset className="color-picker"><legend>Course color</legend>
        {colors.map(color => <button type="button" key={color} className={`color-option tone-${color}`}
          aria-label={color} aria-pressed={form.color === color} onClick={() => set('color', color)}>{form.color === color && <Check size={17}/>}</button>)}
      </fieldset>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="modal-actions"><span className="spacer"/><button type="button" className="button secondary" onClick={onClose} disabled={busy}>Cancel</button>
        <button className="button primary" disabled={busy}>{busy ? 'Saving…' : 'Save course'}</button></div>
    </form>
  </Modal>;
}
