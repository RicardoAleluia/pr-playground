import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/suffix-lines.js';

test('suffix-lines', () => {
  assert.equal(run([';', 'a\nb']), 'a;\nb;');
});

test('suffix-lines rejects bad input', () => {
  assert.throws(() => run(['x']));
});
