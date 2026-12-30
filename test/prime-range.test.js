import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/prime-range.js';

test('prime-range', () => {
  assert.equal(run(['90', '110']), '97 101 103 107 109');
  assert.equal(run(['24', '28']), 'none');
});

test('prime-range rejects bad input', () => {
  assert.throws(() => run(['10', '5']));
});
