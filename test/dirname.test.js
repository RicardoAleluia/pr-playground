import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/dirname.js';

test('dirname', () => {
  assert.equal(run(['/home/ana/notes.txt']), '/home/ana');
  assert.equal(run(['notes.txt']), '.');
  assert.equal(run(['/notes.txt']), '/');
});

test('dirname rejects bad input', () => {
  assert.throws(() => run([]));
});
