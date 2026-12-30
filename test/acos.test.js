import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/acos.js';

test('acos', () => {
  assert.equal(run(['0.5']), '60');
});

test('acos rejects bad input', () => {
  assert.throws(() => run(['2']));
});
