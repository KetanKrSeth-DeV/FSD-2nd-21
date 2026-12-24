import { useState } from 'react';
import { Modal } from './Modal.jsx';

export function ProfileEditor({ name, onClose, onSave }) {
  const [value, setValue] = useState(name);
  return <Modal title="Workspace profile" description="Choose how your name appears on this device." onClose={onClose}>
    <form className="editor-form" onSubmit={e => { e.preventDefault(); if (value.trim()) onSave(value.trim()); }}>
      <label>Display name<input required maxLength={40} value={value} onChange={e => setValue(e.target.value)} autoFocus/></label>
      <div className="modal-actions"><span className="spacer"/><button type="button" className="button secondary" onClick={onClose}>Cancel</button>
        <button className="button primary">Save profile</button></div>
    </form>
  </Modal>;
}
