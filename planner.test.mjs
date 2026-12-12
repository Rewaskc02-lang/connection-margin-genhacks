import test from 'node:test';
import assert from 'node:assert/strict';
import { analyze } from './planner.mjs';
const sample = { arrival: '18:10', departure: '18:26', fallback: '18:45', delay: '5', walk: '7', buffer: '3' };
test('computes tight transfer and safer fallback', () => {
  assert.deepEqual(analyze(sample), { scheduled: 16, required: 15, margin: 1, backupMargin: 20 });
  assert.equal(analyze({ ...sample, delay: '9' }).margin, -3);
});
test('validates same-day, overnight, and fallback order', () => {
  assert.ok(analyze({ ...sample, departure: '00:15' }).error);
  assert.equal(analyze({ ...sample, arrival: '23:55', departure: '00:15', fallback: '', overnight: true }).margin, 5);
  assert.ok(analyze({ ...sample, fallback: '18:24' }).error);
  assert.ok(analyze({ ...sample, walk: '3.5' }).error);
});
