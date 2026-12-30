import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/grayscale.js';

test('grayscale', () => {
  assert.equal(run(['#ff0000']), '#4c4c4c');
  assert.equal(run(['#ffffff']), '#ffffff');
});

test('grayscale rejects bad input', () => {
  assert.throws(() => run(['red']));
});
