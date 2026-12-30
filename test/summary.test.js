import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/summary.js';

test('summary', () => {
  assert.equal(run(['4', '1', '7', '2']), 'count: 4\nmean: 3.5\nmedian: 3\nmin: 1\nmax: 7');
  assert.equal(run(['3', '1', '2']), 'count: 3\nmean: 2\nmedian: 2\nmin: 1\nmax: 3');
});

test('summary rejects bad input', () => {
  assert.throws(() => run(['a']));
});
