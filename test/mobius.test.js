import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/mobius.js';

test('mobius', () => {
  assert.equal(run(['30']), '-1');
  assert.equal(run(['12']), '0');
  assert.equal(run(['6']), '1');
});

test('mobius rejects bad input', () => {
  assert.throws(() => run(['0']));
});
