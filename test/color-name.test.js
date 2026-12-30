import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/color-name.js';

test('color-name', () => {
  assert.equal(run(['Teal']), '#008080');
});

test('color-name rejects bad input', () => {
  assert.throws(() => run(['foo']));
});
