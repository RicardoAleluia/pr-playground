import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/ordinal.js';

test('ordinal', () => {
  assert.equal(run(['1']), '1st');
  assert.equal(run(['12']), '12th');
  assert.equal(run(['23']), '23rd');
});

test('ordinal rejects bad input', () => {
  assert.throws(() => run(['0']));
});
