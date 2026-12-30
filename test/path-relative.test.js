import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/path-relative.js';

test('path-relative', () => {
  assert.equal(run(['/a/b/c', '/a/d']), '../../d');
  assert.equal(run(['/a', '/a']), '.');
});

test('path-relative rejects bad input', () => {
  assert.throws(() => run(['a', 'b']));
});
