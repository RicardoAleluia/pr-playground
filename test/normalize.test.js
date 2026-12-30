import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/normalize.js';

test('normalize', () => {
  assert.equal(run(['10', '20', '15']), '0 1 0.5');
});

test('normalize rejects bad input', () => {
  assert.throws(() => run(['5', '5']));
});
