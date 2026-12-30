import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/gradient.js';

test('gradient', () => {
  assert.equal(run(['#ff0000', '#0000ff', '3']), '#ff0000 #800080 #0000ff');
});

test('gradient rejects bad input', () => {
  assert.throws(() => run(['#ff0000', '#0000ff']));
});
