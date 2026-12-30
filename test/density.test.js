import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/density.js';

test('density', () => {
  assert.equal(run(['10', '4']), '2.5');
});

test('density rejects bad input', () => {
  assert.throws(() => run(['10']));
});
