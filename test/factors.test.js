import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/factors.js';

test('factors', () => {
  assert.equal(run(['360']), '2 2 2 3 3 5');
  assert.equal(run(['13']), '13');
});

test('factors rejects bad input', () => {
  assert.throws(() => run(['0']));
});
