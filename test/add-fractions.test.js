import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/add-fractions.js';

test('add-fractions', () => {
  assert.equal(run(['1/2', '1/3']), '5/6');
  assert.equal(run(['1/2', '1/2']), '1');
});

test('add-fractions rejects bad input', () => {
  assert.throws(() => run(['1/0']));
  assert.throws(() => run(['a']));
});
