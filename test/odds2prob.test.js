import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/odds2prob.js';

test('odds2prob', () => {
  assert.equal(run(['3:1']), '0.75');
});

test('odds2prob rejects bad input', () => {
  assert.throws(() => run(['3']));
});
