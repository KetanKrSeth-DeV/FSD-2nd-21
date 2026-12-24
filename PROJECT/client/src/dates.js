export function dateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function parseDate(key) {
  const [year, month, day] = key.split('-').map(Number);
  return new Date(year, month - 1, day, 12);
}

export function addDays(date, amount) {
  const result = new Date(date);
  result.setDate(result.getDate() + amount);
  return result;
}

export function formatDate(key, options = { month: 'short', day: 'numeric' }) {
  return new Intl.DateTimeFormat('en', options).format(parseDate(key));
}

export function weekBounds(now = new Date()) {
  const monday = addDays(now, -((now.getDay() + 6) % 7));
  return [dateKey(monday), dateKey(addDays(monday, 6))];
}

export function dueLabel(key, now = new Date()) {
  const today = dateKey(now);
  if (key === today) return 'Today';
  if (key === dateKey(addDays(now, 1))) return 'Tomorrow';
  return formatDate(key);
}
