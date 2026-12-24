import { TrendingUp } from 'lucide-react';
import { weekBounds, formatDate } from '../dates.js';

export function WeeklyProgress({ stats }) {
  const [start, end] = weekBounds();
  return <section className="panel progress-panel">
    <div className="panel-heading"><div><h2>Weekly progress</h2><p>{formatDate(start)} – {formatDate(end)}</p></div>
      <span className="subtle-icon"><TrendingUp size={18}/></span></div>
    <div className="progress-ring" style={{ '--progress': `${stats.weekPercent}%` }}>
      <div className="ring-center"><strong>{stats.weekPercent}%</strong><span>Complete</span></div>
    </div>
    <div className="progress-legend">
      <span><i className="legend-done"/>Completed <b>{stats.weekDone}</b></span>
      <span><i className="legend-left"/>Remaining <b>{stats.weekTotal - stats.weekDone}</b></span>
    </div>
  </section>;
}
