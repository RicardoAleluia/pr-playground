import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/transpose-key.js';

test('transpose-key', () => {
  assert.equal(run(['2', 'C', 'Am', 'F', 'G7']), 'D Bm G A7');
  assert.equal(run(['-1', 'C', 'Bb']), 'B A');
});

test('transpose-key rejects bad input', () => {
  assert.throws(() => run(['2']));
  assert.throws(() => run(['2', 'H']));
});
