import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sepia.js';

test('sepia', () => {
  assert.equal(run(['#ffffff']), '#ffffef');
  assert.equal(run(['#000000']), '#000000');
});

test('sepia rejects bad input', () => {
  assert.throws(() => run(['red']));
});
