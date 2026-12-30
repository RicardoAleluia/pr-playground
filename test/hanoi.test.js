import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/hanoi.js';

test('hanoi', () => {
  assert.equal(run(['2']), 'A->B A->C B->C');
});

test('hanoi rejects bad input', () => {
  assert.throws(() => run(['11']));
});
