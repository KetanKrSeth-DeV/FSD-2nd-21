import test from 'node:test';
import assert from 'node:assert/strict';
import { dateKey, parseDate, weekBounds, dueLabel } from '../src/dates.js';
import { workspaceStats, courseLookup } from '../src/derived.js';

test('calendar helpers use local dates and Monday-based weeks', () => {
  const thursday = new Date(2026, 11, 24, 12);
  assert.equal(dateKey(parseDate('2026-12-24')), '2026-12-24');
  assert.deepEqual(weekBounds(thursday), ['2026-12-21', '2026-12-27']);
  assert.equal(dueLabel('2026-12-25', thursday), 'Tomorrow');
});

test('workspace statistics count weekly completion and overdue work', () => {
  const items = [
    { title: 'A', dueDate: '2026-12-22', completed: true },
    { title: 'B', dueDate: '2026-12-23', completed: false },
    { title: 'C', dueDate: '2026-12-28', completed: false },
  ];
  const stats = workspaceStats(items, new Date(2026, 11, 24, 12));
  assert.equal(stats.weekPercent, 50);
  assert.equal(stats.overdue, 1);
  assert.equal(stats.open, 2);
  assert.deepEqual(stats.upcoming.map(a => a.title), ['B', 'C']);
  assert.equal(courseLookup([{ _id: 'c1', code: 'CS' }]).c1.code, 'CS');
});
