import { Modal } from './Modal.jsx';

export function ConfirmDialog({ title, message, onClose, onConfirm, busy, error }) {
  return <Modal title={title} description={message} onClose={onClose} busy={busy}>
    {error && <p className="form-error" role="alert">{error}</p>}
    <div className="modal-actions"><span className="spacer"/>
      <button className="button secondary" onClick={onClose} disabled={busy}>Cancel</button>
      <button className="button danger" onClick={onConfirm} disabled={busy}>{busy ? 'Deleting…' : 'Delete'}</button>
    </div>
  </Modal>;
}
