import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/covariance.js';

test('covariance', () => {
  assert.equal(run(['1,2,3', '2,4,6']), '1.3333');
});

test('covariance rejects bad input', () => {
  assert.throws(() => run(['1,2', '1']));
});
