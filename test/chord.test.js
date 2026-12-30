import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/chord.js';

test('chord', () => {
  assert.equal(run(['C']), 'C E G');
  assert.equal(run(['Am']), 'A C E');
  assert.equal(run(['G7']), 'G B D F');
});

test('chord rejects bad input', () => {
  assert.throws(() => run(['Hm']));
});
