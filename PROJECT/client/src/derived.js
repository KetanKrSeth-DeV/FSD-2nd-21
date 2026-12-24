import { dateKey, weekBounds } from './dates.js';

export function byDueDate(a, b) {
  return a.dueDate.localeCompare(b.dueDate) || a.title.localeCompare(b.title);
}

export function workspaceStats(assignments, now = new Date()) {
  const [start, end] = weekBounds(now);
  const week = assignments.filter(a => a.dueDate >= start && a.dueDate <= end);
  const done = week.filter(a => a.completed).length;
  const open = assignments.filter(a => !a.completed);
  return {
    open: open.length,
    completed: assignments.length - open.length,
    weekTotal: week.length,
    weekDone: done,
    weekPercent: week.length ? Math.round(done / week.length * 100) : 0,
    overdue: open.filter(a => a.dueDate < dateKey(now)).length,
    upcoming: [...open].sort(byDueDate),
  };
}

export function courseLookup(courses) {
  return Object.fromEntries(courses.map(course => [course._id, course]));
}
