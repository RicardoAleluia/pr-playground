import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/dew-point.js';

test('dew-point', () => {
  assert.equal(run(['25', '50']), '13.9');
  assert.equal(run(['20', '100']), '20.0');
});

test('dew-point rejects bad input', () => {
  assert.throws(() => run(['25', '0']));
});
