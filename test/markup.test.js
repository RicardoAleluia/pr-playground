import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/markup.js';

test('markup', () => {
  assert.equal(run(['80', '25']), '100.00');
});

test('markup rejects bad input', () => {
  assert.throws(() => run(['80']));
});
