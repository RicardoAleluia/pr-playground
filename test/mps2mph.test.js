import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/mps2mph.js';

test('mps2mph', () => {
  assert.equal(run(['10']), '22.3694');
});

test('mps2mph rejects bad input', () => {
  assert.throws(() => run(['a']));
});
