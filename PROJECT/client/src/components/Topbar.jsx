import { Bell, Menu, CalendarDays, ArrowUpRight } from 'lucide-react';
import { dueLabel } from '../dates.js';

export function Topbar({ page, upcoming, onMenu, onAssignment }) {
  const date = new Intl.DateTimeFormat('en', { weekday: 'short', month: 'short', day: 'numeric' }).format(new Date());
  return <header className="topbar">
    <div className="topbar-left">
      <button className="menu-toggle icon-button" aria-label="Open navigation" onClick={onMenu}><Menu size={21}/></button>
      <div className="breadcrumb"><span>Workspace</span><span className="crumb-divider">/</span><strong>{page}</strong></div>
    </div>
    <div className="topbar-actions">
      <span className="date-pill"><CalendarDays size={16}/>{date}</span>
      <details className="deadline-menu">
        <summary className="icon-button bell-button" aria-label="Upcoming deadlines"><Bell size={19}/>{upcoming.length > 0 && <i/>}</summary>
        <div className="deadline-popover">
          <strong>Upcoming deadlines</strong>
          {upcoming.length ? upcoming.slice(0, 4).map(item => <button key={item._id} onClick={event => {
            event.currentTarget.closest('details').open = false;
            onAssignment(item);
          }}><span><b>{item.title}</b><small>{dueLabel(item.dueDate)}</small></span><ArrowUpRight size={15}/></button>)
            : <p>No open deadlines.</p>}
        </div>
      </details>
    </div>
  </header>;
}
