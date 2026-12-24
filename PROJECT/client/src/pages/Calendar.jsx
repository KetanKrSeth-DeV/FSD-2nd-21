import { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { addDays, dateKey, formatDate } from '../dates.js';
import { courseLookup } from '../derived.js';
import { PageHeading } from '../components/PageHeading.jsx';
import { AssignmentRow } from '../components/AssignmentRow.jsx';

const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function Calendar({ courses, assignments, onCreate, onEdit, onToggle, busy }) {
  const today = dateKey();
  const [month, setMonth] = useState(() => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), 1, 12); });
  const [selected, setSelected] = useState(today);
  const first = addDays(month, -((month.getDay() + 6) % 7));
  const dayCount = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const cells = Math.ceil((((month.getDay() + 6) % 7) + dayCount) / 7) * 7;
  const lookup = courseLookup(courses);
  const move = amount => setMonth(new Date(month.getFullYear(), month.getMonth() + amount, 1, 12));
  const selectedItems = assignments.filter(a => a.dueDate === selected);
  return <div className="page-stack">
    <PageHeading title="Calendar" description="See your deadlines across the month.">
      <button className="button primary" onClick={() => onCreate(selected)}><Plus size={18}/> New assignment</button>
    </PageHeading>
    <section className="panel calendar-panel">
      <div className="calendar-toolbar">
        <h2>{new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' }).format(month)}</h2>
        <div className="card-actions">
          <button className="button secondary small" onClick={() => {
            const d = new Date(); setMonth(new Date(d.getFullYear(), d.getMonth(), 1, 12)); setSelected(dateKey(d));
          }}>Today</button>
          <button className="icon-button" aria-label="Previous month" onClick={() => move(-1)}><ChevronLeft size={20}/></button>
          <button className="icon-button" aria-label="Next month" onClick={() => move(1)}><ChevronRight size={20}/></button>
        </div>
      </div>
      <div className="calendar-grid">
        {weekdays.map(day => <div className="weekday" key={day}>{day}</div>)}
        {Array.from({ length: cells }, (_, i) => {
          const day = addDays(first, i), key = dateKey(day);
          const items = assignments.filter(a => a.dueDate === key);
          return <div key={key} className={`calendar-cell ${day.getMonth() !== month.getMonth() ? 'outside' : ''} ${selected === key ? 'selected-day' : ''}`}>
            <button className={`day-number ${key === today ? 'today' : ''}`} onClick={() => setSelected(key)}>{day.getDate()}</button>
            {items.slice(0, 2).map(a => <button key={a._id} className={`calendar-event tone-${lookup[a.courseId]?.color || 'violet'}`} onClick={() => onEdit(a)}>{a.title}</button>)}
            {items.length > 2 && <button className="more-events" onClick={() => setSelected(key)}>+{items.length - 2} more</button>}
          </div>;
        })}
      </div>
    </section>
    <section className="panel list-panel">
      <div className="panel-heading"><div><h2>{formatDate(selected, { weekday: 'long', month: 'long', day: 'numeric' })}</h2><p>Assignments due on this day.</p></div></div>
      <div className="row-list">
        {selectedItems.map(item => <AssignmentRow key={item._id} item={item} course={lookup[item.courseId]} onEdit={onEdit} onToggle={onToggle} busy={busy}/>)}
        {!selectedItems.length && <p className="empty-inline">No deadlines on this day.</p>}
      </div>
    </section>
  </div>;
}
