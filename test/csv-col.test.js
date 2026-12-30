import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/csv-col.js';

test('csv-col', () => {
  assert.equal(run(['city', 'name,city\nAna,Porto']), 'city\nPorto');
  assert.equal(run(['1', 'name,city\nAna,Porto']), 'name\nAna');
});

test('csv-col rejects bad input', () => {
  assert.throws(() => run(['x', 'a,b']));
});
