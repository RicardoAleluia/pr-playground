import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/lcm.js';

test('lcm', () => {
  assert.equal(run(['4', '6', '10']), '60');
});

test('lcm rejects bad input', () => {
  assert.throws(() => run([]));
});
