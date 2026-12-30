import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/path-join.js';

test('path-join', () => {
  assert.equal(run(['/home', 'ana', '../rui', 'notes.txt']), '/home/rui/notes.txt');
});

test('path-join rejects bad input', () => {
  assert.throws(() => run([]));
});
