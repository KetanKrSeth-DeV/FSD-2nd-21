import { Check, Pencil } from 'lucide-react';
import { dueLabel, dateKey } from '../dates.js';
import { CourseLabel, PriorityLabel } from './Labels.jsx';

export function AssignmentRow({ item, course, onEdit, onToggle, busy = false }) {
  const overdue = !item.completed && item.dueDate < dateKey();
  return <div className={`assignment-row ${item.completed ? 'is-complete' : ''}`}>
    <button className="check-button" aria-label={item.completed ? 'Mark as open' : 'Mark as completed'}
      disabled={busy} onClick={() => onToggle(item)}>{item.completed && <Check size={15} strokeWidth={3}/>}</button>
    <div className="assignment-copy">
      <button className="text-button assignment-title" onClick={() => onEdit(item)}>{item.title}</button>
      <div className="assignment-meta"><CourseLabel course={course}/><span className={overdue ? 'overdue-text' : ''}>
        {overdue ? 'Overdue · ' : 'Due '}{dueLabel(item.dueDate)}
      </span></div>
    </div>
    <PriorityLabel priority={item.priority}/>
    <button className="row-edit icon-button" aria-label={`Edit ${item.title}`} onClick={() => onEdit(item)}><Pencil size={16}/></button>
  </div>;
}
