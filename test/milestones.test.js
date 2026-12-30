import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/milestones.js';

test('milestones', () => {
  assert.equal(run(['1970-01-01']), '5000: 1983-09-10\n10000: 1997-05-19\n15000: 2011-01-26\n20000: 2024-10-04\n25000: 2038-06-13\n30000: 2052-02-20');
});

test('milestones rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
