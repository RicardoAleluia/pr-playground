import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/mm2in.js';

test('mm2in', () => {
  assert.equal(run(['254']), '10');
});

test('mm2in rejects bad input', () => {
  assert.throws(() => run(['a']));
});
