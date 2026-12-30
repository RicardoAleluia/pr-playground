import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/percentile.js';

test('percentile', () => {
  assert.equal(run(['50', '1', '2', '3', '4']), '2.5');
  assert.equal(run(['90', '10', '20', '30', '40', '50']), '46');
});

test('percentile rejects bad input', () => {
  assert.throws(() => run(['101', '1', '2']));
  assert.throws(() => run(['50']));
});
