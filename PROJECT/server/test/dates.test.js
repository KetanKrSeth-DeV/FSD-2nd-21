import test from 'node:test';
import assert from 'node:assert/strict';
import { dateOffset, isDateString } from '../src/utils.js';
import { createSeed } from '../src/seed.js';

test('date validation rejects nonexistent calendar days', () => {
  assert.equal(isDateString('2028-02-29'), true);
  assert.equal(isDateString('2027-02-29'), false);
  assert.equal(isDateString('2027-13-01'), false);
  assert.equal(isDateString('12/24/2026'), false);
  assert.equal(isDateString(null), false);
});

test('sample deadlines follow the provided date across month boundaries', () => {
  const now = new Date('2026-12-30T12:00:00Z');
  assert.equal(dateOffset(2, now), '2027-01-01');
  const { assignments } = createSeed(now);
  assert.equal(assignments.find(a => a._id === 'a2').dueDate, '2027-01-01');
  assert.equal(now.toISOString(), '2026-12-30T12:00:00.000Z');
});
