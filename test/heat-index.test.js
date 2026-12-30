import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/heat-index.js';

test('heat-index', () => {
  assert.equal(run(['32', '70']), '40.4');
});

test('heat-index rejects bad input', () => {
  assert.throws(() => run(['20', '50']));
});
