import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/basename.js';

test('basename', () => {
  assert.equal(run(['/home/ana/notes.txt']), 'notes.txt');
  assert.equal(run(['C:\\docs\\cv.pdf']), 'cv.pdf');
});

test('basename rejects bad input', () => {
  assert.throws(() => run([]));
});
