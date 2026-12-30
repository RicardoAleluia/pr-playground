import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/is-even.js';

test('is-even', () => {
  assert.equal(run(['10']), 'yes');
  assert.equal(run(['-3']), 'no');
});

test('is-even rejects bad input', () => {
  assert.throws(() => run(['1.5']));
});
