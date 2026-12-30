import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/bezout.js';

test('bezout', () => {
  assert.equal(run(['240', '46']), '240*-9 + 46*47 = 2');
});

test('bezout rejects bad input', () => {
  assert.throws(() => run(['240']));
});
