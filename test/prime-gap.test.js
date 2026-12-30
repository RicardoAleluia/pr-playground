import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/prime-gap.js';

test('prime-gap', () => {
  assert.equal(run(['25']), '6 (23 to 29)');
});

test('prime-gap rejects bad input', () => {
  assert.throws(() => run(['2']));
});
