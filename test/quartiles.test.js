import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/quartiles.js';

test('quartiles', () => {
  assert.equal(run(['1', '2', '3', '4', '5']), '2 3 4');
});

test('quartiles rejects bad input', () => {
  assert.throws(() => run(['a']));
});
