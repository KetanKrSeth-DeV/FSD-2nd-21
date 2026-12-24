import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

export function Modal({ title, description, onClose, busy, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return <dialog ref={ref} className="modal" onCancel={event => {
    event.preventDefault();
    if (!busy) onClose();
  }} onClick={event => {
    if (event.target === ref.current && !busy) onClose();
  }}>
    <div className="modal-inner">
      <div className="modal-heading"><div><h2>{title}</h2>{description && <p>{description}</p>}</div>
        <button className="icon-button" aria-label="Close dialog" onClick={onClose} disabled={busy}><X size={20}/></button>
      </div>
      {children}
    </div>
  </dialog>;
}
