import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/pressure.js';

test('pressure', () => {
  assert.equal(run(['100', '4']), '25');
});

test('pressure rejects bad input', () => {
  assert.throws(() => run(['100']));
});
