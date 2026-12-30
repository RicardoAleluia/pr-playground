import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/prime-count.js';

test('prime-count', () => {
  assert.equal(run(['100']), '25');
  assert.equal(run(['1']), '0');
});

test('prime-count rejects bad input', () => {
  assert.throws(() => run(['0']));
});
