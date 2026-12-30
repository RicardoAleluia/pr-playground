import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/weight-on.js';

test('weight-on', () => {
  assert.equal(run(['moon', '80']), '13.22');
  assert.equal(run(['Mars', '100']), '37.93');
});

test('weight-on rejects bad input', () => {
  assert.throws(() => run(['pluto', '80']));
});
