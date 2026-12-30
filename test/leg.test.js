import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/leg.js';

test('leg', () => {
  assert.equal(run(['13', '5']), '12');
});

test('leg rejects bad input', () => {
  assert.throws(() => run(['5', '13']));
});
