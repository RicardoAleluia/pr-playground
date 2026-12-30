import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/cbrt.js';

test('cbrt', () => {
  assert.equal(run(['27']), '3');
  assert.equal(run(['-8']), '-2');
});

test('cbrt rejects bad input', () => {
  assert.throws(() => run(['a']));
});
