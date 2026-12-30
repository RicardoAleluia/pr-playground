import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/invert-color.js';

test('invert-color', () => {
  assert.equal(run(['#ff8800']), '#0077ff');
});

test('invert-color rejects bad input', () => {
  assert.throws(() => run(['red']));
});
