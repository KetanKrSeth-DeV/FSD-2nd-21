import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ClipboardList, BookOpen, CalendarDays, ChevronUp, X } from 'lucide-react';
import { Brand } from './Brand.jsx';

const links = [
  { to: '/', label: 'Overview', icon: LayoutDashboard },
  { to: '/assignments', label: 'Assignments', icon: ClipboardList },
  { to: '/courses', label: 'Courses', icon: BookOpen },
  { to: '/calendar', label: 'Calendar', icon: CalendarDays },
];

export function Sidebar({ name, storageMode, open, onClose, onProfile }) {
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0]).join('').toUpperCase();
  return <>
    {open && <button className="sidebar-scrim" aria-label="Close navigation" onClick={onClose}/>}
    <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
      <div className="sidebar-brand"><Brand/><button className="mobile-close icon-button" onClick={onClose} aria-label="Close navigation"><X size={20}/></button></div>
      <div className="nav-caption">Workspace</div>
      <nav className="sidebar-nav" aria-label="Workspace navigation">
        {links.map(({ to, label, icon: Icon }) => <NavLink key={to} to={to} end={to === '/'}
          onClick={onClose} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <Icon size={20} strokeWidth={1.8}/><span>{label}</span>
        </NavLink>)}
      </nav>
      <button className="profile-button" onClick={onProfile}>
        <span className="avatar">{initials}</span>
        <span className="profile-copy"><strong>{name}</strong><small>{storageMode === 'demo' ? 'Demo · this device' : 'Student workspace'}</small></span>
        <ChevronUp size={16} className="profile-chevron"/>
      </button>
    </aside>
  </>;
}
